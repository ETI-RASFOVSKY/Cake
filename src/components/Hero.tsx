import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownLeft, Sparkles } from 'lucide-react'
import { fadeUp, staggerContainer } from '../lib/motion'

export function Hero() {
  const reduceMotion = useReducedMotion()

  const heroBg =
    'https://images.unsplash.com/photo-1557935548-de6f036a82a9?auto=format&fit=crop&w=2400&q=85'

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden pb-24 pt-32 sm:pt-36 lg:pb-28">
      <div className="absolute inset-0">
        <motion.img
          src={heroBg}
          alt=""
          decoding="async"
          className="h-full w-full object-cover brightness-[0.45]"
          animate={
            reduceMotion ? undefined : { scale: [1, 1.04], transition: { duration: 22, repeat: Infinity, repeatType: 'reverse' as const } }
          }
          initial={{ scale: 1 }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-chocolate via-chocolate/60 to-transparent" />
      </div>

      <motion.div
        className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:flex-row-reverse sm:items-end sm:justify-between sm:px-6 lg:px-8"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="max-w-xl space-y-6 text-cream-50">
          <motion.p variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-black/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            מאפה בוטיק · ירושלים
          </motion.p>

          <motion.h1 variants={fadeUp} className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
            הטעם שמשאיר זיכרון מתוק
          </motion.h1>

          <motion.p variants={fadeUp} className="max-w-prose text-sm leading-relaxed text-cream-200 sm:text-[15px]">
            דיוק פריזאי בשילוב מתכון משפחתי — משכבת הבצק ועד הקרם, ומהקירור הנכון של שוקולד ועד סידור הפריחה על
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
              className="rounded-full border border-cream-200/40 px-5 py-2.5 text-sm font-medium text-cream-100 transition hover:bg-cream-50/15"
            >
              פגישת טעימות
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="text-xs text-gold/80">
            ליווי מהשראה והדמיה ועד לאספקה בשעה הנכונה למסעדתכם ואירועכם.
          </motion.p>
        </div>

        <motion.figure
          className="hidden w-full max-w-sm overflow-hidden rounded-3xl border border-gold/25 bg-black/30 p-5 shadow-[0_25px_80px_-20px_rgba(0,0,0,.55)] backdrop-blur-xl sm:flex"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=900&q=80"
            alt="קינוחי שוקולד פרימיום על לוח מתכת למטבחי בוטיק"
            className="h-56 w-full rounded-2xl object-cover sm:h-72"
            whileHover={{ scale: reduceMotion ? 1 : 1.045 }}
            transition={{ duration: 0.55 }}
          />
        </motion.figure>
      </motion.div>
    </section>
  )
}
