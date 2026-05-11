import { motion } from 'framer-motion'
import { Code2, Layers, Smartphone, Zap } from 'lucide-react'
import { fadeUp } from '../lib/motion'

const blocks = [
  {
    Icon: Layers,
    title: 'מה נבנה',
    bullets: [
      'דף נחיתה (Landing) למאפיית בוטיק בשם רגעים מתוקים ו־Sweet Moments',
      'מקטעים: אזור כניסה (Hero), גלריה לפי קטגוריות, אודות, המלצות, פירוט טכני לפיתוח, פוטר יצירת קשר',
    ],
  },
  {
    Icon: Zap,
    title: 'טכנולוגיות',
    bullets: [
      'React עם Vite ו־TypeScript',
      'Tailwind CSS להגדרת עיצוב ולהתאמה למסך (רספונסיביות)',
      'Framer Motion לאנימציות בהופעת מקטעים ובמעברי המלצות',
      'lucide-react לאייקונים בעמוד',
    ],
  },
  {
    Icon: Smartphone,
    title: 'חווית משתמש',
    bullets: [
      'כל הממשק בעברית עם כיוון RTL',
      'כותרות ניווט מהירות בסרגל העליון הקבוע, כולל קישור לסעיף פירוט הפרויקט',
      'גלילה עם אפקט הופעה הדרגתית (fade-in) של כותרות ותיבות תוכן',
      'גלריה: כרטיסים גבוהים עם יחס טוב למראה טבעי של עוגות, זום רך במעבר עכבר',
    ],
  },
  {
    Icon: Code2,
    title: 'תחזוקה, תוכן ותמונות',
    bullets: [
      'מספר טלפון, ווטסאפ וכתובת מתעדכנים ב־src/constants.ts',
      'כתובות התמונות מרוכזות ב־src/assets/images.ts — נוח להחליף אלבום תמונות בלי לעבור על כל הקומפוננטות בנפרד',
      'התמונות הן placeholders ממאגר Unsplash (נושא: קינוחים ובוטיק)',
      'פיתוח מקומי: npm run dev | בניית גרסה לפרסום: npm run build',
    ],
  },
] as const

export function ProjectDetails() {
  return (
    <section id="project" className="border-t border-chocolate/10 bg-cream-200/40 px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        className="mx-auto max-w-6xl rounded-[2rem] border border-chocolate/8 bg-white/95 p-8 shadow-[0_35px_80px_-54px_rgba(61,35,20,.5)] backdrop-blur-sm sm:p-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
      >
        <motion.div variants={fadeUp} className="mb-10 max-w-3xl border-b border-cream-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-gold-muted">פירוט הפרויקט</p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-chocolate sm:text-[2.125rem]">מה שבוצע ואיך האתר בנוי</h2>
          <p className="mt-3 text-sm leading-[1.75] text-chocolate-light sm:text-[15px]">
            סיכום בעברית לבעלי העסק ולמפתחים: מה האתר עושה, באילו כלים משתמשים, ומה לעדכן כשרוצים לשנות תמונה, טקסט או סט טלפונים.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map(({ Icon, title, bullets }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              className="rounded-2xl border border-cream-200 bg-gradient-to-bl from-white to-cream-50 p-6 shadow-sm"
            >
              <Icon className="mb-4 h-7 w-7 text-gold" strokeWidth={1.35} aria-hidden />
              <h3 className="font-serif text-xl font-medium text-chocolate">{title}</h3>
              <ul className="mt-4 list-disc space-y-2 pr-5 text-sm leading-[1.7] text-chocolate-light marker:text-gold-muted">
                {bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
