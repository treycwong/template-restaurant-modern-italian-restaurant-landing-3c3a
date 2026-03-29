import { MapPin, Phone, Clock, Instagram, Facebook, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">Bella Vista</h3>
            <p className="text-stone-400 leading-relaxed mb-6">
              Authentic Italian cuisine crafted with passion and the finest seasonal ingredients.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-terracotta transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-terracotta transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-terracotta transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-terracotta" />
                <span>123 Via Roma<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-terracotta" />
                <span>(555) 123-4567</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Hours</h4>
            <ul className="space-y-2 text-stone-400">
              <li className="flex items-center gap-3">
                <Clock size={20} className="text-terracotta" />
                <div>
                  <p>Mon - Thu: 5pm - 10pm</p>
                  <p>Fri - Sat: 5pm - 11pm</p>
                  <p>Sun: 4pm - 9pm</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Stay Updated</h4>
            <p className="text-stone-400 mb-4 text-sm">Subscribe for seasonal menus and special events.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 px-4 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-500 focus:outline-none focus:border-terracotta"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-terracotta text-white rounded-lg hover:bg-terracotta-dark transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            © 2024 Bella Vista. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-stone-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
