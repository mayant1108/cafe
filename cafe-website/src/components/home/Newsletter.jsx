import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Button from '../common/Button'
import Badge from '../common/Badge'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    const ok = /.+@.+\..+/.test(email)
    if (!ok) {
      toast.error('Please enter a valid email')
      return
    }
    toast.success('Subscribed successfully!')
    setEmail('')
  }

  return (
    <section className="mx-4 mt-14">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-[var(--glass-border)] bg-[rgba(111,78,55,0.10)] dark:bg-[rgba(255,255,255,0.04)] backdrop-blur-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <Badge variant="gold">Newsletter</Badge>
                <span className="h-px w-14 bg-[var(--glass-border)]" />
              </div>
              <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
                Get luxury offers & new menu drops
              </h3>
              <p className="mt-3 opacity-80 max-w-lg">
                No spam—just premium coffee notes, exclusive deals, and early access to special events.
              </p>

              <ul className="mt-6 space-y-2 text-sm opacity-85">
                <li>• Weekly featured drinks</li>
                <li>• Limited-time discounts</li>
                <li>• Roastery stories & recipes</li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 rounded-2xl border border-[var(--glass-border)] bg-[rgba(255,253,248,0.35)] dark:bg-[rgba(17,17,17,0.35)] backdrop-blur-xl px-4 py-3 outline-none placeholder:opacity-70"
                />
                <Button variant="primary" className="w-full sm:w-auto">
                  Subscribe
                </Button>
              </form>

              <p className="mt-3 text-xs opacity-70">
                By subscribing, you agree to receive emails from Café Aurum.
              </p>

              {/* Illustration */}
              <div className="mt-6 relative h-28 rounded-3xl border border-[var(--glass-border)] bg-[rgba(255,253,248,0.20)] overflow-hidden">
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[rgba(212,175,55,0.20)] blur-2xl" />
                <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-[rgba(111,78,55,0.22)] blur-2xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-semibold text-[var(--accent)]">Aurum Weekly</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

