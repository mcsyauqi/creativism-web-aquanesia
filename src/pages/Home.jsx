import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Users, Wrench, Instagram } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';
import Button from '../components/Button';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import PortfolioCard from '../components/PortfolioCard';
import TestimonialCard from '../components/TestimonialCard';
import ScrollIndicator from '../components/ScrollIndicator';
import { FloatingBubbles } from '../components/WaterRipple';
import { categories, products } from '../data/products';
import { getFeaturedProjects } from '../data/portfolio';
import { testimonials, stats } from '../data/testimonials';

export default function Home() {
  const bestSellers = products.filter((p) => p.bestSeller);
  const featuredProjects = getFeaturedProjects();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1920"
            alt="Stunning aquascape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Floating Bubbles */}
        <FloatingBubbles count={15} />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
          >
            Premium Aquascape Studio in Jakarta
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-semibold text-white mb-6"
          >
            Bring Nature{' '}
            <span className="text-cyan-water-light">Into Your Space</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10"
          >
            Premium aquascape supplies, custom tank design, dan expertise untuk
            menciptakan underwater garden impian Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button to="/shop" size="lg" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
              Explore Products
            </Button>
            <Button to="/services" variant="outline" size="lg">
              Custom Design Service
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <ScrollIndicator />
      </section>

      {/* Featured Aquascapes */}
      <Section>
        <SectionHeader
          tag="Portfolio"
          title="Our Creations"
          description="Stunning aquascapes crafted with passion and expertise"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/portfolio" variant="secondary" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
            View Full Portfolio
          </Button>
        </div>
      </Section>

      {/* Shop Categories */}
      <Section className="bg-white">
        <SectionHeader
          tag="Shop"
          title="Shop by Category"
          description="Everything you need for your aquascaping journey"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </Section>

      {/* Why AquaNesia */}
      <Section>
        <SectionHeader
          tag="Why Us"
          title="The AquaNesia Difference"
          description="What sets us apart from ordinary aquarium shops"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Sparkles,
              title: 'Curated Premium Selection',
              description: 'Hanya produk berkualitas dari supplier terpercaya. No compromises on quality.',
            },
            {
              icon: Users,
              title: 'Expert Knowledge',
              description: 'Tim dengan 10+ tahun pengalaman aquascaping. We know what works.',
            },
            {
              icon: Shield,
              title: 'Healthy Guarantee',
              description: 'Tanaman dan ikan dijamin sehat sampai tujuan. Your satisfaction matters.',
            },
            {
              icon: Wrench,
              title: 'Design Services',
              description: 'Dari konsultasi sampai instalasi custom. Full service aquascaping.',
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-water to-green-plant flex items-center justify-center">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Best Sellers */}
      <Section className="bg-white">
        <SectionHeader
          tag="Best Sellers"
          title="Customer Favorites"
          description="Most loved products by our community"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/shop" variant="secondary" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
            View All Products
          </Button>
        </div>
      </Section>

      {/* Custom Design CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1920"
            alt="Custom aquascape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 mb-6 text-sm font-medium text-white bg-gold-premium rounded-full"
            >
              Custom Design Service
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-heading font-semibold text-white mb-6"
            >
              Dream Tank, Designed for You
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/80 mb-8"
            >
              Dari concept to completion, kami handle semuanya. Custom aquascape yang
              sesuai dengan space, style, dan budget Anda.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button to="/services" variant="gold" size="lg" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                Start Your Project
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <Section className="bg-gray-900" dark>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-cyan-water mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeader
          tag="Testimonials"
          title="Happy Customers"
          description="What our clients say about their experience"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </Section>

      {/* Instagram Feed */}
      <Section className="bg-white">
        <SectionHeader
          tag="@aquanesia.id"
          title="Follow Us on Instagram"
          description="Get inspired by our latest work and aquascape tips"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.a
              key={i}
              href="https://instagram.com/aquanesia.id"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-square rounded-xl overflow-hidden"
            >
              <img
                src={`https://images.unsplash.com/photo-154494391${i}-4c1dc44aab44?w=600`}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </motion.a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button
            href="https://instagram.com/aquanesia.id"
            variant="secondary"
            icon={<Instagram className="w-4 h-4" />}
          >
            Follow @aquanesia.id
          </Button>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-gradient-to-br from-cyan-water to-green-plant text-white">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-semibold mb-4"
          >
            Ready to Start Your Aquascaping Journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 mb-8 max-w-2xl mx-auto"
          >
            Visit our showroom atau book a consultation. Let's create something beautiful together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button to="/contact" variant="outline" size="lg">
              Visit Showroom
            </Button>
            <Button to="/contact" className="bg-white text-cyan-water hover:bg-gray-100" size="lg">
              Book Consultation
            </Button>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}
