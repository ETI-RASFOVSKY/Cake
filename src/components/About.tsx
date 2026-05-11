import { motion } from 'framer-motion'
import { Leaf, Feather, Layers } from 'lucide-react'
import { IMAGES } from '../assets/images'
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
    copy: 'קמח מהשורה הראשונה, חמאה איכותית, וקרמים בשילוב פרי עונתי ובורבון פרימיום.',
  },
  {
    Icon: Layers,
    title: 'קבוצות אפיה קטנות',
    copy: 'אנחנו מקבלות מספר מצומצם של פרויקטים בשבוע, כדי שנוכל לבדוק כל משטח מתוק לפני היציאה מהסטודיו.',
  },
]

export function About() {
  return (
    <section id="about" className="bg-cream-100 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.08fr_minmax(0,0.92fr)] lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-72px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="space-y-6"
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.45em] text-gold-muted">
            אודות המאפייה
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-3xl font-medium text-chocolate sm:text-[2.125rem]">
            דיוק פריזאי בשכונת מאה שערים החמימה שלנו
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-xl text-sm leading-[1.75] text-chocolate-light sm:text-[15px]">
            רגעים מתוקים משלבות דיוק קונדיטורי קלאסי עם ניחוח השכונה. אנחנו מקבלות מספר מצומצם של פרויקטים בכל
            שבוע — כדי לשמור על סטודיו שקט, נקי ומדויק, ולבחור חומרי גלם לפי מה שבשוק בסביבתנו.
          </motion.p>

          <div className="grid gap-4 sm:grid-cols-2">
            <motion.figure variants={fadeUp} className="overflow-hidden rounded-3xl border border-gold/15 shadow-xl">
              <div className="aspect-[4/5] w-full sm:aspect-[3/4]">
                <img
                  src={IMAGES.aboutWork}
                  alt="מגש קינוחי בוטיק מעוטר פרלינים ופירות"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                  sizes="(min-width: 640px) 45vw, 100vw"
                />
              </div>
            </motion.figure>
            <motion.figure variants={fadeUp} className="overflow-hidden rounded-3xl border border-gold/15 shadow-xl sm:mt-12">
              <div className="aspect-[4/5] w-full sm:aspect-[3/4]">
                <img
                  src={IMAGES.aboutLayers}
                  alt="פרוסות עוגה ושכבות קרם על צלחת לבנה"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                  sizes="(min-width: 640px) 45vw, 100vw"
                />
              </div>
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
              <h3 className="font-serif text-lg font-medium text-chocolate">{title}</h3>
              <p className="mt-2 text-sm leading-[1.75] text-chocolate-light">{copy}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
