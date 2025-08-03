'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import ServiceCard from '@/components/ServiceCard'
import { WalletProvider } from '@/contexts/WalletContext'
import { Filter, Search, Grid, List } from 'lucide-react'

// Mock data for services
const mockServices = [
  {
    id: '1',
    title: 'Desarrollo Web Full-Stack',
    description: 'Creación de aplicaciones web modernas con React, Node.js y bases de datos.',
    price: '2.5',
    company: 'TechCorp Solutions',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    rating: 4.8,
    location: 'Madrid, España',
    category: 'Tecnología'
  },
  {
    id: '2',
    title: 'Consultoría Financiera',
    description: 'Asesoramiento especializado en finanzas corporativas y estrategias de inversión.',
    price: '1.8',
    company: 'FinancePro Consulting',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    rating: 4.9,
    location: 'Barcelona, España',
    category: 'Finanzas'
  },
  {
    id: '3',
    title: 'Diseño de Marca Corporativa',
    description: 'Creación de identidad visual completa para empresas y startups.',
    price: '1.2',
    company: 'Creative Studio',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
    rating: 4.7,
    location: 'Valencia, España',
    category: 'Diseño'
  },
  {
    id: '4',
    title: 'Marketing Digital',
    description: 'Estrategias completas de marketing digital y gestión de redes sociales.',
    price: '3.0',
    company: 'Digital Marketing Pro',
    imageUrl: 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=400&h=300&fit=crop',
    rating: 4.6,
    location: 'Sevilla, España',
    category: 'Marketing'
  },
  {
    id: '5',
    title: 'Auditoría Legal',
    description: 'Servicios de auditoría legal y cumplimiento normativo para empresas.',
    price: '4.5',
    company: 'Legal Experts',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
    rating: 4.9,
    location: 'Bilbao, España',
    category: 'Legal'
  },
  {
    id: '6',
    title: 'Gestión de Recursos Humanos',
    description: 'Consultoría en RRHH, reclutamiento y desarrollo organizacional.',
    price: '2.8',
    company: 'HR Solutions',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    rating: 4.5,
    location: 'Málaga, España',
    category: 'RRHH'
  }
]

const categories = ['Todas', 'Tecnología', 'Finanzas', 'Diseño', 'Marketing', 'Legal', 'RRHH']
const priceRanges = [
  { label: 'Todos los precios', min: 0, max: Infinity },
  { label: 'Menos de 1 ETH', min: 0, max: 1 },
  { label: '1-2 ETH', min: 1, max: 2 },
  { label: '2-5 ETH', min: 2, max: 5 },
  { label: 'Más de 5 ETH', min: 5, max: Infinity }
]

export default function ServiciosPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [selectedPriceRange, setSelectedPriceRange] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredServices = mockServices.filter(service => {
    const matchesCategory = selectedCategory === 'Todas' || service.category === selectedCategory
    const matchesPrice = parseFloat(service.price) >= priceRanges[selectedPriceRange].min && 
                        parseFloat(service.price) <= priceRanges[selectedPriceRange].max
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.company.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesCategory && matchesPrice && matchesSearch
  })

  return (
    <WalletProvider>
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-neutral-900 mb-2">
              Servicios Disponibles
            </h1>
            <p className="text-neutral-600">
              Encuentra el servicio perfecto para tu empresa
            </p>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
                  <input
                    type="text"
                    placeholder="Buscar servicios..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <select
                  value={selectedPriceRange}
                  onChange={(e) => setSelectedPriceRange(parseInt(e.target.value))}
                  className="input-field"
                >
                  {priceRanges.map((range, index) => (
                    <option key={index} value={index}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-neutral-100">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-neutral-600">Vista:</span>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-neutral-400'}`}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-neutral-400'}`}
                >
                  <List size={16} />
                </button>
              </div>
              
              <div className="text-sm text-neutral-600">
                {filteredServices.length} servicios encontrados
              </div>
            </div>
          </div>

          {/* Services Grid */}
          {filteredServices.length > 0 ? (
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-white rounded-xl shadow-soft p-8">
                <Filter className="mx-auto text-neutral-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  No se encontraron servicios
                </h3>
                <p className="text-neutral-600">
                  Intenta ajustar los filtros o buscar con otros términos
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </WalletProvider>
  )
} 