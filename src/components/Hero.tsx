import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownLeft, Sparkles } from 'lucide-react'
import { IMAGES } from '../assets/images'
import { fadeUp, staggerContainer } from '../lib/motion'

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden pb-28 pt-32 sm:pt-36 lg:pb-32">
      <div className="absolute inset-0 min-h-[100svh]">
        <motion.img
          src={IMAGES.heroBackdrop}
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="pointer-events-none h-full min-h-[100svh] w-full object-cover object-[center_38%]"
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.03], transition: { duration: 22, repeat: Infinity, repeatType: 'reverse' as const } }
          }
          initial={{ scale: 1 }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate via-chocolate/62 to-transparent" />
      </div>

      <motion.div
        className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:flex-row-reverse sm:items-end sm:justify-between sm:gap-10 sm:px-6 lg:px-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="max-w-xl space-y-6 text-cream-50">
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-black/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            מאפה בוטיק · ירושלים
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.35rem]"
          >
            הטעם שמשאיר זיכרון מתוק
          </motion.h1>

          <motion.p variants={fadeUp} className="max-w-prose text-sm leading-[1.75] text-cream-200 sm:text-[15px]">
            דיוק פריזאי בשילוב מתכון משפחתי — משכבת הבצק ועד הקרם, ומהקירור הנכון של השוקולד ועד סידור הפריחה על
            העוגה.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <a
              id="cta"
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[15px] font-semibold text-chocolate shadow-lg shadow-black/25 transition hover:bg-gold-muted"
            >
              גלילה לקולקציה
              <ArrowDownLeft className="h-5 w-5" aria-hidden />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-cream-200/45 px-5 py-2.5 text-sm font-medium text-cream-100 transition hover:bg-cream-50/18"
            >
              פגישת טעימות
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="text-xs leading-relaxed text-gold/85">
            ליווי מהשראה והדמיה ועד לאספקה בשעה הנכונה למסעדתכם ואירועכם.
          </motion.p>
        </div>

        <motion.figure
          className="hidden w-full max-w-[22rem] flex-col rounded-[2rem] border border-gold/30 bg-black/35 p-4 shadow-[0_25px_80px_-20px_rgba(0,0,0,.55)] backdrop-blur-xl sm:flex"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl sm:aspect-[4/5]">
            <img
              src={IMAGES.heroCard}
              alt="מקרונים פרימום על משטח שיש — קינוחי בוטיק"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.figure>
      </motion.div>
    </section>
  )
}
