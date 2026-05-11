import { motion } from 'framer-motion'
import { Leaf, Feather, Layers } from 'lucide-react'
import { fadeUp } from '../lib/motion'

const highlights = [
  {
    Icon: Feather,
    title: 'פריסות שולחן מושקעות',
    copy: 'אנחנו מתכננות פרחים, תווי צבע וגבהים לפני האפייה — כדי שהעוגה תישמר יציבה ומהודקת בשולחן.',
  },
  {
    Icon: Leaf,
    title: 'חומרי גלם מובחרים',
    copy: 'קמח אב רזלי, חמאה איכותית, וקרמים בשילוב פרי עונתי ובורבון פרימיום.',
  },
  {
    Icon: Layers,
    title: 'קבוצות אפיה קטנות',
    copy: 'המנהלות פרויקטים מצומצמים בשבוע, כדי שנוכל לבדוק כל משטח מתוק לפני היציאה מהסטודיו.',
  },
]

export function About() {
  return (
    <section id="about" className="bg-cream-100 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.08fr_minmax(0,0.92fr)] lg:gap-16">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-72px' }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }} className="space-y-6">
          <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.45em] text-gold-muted">
            אודות המאפייה
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-3xl text-chocolate sm:text-4xl">
            דיוק פריזאי בשכונת מאה שערים החמימה שלנו
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-xl text-sm leading-relaxed text-chocolate-light sm:text-[15px]">
            רגעים מתוקים מאחדות בין דיוק קונדיטורי קלאסי לניחוח השכונה. אנחנו מקבלות מספר מצומצם של פרויקטים בכל
            שבוע — כדי לשמור על סטודיו שקט, נקי ומדויק, ולבחור חומרי גלם לפי מה שבשוק בסביבתנו.
          </motion.p>

          <div className="grid gap-4 sm:grid-cols-2">
            <motion.figure variants={fadeUp} className="overflow-hidden rounded-3xl border border-gold/15 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1573250272954-074a9e5e7d7c?auto=format&fit=crop&w=900&q=80"
                alt="שפית קונדיטורית בשילוב פירות פרימום"
                decoding="async"
                className="h-60 w-full object-cover sm:h-72"
              />
            </motion.figure>
            <motion.figure variants={fadeUp} className="overflow-hidden rounded-3xl border border-gold/15 shadow-xl sm:mt-12">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
                alt="משטח העבודה במאפייה עם עוגות מוזהבות"
                decoding="async"
                className="h-72 w-full object-cover"
              />
            </motion.figure>
          </div>
        </motion.div>

        <motion.ul
          className="space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {highlights.map(({ Icon, title, copy }) => (
            <motion.li
              variants={fadeUp}
              key={title}
              className="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-[0_16px_50px_-32px_rgba(61,35,20,.45)] backdrop-blur"
            >
              <Icon className="mb-4 h-6 w-6 text-gold" aria-hidden strokeWidth={1.4} />
              <h3 className="font-serif text-lg text-chocolate">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-chocolate-light">{copy}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
