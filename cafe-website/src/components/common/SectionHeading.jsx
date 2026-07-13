import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  const className = align === 'center' ? 'section-heading center' : 'section-heading'

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </motion.div>
  )
}
