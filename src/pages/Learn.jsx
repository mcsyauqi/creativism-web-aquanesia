import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  ChevronRight,
  Search,
  Leaf,
  Droplets,
  Sun,
  Wind,
  Calendar,
  Users,
} from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';
import Button from '../components/Button';
import {
  beginnerGuides,
  plantEncyclopedia,
  aquascapeStyles,
  workshops,
} from '../data/learn';

export default function Learn() {
  const [plantSearch, setPlantSearch] = useState('');
  const [selectedPlant, setSelectedPlant] = useState(null);

  const filteredPlants = plantEncyclopedia.filter((plant) =>
    plant.name.toLowerCase().includes(plantSearch.toLowerCase()) ||
    plant.commonName.toLowerCase().includes(plantSearch.toLowerCase())
  );

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1920"
            alt="Learn hero"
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
            Aquascape Academy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Knowledge base untuk semua level aquascaper
          </motion.p>
        </div>
      </section>

      {/* Beginner Guides */}
      <Section id="guides">
        <SectionHeader
          tag="Getting Started"
          title="Beginner Guides"
          description="Start your aquascaping journey with these essential guides"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {beginnerGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-water/10 flex items-center justify-center mr-4 group-hover:bg-cyan-water group-hover:text-white transition-colors">
                  <BookOpen className="w-6 h-6 text-cyan-water group-hover:text-white" />
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {guide.readTime}
                </div>
              </div>

              <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2 group-hover:text-cyan-water transition-colors">
                {guide.title}
              </h3>

              <p className="text-gray-600 mb-4">{guide.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {guide.topics.slice(0, 3).map((topic) => (
                  <span key={topic} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                    {topic}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center text-cyan-water font-medium group-hover:underline">
                Read Guide <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Plant Encyclopedia */}
      <Section id="plants" className="bg-white">
        <SectionHeader
          tag="Reference"
          title="Plant Encyclopedia"
          description="Comprehensive guide to aquatic plants"
        />

        {/* Search */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search plants..."
              value={plantSearch}
              onChange={(e) => setPlantSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-cyan-water focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant, index) => (
            <motion.div
              key={plant.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedPlant(plant)}
              className="bg-aqua-bg rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 text-xs font-medium bg-green-plant/10 text-green-plant rounded-full">
                  {plant.category}
                </span>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  plant.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                  plant.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {plant.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-heading font-semibold text-gray-900 mb-1">
                {plant.commonName}
              </h3>
              <p className="text-sm text-gray-500 italic mb-4">{plant.name}</p>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center text-gray-600">
                  <Sun className="w-4 h-4 mr-2 text-amber-500" />
                  {plant.light}
                </div>
                <div className="flex items-center text-gray-600">
                  <Droplets className="w-4 h-4 mr-2 text-cyan-water" />
                  CO2: {plant.co2}
                </div>
                <div className="flex items-center text-gray-600">
                  <Wind className="w-4 h-4 mr-2 text-green-plant" />
                  {plant.growthRate}
                </div>
                <div className="flex items-center text-gray-600">
                  <Leaf className="w-4 h-4 mr-2 text-green-plant" />
                  {plant.placement}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Plant Modal */}
        {selectedPlant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setSelectedPlant(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  selectedPlant.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                  selectedPlant.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {selectedPlant.difficulty}
                </span>
                <button
                  onClick={() => setSelectedPlant(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Close
                </button>
              </div>

              <h2 className="text-2xl font-heading font-semibold text-gray-900 mb-1">
                {selectedPlant.commonName}
              </h2>
              <p className="text-gray-500 italic mb-4">{selectedPlant.name}</p>

              <p className="text-gray-600 mb-6">{selectedPlant.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-3">
                  <span className="text-xs text-gray-500">Light</span>
                  <p className="font-medium">{selectedPlant.light}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <span className="text-xs text-gray-500">CO2</span>
                  <p className="font-medium">{selectedPlant.co2}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <span className="text-xs text-gray-500">Growth Rate</span>
                  <p className="font-medium">{selectedPlant.growthRate}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <span className="text-xs text-gray-500">Placement</span>
                  <p className="font-medium">{selectedPlant.placement}</p>
                </div>
              </div>

              <h3 className="font-semibold text-gray-900 mb-3">Care Tips</h3>
              <ul className="space-y-2">
                {selectedPlant.careTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start text-gray-600">
                    <span className="w-2 h-2 bg-green-plant rounded-full mr-2 mt-2" />
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </Section>

      {/* Aquascape Styles */}
      <Section id="styles">
        <SectionHeader
          tag="Styles"
          title="Aquascape Styles"
          description="Discover different aquascaping aesthetics and techniques"
        />

        <div className="space-y-8">
          {aquascapeStyles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center bg-white rounded-2xl overflow-hidden shadow-sm`}
            >
              <div className="flex-1 aspect-video lg:aspect-auto lg:h-80">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-2xl font-heading font-semibold text-gray-900">
                    {style.name}
                  </h3>
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                    {style.difficulty}
                  </span>
                </div>

                <p className="text-sm text-cyan-water mb-2">
                  Origin: {style.origin} | Creator: {style.creator}
                </p>

                <p className="text-gray-600 mb-4">{style.description}</p>

                <h4 className="font-semibold text-gray-900 mb-2">Characteristics:</h4>
                <ul className="space-y-1 mb-4">
                  {style.characteristics.slice(0, 4).map((char, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-cyan-water rounded-full mr-2" />
                      {char}
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-gray-500">
                  Maintenance: <span className="font-medium">{style.maintenance}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Workshops */}
      <Section id="workshops" className="bg-gray-900" dark>
        <SectionHeader
          tag="Learn Together"
          title="Join Our Workshops"
          description="Hands-on learning experience with expert guidance"
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {workshops.map((workshop, index) => (
            <motion.div
              key={workshop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6"
            >
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-4 ${
                workshop.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                workshop.level === 'Advanced' ? 'bg-purple-100 text-purple-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {workshop.level}
              </span>

              <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                {workshop.name}
              </h3>

              <p className="text-gray-600 mb-4">{workshop.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {workshop.duration}
                </span>
                <span className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  Max {workshop.maxParticipants}
                </span>
              </div>

              <div className="flex items-center text-sm text-cyan-water mb-4">
                <Calendar className="w-4 h-4 mr-1" />
                {workshop.frequency}
              </div>

              <div className="border-t pt-4 mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Includes:</p>
                <ul className="space-y-1">
                  {workshop.includes.slice(0, 4).map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center">
                      <ChevronRight className="w-3 h-3 mr-1 text-cyan-water" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">{workshop.price}</span>
                <Button to="/contact" size="sm">Register</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}
