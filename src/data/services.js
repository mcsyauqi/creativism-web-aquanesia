import { MessageSquare, Wrench, CalendarCheck, AlertTriangle, Building2 } from 'lucide-react';

export const services = [
  {
    id: 'consultation',
    icon: 'MessageSquare',
    name: 'Consultation',
    tagline: 'Start with expert guidance',
    price: 'Rp 300.000',
    priceNote: '60 menit, dapat di-deduct jika lanjut project',
    description: 'Sesi konsultasi one-on-one dengan aquascape designer kami untuk membahas vision, space, dan budget Anda.',
    includes: [
      'Assessment space dan kebutuhan',
      'Style recommendation sesuai preference',
      'Equipment recommendation',
      'Budget estimation',
      'Basic layout concept sketch'
    ],
    ideal: 'Untuk yang baru mulai dan ingin guidance sebelum invest'
  },
  {
    id: 'design-setup',
    icon: 'Wrench',
    name: 'Tank Design & Setup',
    tagline: 'Full service dari concept to completion',
    price: 'Starting from Rp 5.000.000',
    priceNote: 'Termasuk tank, equipment, hardscape, plants, dan setup',
    description: 'Complete service dari planning sampai selesai. Kami handle everything - Anda tinggal enjoy hasilnya.',
    includes: [
      'Consultation & planning',
      'Equipment procurement',
      'Hardscape layout & arrangement',
      'Planting',
      'Cycling period (2-4 minggu)',
      'Fish introduction',
      '1 month free maintenance'
    ],
    process: [
      { step: 1, title: 'Consultation', duration: 'Week 1', description: 'Discuss vision, measure space, set budget' },
      { step: 2, title: 'Design & Planning', duration: 'Week 1-2', description: 'Create layout, select materials' },
      { step: 3, title: 'Procurement', duration: 'Week 2-3', description: 'Source tank, equipment, hardscape' },
      { step: 4, title: 'Setup', duration: 'Week 3-4', description: 'Install tank, arrange hardscape, plant' },
      { step: 5, title: 'Cycling', duration: 'Week 4-7', description: 'Establish beneficial bacteria' },
      { step: 6, title: 'Fish Introduction', duration: 'Week 7-8', description: 'Add livestock gradually' }
    ],
    ideal: 'Untuk yang mau hassle-free experience'
  },
  {
    id: 'maintenance',
    icon: 'CalendarCheck',
    name: 'Maintenance Service',
    tagline: 'Keep your tank pristine',
    price: 'Rp 500.000 - 1.500.000',
    priceNote: 'Per visit, tergantung tank size',
    description: 'Regular maintenance untuk keep tank Anda dalam kondisi optimal. Available untuk tanks yang kami setup atau existing tanks.',
    includes: [
      'Water change (30-50%)',
      'Plant trimming & replanting',
      'Algae control & removal',
      'Filter cleaning & maintenance',
      'Equipment check',
      'Fish health assessment',
      'Water parameter testing'
    ],
    frequencies: [
      { name: 'Weekly', discount: '20% off', recommended: true },
      { name: 'Bi-weekly', discount: '10% off', recommended: false },
      { name: 'Monthly', discount: 'Standard rate', recommended: false }
    ],
    ideal: 'Untuk yang sibuk atau prefer professional care'
  },
  {
    id: 'rescue',
    icon: 'AlertTriangle',
    name: 'Aquascape Rescue',
    tagline: 'We\'ll save your tank',
    price: 'Custom Quote',
    priceNote: 'Assessment fee: Rp 200.000 (deductible)',
    description: 'Tank bermasalah? Algae outbreak, plant melting, fish dying? Kami bisa bantu diagnose dan fix.',
    includes: [
      'Problem assessment & diagnosis',
      'Water parameter testing',
      'Treatment plan creation',
      'Recovery process implementation',
      'Follow-up visits',
      'Prevention advice'
    ],
    commonProblems: [
      'Algae outbreaks (BBA, hair algae, green water)',
      'Plant melting or dying',
      'Fish disease',
      'Cloudy water',
      'Equipment malfunction'
    ],
    ideal: 'Untuk tank yang butuh emergency intervention'
  },
  {
    id: 'corporate',
    icon: 'Building2',
    name: 'Corporate & Commercial',
    tagline: 'Stunning displays for your business',
    price: 'Custom Quote',
    priceNote: 'Project-based pricing with maintenance contract',
    description: 'Custom aquarium installations untuk offices, restaurants, hotels, clinics. Complete solution dengan ongoing maintenance.',
    includes: [
      'Site survey & consultation',
      'Custom design proposal',
      'Equipment & material sourcing',
      'Professional installation',
      'Ongoing maintenance contract',
      'Emergency support'
    ],
    benefits: [
      'Create impressive focal points',
      'Enhance customer experience',
      'Reduce stress in waiting areas',
      'Showcase environmental commitment',
      'Unique branding opportunity'
    ],
    ideal: 'Untuk businesses yang mau premium aquarium feature'
  }
];

export const pricingTiers = [
  {
    name: 'Nano Setup',
    size: '30-45cm tanks',
    startingPrice: 'Rp 5.000.000',
    includes: ['Rimless tank', 'LED lighting', 'Filter', 'Hardscape', 'Plants', 'Setup & cycling']
  },
  {
    name: 'Standard Setup',
    size: '60-90cm tanks',
    startingPrice: 'Rp 12.000.000',
    includes: ['Premium rimless tank', 'High-end LED', 'Canister filter', 'CO2 system', 'Premium hardscape', 'Full planting', 'Setup & cycling', '1 month maintenance'],
    popular: true
  },
  {
    name: 'Premium Setup',
    size: '120cm+ tanks',
    startingPrice: 'Rp 25.000.000',
    includes: ['Custom ultra-clear tank', 'Premium lighting system', 'Professional filtration', 'Full CO2 system', 'Curated hardscape', 'Extensive planting', 'Livestock', 'Full setup', '3 months maintenance']
  }
];
