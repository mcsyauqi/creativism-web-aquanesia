import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Wrench,
  CalendarCheck,
  AlertTriangle,
  Building2,
  Check,
  ArrowRight,
} from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';
import Button from '../components/Button';
import { services, pricingTiers } from '../data/services';

const icons = {
  MessageSquare,
  Wrench,
  CalendarCheck,
  AlertTriangle,
  Building2,
};

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1920"
            alt="Services hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-heading font-semibold text-white mb-4"
          >
            Custom Aquascape Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            From concept to completion - we handle everything
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <Section>
        <SectionHeader
          tag="Our Services"
          title="What We Offer"
          description="Comprehensive aquascaping services for every need"
        />

        <div className="space-y-16">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 lg:gap-16 items-center`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-water/10 flex items-center justify-center mr-4">
                      <Icon className="w-6 h-6 text-cyan-water" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-semibold text-gray-900">
                        {service.name}
                      </h3>
                      <p className="text-cyan-water">{service.tagline}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <span className="text-3xl font-bold text-gray-900">{service.price}</span>
                    <span className="text-gray-500 ml-2">({service.priceNote})</span>
                  </div>

                  <p className="text-gray-600 mb-6">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">What's included:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {service.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="w-5 h-5 text-green-plant mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-sm text-gray-500 italic mb-6">
                    Ideal for: {service.ideal}
                  </p>

                  <Button to="/contact" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                    Get Started
                  </Button>
                </div>

                {/* Visual */}
                <div className="flex-1 w-full">
                  <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    {service.process ? (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-6">Our Process</h4>
                        <div className="space-y-4">
                          {service.process.map((step, idx) => (
                            <div key={idx} className="flex items-start">
                              <div className="w-8 h-8 rounded-full bg-cyan-water text-white flex items-center justify-center font-bold mr-4 flex-shrink-0">
                                {step.step}
                              </div>
                              <div>
                                <div className="flex items-center">
                                  <h5 className="font-semibold text-gray-900">{step.title}</h5>
                                  <span className="ml-2 text-sm text-cyan-water">({step.duration})</span>
                                </div>
                                <p className="text-sm text-gray-500">{step.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : service.frequencies ? (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-6">Maintenance Frequency</h4>
                        <div className="space-y-3">
                          {service.frequencies.map((freq, idx) => (
                            <div
                              key={idx}
                              className={`p-4 rounded-lg border-2 ${
                                freq.recommended
                                  ? 'border-cyan-water bg-cyan-water/5'
                                  : 'border-gray-200'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-semibold">{freq.name}</span>
                                <span className={freq.recommended ? 'text-cyan-water' : 'text-gray-500'}>
                                  {freq.discount}
                                </span>
                              </div>
                              {freq.recommended && (
                                <span className="text-xs text-cyan-water">Recommended</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : service.commonProblems ? (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-6">Common Problems We Fix</h4>
                        <ul className="space-y-2">
                          {service.commonProblems.map((problem, idx) => (
                            <li key={idx} className="flex items-center text-gray-600">
                              <AlertTriangle className="w-4 h-4 text-amber-500 mr-2" />
                              {problem}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : service.benefits ? (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-6">Benefits for Your Business</h4>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center text-gray-600">
                              <Check className="w-5 h-5 text-green-plant mr-2" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="aspect-video rounded-lg overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800"
                          alt={service.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Pricing Tiers */}
      <Section className="bg-gray-900" dark>
        <SectionHeader
          tag="Pricing"
          title="Setup Packages"
          description="Choose the right package for your space and budget"
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                tier.popular
                  ? 'bg-gradient-to-br from-cyan-water to-green-plant text-white'
                  : 'bg-white text-gray-900'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold-premium text-white text-sm font-medium rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-heading font-semibold mb-1">{tier.name}</h3>
              <p className={tier.popular ? 'text-white/70' : 'text-gray-500'}>{tier.size}</p>

              <div className="my-6">
                <span className="text-3xl font-bold">{tier.startingPrice}</span>
                <span className={tier.popular ? 'text-white/70' : 'text-gray-500'}> starting</span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className={`w-5 h-5 mr-2 flex-shrink-0 ${
                      tier.popular ? 'text-white' : 'text-green-plant'
                    }`} />
                    <span className={tier.popular ? 'text-white/90' : 'text-gray-600'}>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`block w-full text-center py-3 rounded-full font-medium transition-colors ${
                  tier.popular
                    ? 'bg-white text-cyan-water hover:bg-gray-100'
                    : 'bg-cyan-water text-white hover:bg-cyan-water-dark'
                }`}
              >
                Get Quote
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="bg-gradient-to-br from-cyan-water/10 to-green-plant/10 rounded-3xl p-8 md:p-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-semibold text-gray-900 mb-4"
          >
            Ready to Start Your Aquascape Journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            Book a free consultation and let's discuss your vision together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button to="/contact" size="lg" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
              Book Consultation
            </Button>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}
