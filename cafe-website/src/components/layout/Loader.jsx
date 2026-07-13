import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <motion.div
        className="h-12 w-12 rounded-full border border-[var(--glass-border)] border-t-[var(--accent)]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1 }}
      />
    </div>
  )
}

