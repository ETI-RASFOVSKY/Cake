import { motion } from 'framer-motion'
import { GALLERY_ITEMS } from '../constants'
import { fadeUp } from '../lib/motion'

export function Gallery() {
  return (
    <section id="collection" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-[-80px] h-48 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.15),transparent_68%)]" />

      <motion.div className="mx-auto max-w-6xl space-y-10" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
        <motion.div variants={fadeUp} className="flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-gold-muted">גלריה</p>
            <h2 className="font-serif text-3xl text-chocolate sm:text-4xl">קווי מוצר פרימיים</h2>
            <p className="max-w-2xl text-sm text-chocolate-light sm:text-[15px] leading-relaxed">
              כל מוצר מוגבל בשבועות עבודת יד ובחירות חומרי גלם מקומיים — עדכנו לאירוע בהתאמה אישית.
            </p>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-chocolate px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-md transition hover:bg-chocolate-light"
          >
            בקשו הצעה
          </a>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <motion.article key={item.category} variants={fadeUp} className="group flex flex-col overflow-hidden rounded-[1.85rem] border border-chocolate/8 bg-white shadow-[0_18px_50px_-30px_rgba(61,35,20,0.35)] transition hover:border-gold/40">
              <div className="relative isolate aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-black/35" />
                <span className="absolute right-5 top-4 rounded-full bg-cream-50/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-chocolate backdrop-blur">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-col gap-2 px-6 py-7">
                <p className="font-serif text-lg text-chocolate">{item.category}</p>
                <span className="text-[11px] font-medium uppercase tracking-[0.33em] text-gold-muted">{item.title}</span>
                <p className="text-sm leading-relaxed text-chocolate-light">{item.blurb}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
