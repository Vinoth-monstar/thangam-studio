import { Plus } from 'lucide-react'
import { useLocale } from '@/lib/locale'
import { questions } from '@/lib/questions'

export function StudioQuestions() {
  const { ta, t } = useLocale()
  return (
    <section id="questions" className="page-width studio-questions" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow">{t('Before your visit', 'வருவதற்கு முன்')}</p>
        <h2 id="faq-title" className="section-title">
          {t('You asked.', 'உங்கள் கேள்விகள்.')}
          <br />
          <em>{t('We answer.', 'எங்கள் பதில்கள்.')}</em>
        </h2>
      </div>
      <div>
        {questions[ta ? 'ta' : 'en'].map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={20} strokeWidth={1.3} aria-hidden />
            </summary>
            <p className="section-copy">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
