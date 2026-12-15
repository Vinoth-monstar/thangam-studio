import { useLocale } from '@/lib/locale'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

const clips = ['ready', 'cover', 'page', 'printer', 'lights', 'film', 'shutter'] as const
type Clip = (typeof clips)[number]
type Track = 'confirm' | 'album' | 'press' | 'stadium' | 'camera'
type Voice = { source: AudioBufferSourceNode; gain: GainNode }

// One mixer per visit to the home page. Wait for interaction before loading
// any clips. Each track owns at most one pending or playing cue.
class StoryMixer {
  private context?: AudioContext
  private output?: AnalyserNode
  private buffers = new Map<Clip, Promise<AudioBuffer>>()
  private voices = new Map<Track, Voice>()
  private idle = 0
  private lastTurn = -Infinity
  private enabled = false
  private lit = false
  private meterFrame = 0
  private meter?: HTMLSpanElement

  private load(clip: Clip) {
    const existing = this.buffers.get(clip)
    if (existing) return existing
    const context = this.context!
    const pending = fetch('/sounds/' + clip + '.mp3')
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load ' + clip)
        return response.arrayBuffer()
      })
      .then((bytes) => context.decodeAudioData(bytes))
    this.buffers.set(clip, pending)
    pending.catch(() => this.buffers.delete(clip))
    return pending
  }

  get running() {
    return this.enabled && this.context?.state === 'running'
  }

  async enable(meter: HTMLSpanElement, feedback: boolean) {
    const context = (this.context ??= new AudioContext({ latencyHint: 'interactive' }))
    if (!this.output) {
      this.output = context.createAnalyser()
      this.output.fftSize = 512
      this.output.smoothingTimeConstant = 0.58
      this.output.connect(context.destination)
    }
    this.meter = meter
    this.enabled = true
    const resumed = context.resume()
    const loading = clips.map((clip) => this.load(clip))
    await Promise.all([resumed, Promise.any(loading)])
    // Automatic activation should only play the animation's own cue.
    if (!feedback || !this.running || context !== this.context || document.hidden) return
    if (this.lit) this.play('stadium', 'lights', 0.82)
    else this.play('confirm', 'ready', 0.9)
  }

  // The bars display the actual mix. Stop requesting frames between effects.
  private visualize() {
    if (this.meterFrame || !this.meter || !this.output) return
    const meter = this.meter
    const analyser = this.output
    const bins = new Uint8Array(analyser.frequencyBinCount)
    const bands = [1, 4, 9, 19, 37, 94]
    const update = () => {
      if (!this.voices.size || document.hidden) {
        this.meterFrame = 0
        meter.removeAttribute('data-active')
        return
      }
      analyser.getByteFrequencyData(bins)
      let peak = 0
      for (let i = 0; i < 5; i++) {
        let level = 0
        for (let b = bands[i]; b < bands[i + 1]; b++) level = Math.max(level, bins[b])
        peak = Math.max(peak, level)
        const bar = meter.children[i] as HTMLElement
        bar.style.transform = 'scaleY(' + Math.min(1, 0.12 + Math.max(0, level - 105) / 157) + ')'
      }
      meter.toggleAttribute('data-active', peak > 12)
      this.meterFrame = requestAnimationFrame(update)
    }
    update()
  }

  stop(track: Track, fade = 0.035) {
    const voice = this.voices.get(track)
    if (!voice) return
    this.voices.delete(track)
    const now = voice.source.context.currentTime
    voice.gain.gain.cancelScheduledValues(now)
    voice.gain.gain.setTargetAtTime(0, now, fade / 4)
    if (voice.source.buffer) voice.source.stop(now + fade)
  }

  private play(track: Track, clip: Clip, volume: number, speed = 1, delay = 0) {
    const context = this.context
    if (!this.enabled || !context || document.hidden) return
    this.stop(track)
    const source = context.createBufferSource()
    const gain = context.createGain()
    const start = context.currentTime + delay
    const voice = { source, gain }
    this.voices.set(track, voice)
    source.playbackRate.value = speed
    source.loop = clip === 'printer'
    const finish = () => {
      if (this.voices.get(track) === voice) this.voices.delete(track)
      source.disconnect()
      gain.disconnect()
    }
    this.load(clip)
      .then((buffer) => {
        if (this.voices.get(track) !== voice) return
        // A blocked context's clock is frozen. Drop old cues instead of
        // playing them all together when a later tap unlocks audio.
        if (document.hidden || context.state !== 'running' || context.currentTime > start + 0.65) return finish()
        source.buffer = buffer
        source.connect(gain).connect(this.output!)
        gain.gain.value = 0
        gain.gain.setTargetAtTime(volume, start, source.loop ? 0.033 : 0.003)
        source.onended = finish
        source.start(Math.max(start, context.currentTime))
        this.visualize()
      })
      .catch(finish)
  }

  turn(leaf: number, forward: boolean) {
    const now = performance.now()
    if (!this.enabled || now - this.lastTurn < 200) return
    this.lastTurn = now
    const rate = (forward ? 1 : 0.95) + ((leaf % 3) - 1) * 0.037
    this.play('album', leaf === 0 ? 'cover' : 'page', 0.86, rate)
  }

  print(frameDelta: number) {
    if (!this.enabled || document.hidden) return
    const rate = Math.min(1.13, 0.91 + Math.abs(frameDelta) * 0.035)
    const motor = this.voices.get('press')
    if (!motor) this.play('press', 'printer', 0.92, rate)
    else motor.source.playbackRate.setTargetAtTime(rate, motor.source.context.currentTime, 0.09)
    window.clearTimeout(this.idle)
    this.idle = window.setTimeout(() => this.stop('press', 0.18), 135)
  }

  stadium(lit: boolean) {
    if (this.lit === lit) return
    this.lit = lit
    if (lit) {
      this.stop('press', 0.14)
      this.play('stadium', 'lights', 0.82)
    } else this.stop('stadium', 0.32)
  }

  capture(era: number, reduced: boolean) {
    // The iris is fully closed 280–352 ms into the transition. The recorded
    // shutters have a short mechanical lead-in before the main transient.
    this.play(
      'camera',
      era < 2 ? 'film' : 'shutter',
      era === 4 ? 0.58 : 0.78,
      [0.91, 1.04, 0.97, 1.08, 1.31][era],
      reduced ? 0 : 0.235,
    )
  }

  silence() {
    window.clearTimeout(this.idle)
    for (const track of this.voices.keys()) this.stop(track)
    cancelAnimationFrame(this.meterFrame)
    this.meterFrame = 0
    this.meter?.removeAttribute('data-active')
  }

  mute() {
    this.enabled = false
    this.silence()
  }

  dispose() {
    this.mute()
    void this.context?.close()
    this.context = this.output = this.meter = undefined
    this.buffers.clear()
  }
}

