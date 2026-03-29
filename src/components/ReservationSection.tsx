import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Clock, Users } from 'lucide-react'

export function ReservationSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="reservations" className="py-24 md:py-32 bg-stone-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-terracotta uppercase tracking-[0.2em]">
            Reservations
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Book Your Table
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto leading-relaxed">
            Reserve your spot for an unforgettable dining experience. 
            For parties larger than 8, please call us directly.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-xl"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="relative">
              <label className="block text-sm font-medium text-stone-700 mb-2">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                <input 
                  type="date" 
                  className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent"
                />
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-stone-700 mb-2">Time</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                <select className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent appearance-none bg-white">
                  <option>5:00 PM</option>
                  <option>6:00 PM</option>
                  <option>7:00 PM</option>
                  <option>8:00 PM</option>
                  <option>9:00 PM</option>
                </select>
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-stone-700 mb-2">Guests</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                <select className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent appearance-none bg-white">
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5 People</option>
                  <option>6 People</option>
                  <option>7 People</option>
                  <option>8 People</option>
                </select>
              </div>
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-terracotta text-white py-4 rounded-full font-medium hover:bg-terracotta-dark transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Reserve Now
          </button>
        </motion.form>
      </div>
    </section>
  )
}
