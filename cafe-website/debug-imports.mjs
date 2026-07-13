import fs from 'fs'

async function test() {
  const modules = [
    'react',
    'react-dom',
    'framer-motion',
    'swiper/react',
    'react-countup',
    'react-icons/fi'
  ]

  for (const name of modules) {
    try {
      const mod = await import(name)
      console.log('MODULE:', name)
      console.log('  typeof default:', typeof mod.default)
      console.log('  keys:', Object.keys(mod).join(', '))
    } catch (e) {
      console.log('MODULE ERR:', name, e && e.message)
    }
  }
}

test()
