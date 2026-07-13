const offers = [
  {
    id: 'o1',
    title: "Today's Special",
    subtitle: '50% OFF on Signature Cappuccino',
    badge: 'Limited Time',
    // UI countdown: choose a future target (ms) from now.
    // We keep it as a function so it never expires immediately.
    getEndsAtMs: () => Date.now() + 1000 * 60 * 60 * 6 + 1000 * 60 * 17,
  },
]

export default offers


