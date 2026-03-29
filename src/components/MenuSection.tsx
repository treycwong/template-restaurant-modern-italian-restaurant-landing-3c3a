import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import pastaImg from '../assets/dish-pasta.jpg'
import pizzaImg from '../assets/dish-pizza.jpg'
import ossobucoImg from '../assets/dish-ossobuco.jpg'
import tiramisuImg from '../assets/dish-tiramisu.jpg'

const menuItems = [
  {
    id: 1,
    name: 'Tagliatelle al Ragù',
    description: 'Hand-cut ribbon pasta slow-simmered with heritage pork, beef, and San Marzano tomatoes, finished with aged Parmigiano-Reggiano',
    price: '$28',
    image: pastaImg,
    category: 'Primi Piatti',
    tag: 'House Specialty',
  },
  {
    id: 2,
    name: 'Pizza Margherita DOP',
    description: 'Wood-fired Neapolitan crust with buffalo mozzarella from Campania, fresh basil, extra virgin olive oil, and sea salt',
    price: '$24',
    image: pizzaImg,
    category: 'Pizze',
    tag: 'Wood-Fired',
  },
  {
    id: 3,
    name: 'Ossobuco alla Milanese',
    description: 'Braised veal shank in white wine and gremolata, served with saffron risotto and roasted bone marrow',
    price: '$42',
    image: ossobucoImg,
    category: 'Secondi Piatti',
    tag: 'Chef\'s Choice',
  },
  {
    id: 4,
    name: 'Tiramisù Classico',
    description: 'Layers of espresso-soaked savoiardi biscuits with mascarpone cream, dusted with Valrhona cocoa and dark chocolate shavings',
    price: '$14',
    image: tiramisuImg,
    category: 'Dolci',
    tag: 'Must Try',
  },
]

function MenuCard({ item, index }: { item: typeof menuItems[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 border border-stone-100"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-stone-700 rounded-full uppercase tracking-wider">
            {item.tag}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="font-display text-xl font-bold text-white drop-shadow-md">
            {item.price}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <span className="text-xs font-medium text-terracotta uppercase tracking-widest">
          {item.category}
        </span>
        <h3 className="font-display text-xl font-bold text-stone-800 mt-2 mb-3">
          {item.name}
        </h3>
        <p className="text-stone-600 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  )
}

export function MenuSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="menu" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-terracotta uppercase tracking-[0.2em]">
            Our Menu
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mt-4 mb-6">
            Seasonal Specialties
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Our menu evolves with the seasons, featuring the freshest ingredients from local 
            farmers and Italian importers. Each dish tells a story of tradition and craftsmanship.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-2 px-8 py-3 border-2 border-stone-300 text-stone-700 rounded-full font-medium hover:border-terracotta hover:text-terracotta transition-colors duration-300">
            View Full Menu
            <span className="text-lg">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