const SoundContext = createContext<StoryMixer | null>(null)
export const useStorySound = () => useContext(SoundContext)!
const muteKey = 'thangam.story.muted'
type SoundState = 'on' | 'muted' | 'blocked' | 'unavailable'

export function StorySound({ children }: { children: ReactNode }) {
  const [mixer] = useState(() => new StoryMixer())
  const [state, setState] = useState<SoundState>('on')
  const on = state === 'on'
  const automatic = on || state === 'blocked'
  const meter = useRef<HTMLSpanElement>(null)
  const attempt = useRef(0)

  useEffect(() => {
    try {
      if (localStorage.getItem(muteKey) === '1') setState('muted')
    } catch {
      /* Storage may be disabled. The in-page toggle still works. */
    }
    const quiet = () => {
      if (document.hidden) mixer.silence()
    }
    document.addEventListener('visibilitychange', quiet)
    return () => {
      attempt.current++
      document.removeEventListener('visibilitychange', quiet)
      mixer.dispose()
    }
  }, [mixer])

  const start = useCallback(
    (feedback = false) => {
      if (mixer.running || document.hidden) return
      const id = ++attempt.current
      // Call resume inside the input handler. A wheel event alone may leave
      // its promise pending, so always allow a subsequent gesture to retry.
      const ready = mixer.enable(meter.current!, feedback)
      if (!mixer.running) setState('blocked')
      ready
        .then(() => {
          if (attempt.current === id) setState('on')
        })
        .catch((error) => {
          if (attempt.current === id) {
            mixer.mute()
            // Some browsers reject resume instead of leaving it pending.
            setState(error?.name === 'NotAllowedError' ? 'blocked' : 'unavailable')
          }
        })
    },
    [mixer],
  )

  useEffect(() => {
    if (!automatic) return
    const events = new AbortController()
    const options = { capture: true, passive: true, signal: events.signal }
    const interact = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('.story-sound')) return
      if (event instanceof KeyboardEvent && (event.repeat || event.ctrlKey || event.metaKey || event.altKey))
        return
      start()
    }
    // Capture before the album and timeline handlers, including their
    // keyboard and reduced-motion paths. Never retry once per scroll frame.
    for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
      window.addEventListener(type, interact, options)
    }
    window.addEventListener('wheel', interact, { ...options, once: true })
    window.addEventListener('scroll', interact, { ...options, once: true })
    return () => events.abort()
  }, [automatic, start])

  function toggle() {
    if (on) {
      attempt.current++
      mixer.mute()
      setState('muted')
    } else start(true)
    try {
      if (on) localStorage.setItem(muteKey, '1')
      else localStorage.removeItem(muteKey)
    } catch {
      /* Keep the preference for this visit only. */
    }
  }

  const { t, ta } = useLocale()
  const label = ta
    ? { on: 'ஒலி உண்டு', muted: 'ஒலி இல்லை', blocked: 'ஒலிக்குத் தொடுக', unavailable: 'மீண்டும் முயல்க' }[state]
    : { on: 'Sound on', muted: 'Sound off', blocked: 'Tap for sound', unavailable: 'Try sound again' }[state]
  return (
    <SoundContext.Provider value={mixer}>
      <button
        type="button"
        className="story-sound"
        aria-label={t('Story sound', 'கதையின் ஒலி')}
        aria-pressed={on}
        data-awaiting-tap={state === 'blocked' || undefined}
        title={on ? t('Mute story sounds', 'ஒலியை நிறுத்த') : t('Play story sounds', 'ஒலியை இயக்க')}
        onClick={toggle}
      >
        <span className="sound-meter" aria-hidden="true" ref={meter}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        {on ? <Volume2 size={17} strokeWidth={1.6} /> : <VolumeX size={17} strokeWidth={1.6} />}
        <span className="sound-label">{label}</span>
      </button>
      {children}
    </SoundContext.Provider>
  )
}
