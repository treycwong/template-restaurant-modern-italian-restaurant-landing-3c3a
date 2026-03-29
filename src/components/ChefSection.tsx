import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, ChefHat } from 'lucide-react'

export function ChefSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="chef" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            ref={sectionRef}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-stone-200 rounded-2xl overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-stone-300 to-stone-400 flex items-center justify-center">
                <ChefHat size={80} className="text-stone-500" />
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <Award className="text-terracotta" size={24} />
                <span className="font-display font-bold text-stone-800">Executive Chef</span>
              </div>
              <p className="text-sm text-stone-600">15+ years of culinary excellence in Michelin-starred kitchens across Italy</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-sm font-medium text-terracotta uppercase tracking-[0.2em]">
              Meet Our Chef
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mt-4 mb-6">
              Marco Rossi
            </h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              Born and raised in Florence, Chef Marco brings authentic Italian traditions 
              to every dish. Trained under legendary masters in Tuscany and Emilia-Romagna, 
              he believes that great cooking starts with respecting the ingredients.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              "Food is not just sustenance—it's a story, a memory, a connection to our roots. 
              Every plate that leaves my kitchen carries a piece of Italy with it."
            </p>
            <div className="flex gap-8">
              <div>
                <span className="font-display text-3xl font-bold text-terracotta">15+</span>
                <p className="text-sm text-stone-600 mt-1">Years Experience</p>
              </div>
              <div>
                <span className="font-display text-3xl font-bold text-terracotta">3</span>
                <p className="text-sm text-stone-600 mt-1">Michelin Stars</p>
              </div>
              <div>
                <span className="font-display text-3xl font-bold text-terracotta">200+</span>
                <p className="text-sm text-stone-600 mt-1">Signature Dishes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
