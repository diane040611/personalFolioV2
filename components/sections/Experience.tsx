'use client'

import { motion } from 'framer-motion'
import { config } from '@/lib/config'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding pt-32 min-h-screen relative">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-wide text-black mb-4">
            {config.experience.title}
          </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-400 to-accent-600 mx-auto rounded-full" />
          </motion.div>

          {/* Experience List */}
          <div className="max-w-3xl mx-auto space-y-12">
            {config.experience.items.map((item) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                variants={itemVariants}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
              >
                {/* Company logo */}
                <div className="flex-shrink-0 w-28 h-20 flex items-center justify-center">
                  {'logo' in item && item.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.logo} alt={item.company} className="max-w-full max-h-full object-contain" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-primary-500/10 border border-primary-500/30 flex items-center justify-center text-xl font-semibold text-black">
                      {item.company[0]}
                    </div>
                  )}
                </div>

                <div className="flex-1 w-full">
                  <h3 className="text-xl font-normal text-black mb-2">{item.role}</h3>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-white text-black rounded-full text-sm font-medium border border-primary-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-black whitespace-nowrap">{item.duration}</span>
                  </div>
                  <p className="text-black leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
