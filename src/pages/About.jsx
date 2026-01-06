import { motion } from 'framer-motion';
import { Award, Heart, Target, Users } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';
import { stats } from '../data/testimonials';

const team = [
  {
    name: 'Andi Pratama',
    role: 'Founder & Lead Designer',
    bio: '15 tahun pengalaman aquascaping. Certified aquascaper dan judge di kompetisi nasional.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    name: 'Sari Dewi',
    role: 'Plant Specialist',
    bio: 'Ahli dalam rare plants dan propagation. Background in botany dari IPB.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    name: 'Budi Santoso',
    role: 'Fish Expert',
    bio: '10+ tahun experience dalam freshwater fish care dan breeding.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
];

const achievements = [
  'Featured in Aquascape Magazine Indonesia',
  '1st Place - National Aquascaping Competition 2022',
  'Official Partner - ADA Indonesia',
  'Certified by International Aquatic Plants Layout Contest',
];

const values = [
  {
    icon: Heart,
    title: 'Passion',
    description: 'We truly love what we do. Every project is crafted with genuine care and attention.',
  },
  {
    icon: Target,
    title: 'Excellence',
    description: 'We never compromise on quality. Only the best products and services for our customers.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We believe in building a community of aquascaping enthusiasts who learn and grow together.',
  },
  {
    icon: Award,
    title: 'Expertise',
    description: 'Years of experience and continuous learning ensure we deliver expert-level results.',
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1920"
            alt="About hero"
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
            About AquaNesia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Bringing the beauty of underwater landscapes to your space since 2014
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-cyan-water bg-cyan-water/10 rounded-full">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-gray-900 mb-6">
              From Hobby to Passion to Business
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                AquaNesia lahir dari obsesi terhadap keindahan underwater landscape.
                Dimulai dari hobi personal di tahun 2014, founder kami mulai sharing
                knowledge dan membantu teman-teman setup aquascape mereka.
              </p>
              <p>
                Dari word of mouth, permintaan semakin banyak. Orang-orang tertarik
                bukan hanya dengan hasil akhirnya, tapi juga dengan approach kami
                yang menitikberatkan pada edukasi dan sustainability.
              </p>
              <p>
                Di 2018, AquaNesia resmi berdiri sebagai one-stop solution untuk
                aquascaping - dari products sampai design services. Showroom kami
                di Kemang menjadi gathering place bagi komunitas aquascaping Jakarta.
              </p>
              <p className="font-medium text-cyan-water">
                Misi kami: Membawa keindahan alam bawah air ke setiap space, dan
                membuat aquascaping accessible untuk semua orang.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800"
                alt="Our showroom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6">
              <p className="text-4xl font-heading font-bold text-cyan-water">2014</p>
              <p className="text-gray-600">Founded</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-white">
        <SectionHeader
          tag="Our Values"
          title="What Drives Us"
          description="The principles that guide everything we do"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-water to-green-plant flex items-center justify-center">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeader
          tag="Our Team"
          title="Meet the Experts"
          description="Passionate aquascapers dedicated to helping you succeed"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-cyan-water font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section className="bg-gray-900" dark>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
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

      {/* Achievements */}
      <Section>
        <SectionHeader
          tag="Recognition"
          title="Achievements & Awards"
          description="Our dedication to excellence has been recognized"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center bg-white rounded-xl p-5 shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-gold-premium/10 flex items-center justify-center mr-4 flex-shrink-0">
                <Award className="w-6 h-6 text-gold-premium" />
              </div>
              <p className="text-gray-800 font-medium">{achievement}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-gradient-to-br from-cyan-water to-green-plant text-white">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-semibold mb-4"
          >
            Visit Our Showroom
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 mb-8 max-w-2xl mx-auto"
          >
            Come see our display tanks, meet the team, and experience AquaNesia firsthand.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-cyan-water rounded-full font-medium hover:bg-gray-100 transition-colors"
          >
            Get Directions
          </motion.a>
        </div>
      </Section>
    </div>
  );
}
