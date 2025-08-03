'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import ServiceCard from '@/components/ServiceCard'
import { WalletProvider, useWallet } from '@/contexts/WalletContext'
import { User, Star, Briefcase, Clock, CheckCircle, Award, Settings } from 'lucide-react'

// Mock user data
const mockUser = {
  address: '0x1234567890abcdef1234567890abcdef12345678',
  name: 'TechCorp Solutions',
  type: 'provider', // provider or client
  rating: 4.8,
  totalReviews: 47,
  totalServices: 12,
  completedServices: 38,
  reputation: 95,
  joinDate: '2023-01-15'
}

// Mock services data
const mockPublishedServices = [
  {
    id: '1',
    title: 'Desarrollo Web Full-Stack',
    description: 'Creación de aplicaciones web modernas con React, Node.js y bases de datos.',
    price: '2.5',
    company: 'TechCorp Solutions',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    rating: 4.8,
    location: 'Madrid, España',
    category: 'Tecnología',
    status: 'Disponible'
  },
  {
    id: '2',
    title: 'Consultoría en Cloud Computing',
    description: 'Asesoramiento especializado en migración y optimización de infraestructura cloud.',
    price: '3.2',
    company: 'TechCorp Solutions',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
    rating: 4.9,
    location: 'Madrid, España',
    category: 'Tecnología',
    status: 'En curso'
  }
]

const mockHiredServices = [
  {
    id: '3',
    title: 'Diseño de Marca Corporativa',
    description: 'Creación de identidad visual completa para empresas y startups.',
    price: '1.2',
    company: 'Creative Studio',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
    rating: 4.7,
    location: 'Valencia, España',
    category: 'Diseño',
    status: 'Completado'
  }
]

const mockReputationHistory = [
  { date: '2024-01-15', rating: 5, comment: 'Excelente trabajo, muy profesional' },
  { date: '2024-01-10', rating: 4, comment: 'Buen servicio, cumplió con lo acordado' },
  { date: '2024-01-05', rating: 5, comment: 'Altamente recomendado' }
]

function ProfilePage() {
  const { isConnected, account } = useWallet()
  const [activeTab, setActiveTab] = useState<'overview' | 'published' | 'hired' | 'reputation'>('overview')

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: User },
    { id: 'published', name: 'Servicios Publicados', icon: Briefcase },
    { id: 'hired', name: 'Servicios Contratados', icon: Clock },
    { id: 'reputation', name: 'Reputación', icon: Star }
  ]

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <div className="bg-white rounded-xl shadow-soft p-8 max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">
            Conecta tu Wallet
          </h3>
          <p className="text-neutral-600 mb-6">
            Necesitas conectar tu wallet para ver tu perfil
          </p>
          <button className="btn-primary">
            Conectar Wallet
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="text-primary-600" size={32} />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-display font-bold text-neutral-900 mb-1">
              {mockUser.name}
            </h1>
            <p className="text-neutral-600 mb-2">
              {formatAddress(mockUser.address)}
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Star className="text-yellow-400 fill-current" size={16} />
                <span>{mockUser.rating}</span>
                <span>({mockUser.totalReviews} reseñas)</span>
              </div>
              <div className="flex items-center space-x-1">
                <Award className="text-primary-600" size={16} />
                <span>Reputación: {mockUser.reputation}%</span>
              </div>
            </div>
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Settings size={16} />
            <span>Editar Perfil</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-soft p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Briefcase className="text-primary-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">{mockUser.totalServices}</div>
              <div className="text-sm text-neutral-600">Servicios Publicados</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-soft p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-success-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">{mockUser.completedServices}</div>
              <div className="text-sm text-neutral-600">Servicios Completados</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-soft p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="text-yellow-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">{mockUser.rating}</div>
              <div className="text-sm text-neutral-600">Calificación Promedio</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-soft p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Award className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900">{mockUser.reputation}%</div>
              <div className="text-sm text-neutral-600">Reputación</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-soft">
        <div className="border-b border-neutral-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                }`}
              >
                <tab.icon size={16} />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Información del Perfil</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Tipo de Usuario</label>
                    <p className="text-neutral-900">{mockUser.type === 'provider' ? 'Proveedor de Servicios' : 'Cliente'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Miembro desde</label>
                    <p className="text-neutral-900">{new Date(mockUser.joinDate).toLocaleDateString('es-ES')}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Actividad Reciente</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg">
                    <CheckCircle className="text-success-600" size={16} />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Servicio completado</p>
                      <p className="text-xs text-neutral-600">Diseño de Marca Corporativa - hace 2 días</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg">
                    <Star className="text-yellow-600" size={16} />
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Nueva reseña recibida</p>
                      <p className="text-xs text-neutral-600">5 estrellas - hace 1 semana</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Published Services Tab */}
          {activeTab === 'published' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-neutral-900">Servicios Publicados</h3>
                <button className="btn-primary text-sm">
                  Publicar Nuevo Servicio
                </button>
              </div>
              {mockPublishedServices.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {mockPublishedServices.map((service) => (
                    <ServiceCard key={service.id} {...service} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Briefcase className="mx-auto text-neutral-400 mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    No tienes servicios publicados
                  </h3>
                  <p className="text-neutral-600 mb-4">
                    Comienza a ofrecer tus servicios en ServiChain
                  </p>
                  <button className="btn-primary">
                    Publicar Mi Primer Servicio
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hired Services Tab */}
          {activeTab === 'hired' && (
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-6">Servicios Contratados</h3>
              {mockHiredServices.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {mockHiredServices.map((service) => (
                    <ServiceCard key={service.id} {...service} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Clock className="mx-auto text-neutral-400 mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    No has contratado servicios
                  </h3>
                  <p className="text-neutral-600 mb-4">
                    Explora los servicios disponibles en ServiChain
                  </p>
                  <button className="btn-primary">
                    Explorar Servicios
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Reputation Tab */}
          {activeTab === 'reputation' && (
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-6">Historial de Reputación</h3>
              <div className="space-y-4">
                {mockReputationHistory.map((review, index) => (
                  <div key={index} className="bg-neutral-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-neutral-300'}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-neutral-600">
                          {new Date(review.date).toLocaleDateString('es-ES')}
                        </span>
                      </div>
                    </div>
                    <p className="text-neutral-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function PerfilPage() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProfilePage />
        </div>
      </div>
    </WalletProvider>
  )
} 