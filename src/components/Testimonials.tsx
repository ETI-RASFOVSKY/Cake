import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, ChevronRight, ChevronLeft } from 'lucide-react'
import { TESTIMONIALS } from '../constants'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = TESTIMONIALS.length
  const testimonial = useMemo(() => TESTIMONIALS[index], [index])

  function next() {
    setIndex((i) => (i + 1) % count)
  }

  function prev() {
    setIndex((i) => (i - 1 + count) % count)
  }

  return (
    <section id="stories" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2.25rem] border border-chocolate/8 bg-cream-50 px-6 py-12 shadow-[0_35px_80px_-52px_rgba(61,35,20,.6)] sm:px-14 sm:py-16">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center">
          <Quote className="mx-auto mb-6 h-9 w-9 text-gold" aria-hidden />
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.45em] text-gold-muted">סיפורים מהשטח</p>
          <h2 className="px-4 font-serif text-3xl font-medium leading-snug text-chocolate sm:px-0">
            ברים בשכונה, ארוחות שבת וכלות שמגלגלות פרח אכיל בשולחן הקינוחים
          </h2>
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-gold/20 bg-gradient-to-bl from-white to-cream-100 p-8 sm:p-10">
            <div className="relative min-h-[200px] sm:min-h-[160px]" dir="rtl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote key={testimonial.quote} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.45 }} className="text-base leading-relaxed text-chocolate sm:text-lg">
                  “{testimonial.quote}”
                  <cite className="mt-8 block font-sans not-italic text-sm font-semibold tracking-tight text-chocolate-light">
                    {testimonial.name}
                    <span className="ms-4 inline-block rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-medium text-chocolate">{testimonial.tag}</span>
                  </cite>
                </motion.blockquote>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex rounded-full border border-chocolate/10 p-3 text-chocolate hover:bg-chocolate hover:text-cream-50"
                  aria-label="הפניה הבאה"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>

                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={String(i)}
                      type="button"
                      onClick={() => setIndex(i)}
                      className={`h-2.5 rounded-full transition ${i === index ? 'w-8 bg-gold' : 'w-2.5 bg-chocolate/20'}`}
                      aria-label={`המלצה ${i + 1}`}
                      aria-current={i === index}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex rounded-full border border-chocolate/10 p-3 text-chocolate hover:bg-chocolate hover:text-cream-50"
                  aria-label="הפניה קודמת"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
