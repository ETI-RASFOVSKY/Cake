import { motion } from 'framer-motion'
import { MapPin, Phone, MessageCircle } from 'lucide-react'
import { ADDRESS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_E164 } from '../constants'
import { fadeUp } from '../lib/motion'

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('יעבץ 14 ירושלים')

export function ContactFooter() {
  const wa = `https://wa.me/${WHATSAPP_E164}`

  return (
    <footer id="contact" className="border-t border-chocolate/10 bg-chocolate px-4 py-16 text-cream-100 sm:px-6 lg:px-8">
      <motion.div
        className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <div className="space-y-8">
          <motion.div variants={fadeUp}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.45em] text-gold-muted">להזמנה</p>
            <h2 className="mt-2 font-serif text-3xl text-cream-50 sm:text-[2.125rem]">בואו נתכנן את השכבות יחד</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-100/85">
              מענה מהיר באפליקציית ההודעות או בשיחת טלפון — נשוב עם סקיצות חומרי גלם, ספירות מנות והקפאה מתאימה.
            </p>
          </motion.div>

          <motion.ul variants={fadeUp} className="space-y-4 text-sm font-medium">
            <li className="flex items-start gap-3">
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/12 text-gold">
                <MapPin className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <span>
                <span className="font-semibold text-cream-50">מיקום</span>
                <br />
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="text-gold hover:underline">
                  {ADDRESS}
                </a>
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/12 text-gold">
                <Phone className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <span>
                <span className="font-semibold text-cream-50">טלפון</span>
                <br />
                <a href={`tel:${PHONE_TEL}`} className="text-gold hover:underline">
                  {PHONE_DISPLAY}
                </a>
              </span>
            </li>
          </motion.ul>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[15px] font-semibold text-white shadow-lg shadow-black/30 transition hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              WhatsApp
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-6 py-3 text-[15px] font-semibold text-cream-50 transition hover:bg-cream-50/10"
            >
              <Phone className="h-5 w-5" aria-hidden />
              חיוג ישיר
            </a>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="overflow-hidden rounded-[1.75rem] border border-gold/20 bg-chocolate-light/50 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1100&q=80"
            alt="מטבח מאפה בוטיק עם עוגות מעוצבות"
            decoding="async"
            className="h-56 w-full object-cover sm:h-72 lg:h-full lg:min-h-[320px]"
          />
        </motion.div>
      </motion.div>

      <div className="mx-auto mt-14 max-w-6xl border-t border-cream-50/10 pt-8 text-center text-xs text-cream-100/60">
        © {new Date().getFullYear()} רגעים מתוקים · Sweet Moments — כל הזכויות שמורות.
      </div>
    </footer>
  )
}
