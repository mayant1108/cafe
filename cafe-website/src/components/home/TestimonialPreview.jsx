import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
/**
 * Swiper CSS import removed to avoid PostCSS config build issues.
 * If you want swiper styles, re-enable after fixing PostCSS/Tailwind pipeline.
 */

import testimonials from '../../data/testimonialData'
import { FiStar } from 'react-icons/fi'
import Card from '../common/Card'
import Badge from '../common/Badge'

export default function TestimonialPreview() {
  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="gold">Testimonials</Badge>
              <span className="h-px w-14 bg-[var(--glass-border)]" />
            </div>
            <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Loved by customers for premium taste
            </h3>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i} className="h-4 w-4 text-[var(--accent)]" />
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Swiper
            modules={[Autoplay]}
            loop
            spaceBetween={18}
            slidesPerView={1}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              900: { slidesPerView: 2 },
            }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={t.image}
                        alt={t.name}
                        loading="lazy"
                        className="h-12 w-12 rounded-2xl object-cover border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)]"
                      />
                      <div>
                        <p className="font-semibold">{t.name}</p>
                        <p className="text-xs opacity-70">{t.role}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar
                          key={i}
                          className={`h-4 w-4 ${i < Math.round(t.rating) ? 'text-[var(--accent)]' : 'text-[rgba(212,175,55,0.25)]'}`}
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-sm opacity-85 leading-relaxed">“{t.review}”</p>
                  </Card>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

