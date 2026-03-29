import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Food Critic',
    content: 'An extraordinary dining experience that transported me straight to Tuscany. The ossobuco was simply divine—tender, flavorful, and cooked to perfection.',
    rating: 5,
  },
  {
    id: 2,
    name: 'James Chen',
    role: 'Regular Guest',
    content: 'Bella Vista has become our weekly tradition. The attention to detail, from the handmade pasta to the carefully curated wine list, is unmatched.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Isabella Romano',
    role: 'Local Guide',
    content: 'As an Italian expat, finding authentic cuisine abroad is challenging. Bella Vista reminds me of home—the flavors, the atmosphere, everything is perfect.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-terracotta uppercase tracking-[0.2em]">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mt-4 mb-6">
            What Our Guests Say
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it—hear from the guests who make Bella Vista 
            their destination for special occasions and everyday indulgences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-cream p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 text-terracotta/20" size={40} />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-terracotta text-terracotta" />
                ))}
              </div>
              <p className="text-stone-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-stone-300 rounded-full flex items-center justify-center font-display font-bold text-stone-600">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-stone-800">{testimonial.name}</h4>
                  <p className="text-sm text-stone-600">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
