import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Instagram,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Phone,
  ChevronRight
} from 'lucide-react';

const footerLinks = {
  shop: [
    { name: 'Aquatic Plants', path: '/shop?category=plants' },
    { name: 'Freshwater Fish', path: '/shop?category=fish' },
    { name: 'Hardscape', path: '/shop?category=hardscape' },
    { name: 'Equipment', path: '/shop?category=equipment' },
    { name: 'Tanks', path: '/shop?category=tanks' },
  ],
  services: [
    { name: 'Consultation', path: '/services#consultation' },
    { name: 'Tank Design & Setup', path: '/services#design-setup' },
    { name: 'Maintenance', path: '/services#maintenance' },
    { name: 'Aquascape Rescue', path: '/services#rescue' },
    { name: 'Commercial Projects', path: '/services#corporate' },
  ],
  learn: [
    { name: 'Beginner Guides', path: '/learn#guides' },
    { name: 'Plant Encyclopedia', path: '/learn#plants' },
    { name: 'Aquascape Styles', path: '/learn#styles' },
    { name: 'Workshops', path: '/learn#workshops' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Wave Decoration */}
      <div className="relative">
        <svg
          className="w-full h-16 text-aqua-bg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,50 C360,100 720,0 1080,50 C1260,75 1380,75 1440,50 L1440,0 L0,0 Z"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-water to-green-plant flex items-center justify-center">
                <span className="text-white font-heading text-xl font-bold">A</span>
              </div>
              <span className="text-2xl font-heading font-semibold">AquaNesia</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Bring Nature Into Your Space. Premium aquascape supplies, custom tank design,
              dan expertise untuk menciptakan underwater garden impian Anda.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://instagram.com/aquanesia.id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-water transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://wa.me/62812AQUA"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-plant transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="mailto:hello@aquanesia.id"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-water transition-colors"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-cyan-water transition-colors flex items-center group"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-cyan-water transition-colors flex items-center group"
                  >
                    <ChevronRight className="w-4 h-4 mr-1 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">Visit Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 text-cyan-water mt-0.5 flex-shrink-0" />
                <span>Jl. Kemang Dalam No. 30,<br />Jakarta Selatan 12730</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Clock className="w-5 h-5 text-cyan-water flex-shrink-0" />
                <span>Tue-Sun, 10:00-19:00</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 text-cyan-water flex-shrink-0" />
                <span>0812-AQUA-NESIA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} AquaNesia. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-4 md:mt-0">
            Created with passion by{' '}
            <a
              href="https://creativism.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-water hover:underline"
            >
              Creativism
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
