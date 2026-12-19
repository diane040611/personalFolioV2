'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin } from 'lucide-react'
import { config } from '@/lib/config'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Contact() {
  return (
    <section id="contact" className="section-padding pt-32 min-h-screen relative bg-gradient-to-b from-transparent to-primary-900/10">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-black mb-4">
              {config.contact.title}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-400 to-accent-600 mx-auto rounded-full" />
          </motion.div>

          <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto">
            <p className="text-gray-400 mb-6">Reach out via:</p>
            <div className="flex items-center justify-center gap-6">
              <motion.a
                href={`mailto:${config.contact.email}`}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 glass rounded-full text-gray-400 hover:text-accent-500 transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </motion.a>

              <motion.a
                href={config.contact.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 glass rounded-full text-gray-400 hover:text-accent-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
