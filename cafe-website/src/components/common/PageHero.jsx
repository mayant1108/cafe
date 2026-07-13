import { motion } from 'framer-motion'

export default function PageHero({ title, text, image, badge }) {
  return (
    <section className="page-hero">
      <div className="shell page-hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {badge ? <span className="eyebrow">{badge}</span> : null}
          <h1>{title}</h1>
          <p>{text}</p>
        </motion.div>
        <motion.div
          className="page-hero-card"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <img src={image} alt={title} loading="eager" />
        </motion.div>
      </div>
    </section>
  )
}
