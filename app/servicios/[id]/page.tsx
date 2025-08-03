'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import { WalletProvider, useWallet } from '@/contexts/WalletContext'
import { Star, MapPin, Clock, User, Shield, CheckCircle, AlertCircle } from 'lucide-react'

// Mock service data
const mockService = {
  id: '1',
  title: 'Desarrollo Web Full-Stack',
  description: 'Creación de aplicaciones web modernas con React, Node.js y bases de datos. Especializado en desarrollo de aplicaciones empresariales escalables y mantenibles. Incluye diseño de arquitectura, desarrollo frontend y backend, integración de APIs, y despliegue en la nube.',
  longDescription: `Ofrezco servicios completos de desarrollo web full-stack con más de 5 años de experiencia en el sector. Mi enfoque incluye:

• Desarrollo frontend con React, Vue.js y tecnologías modernas
• Backend robusto con Node.js, Python (Django/Flask) y bases de datos
• Arquitectura de microservicios y APIs RESTful
• Integración con servicios cloud (AWS, Google Cloud, Azure)
• Optimización de rendimiento y SEO
• Mantenimiento y soporte post-lanzamiento

Trabajo con metodologías ágiles y mantengo comunicación constante con el cliente durante todo el proceso de desarrollo.`,
  price: '2.5',
  company: 'TechCorp Solutions',
  providerAddress: '0x1234567890abcdef1234567890abcdef12345678',
  imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
  rating: 4.8,
  totalReviews: 47,
  location: 'Madrid, España',
  category: 'Tecnología',
  status: 'Disponible', // Disponible, En curso, Completado
  estimatedDuration: '4-6 semanas',
  skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker', 'TypeScript'],
  portfolio: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
  ]
}

function ServiceDetail() {
  const { isConnected, account } = useWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [showHireModal, setShowHireModal] = useState(false)

  const handleHire = async () => {
    if (!isConnected) {
      alert('Por favor conecta tu wallet primero')
      return
    }

    setIsLoading(true)
    try {
      // TODO: Call smart contract to create escrow
      console.log('Creating escrow for service:', mockService.id)
      
      // Mock transaction
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      alert('¡Servicio contratado exitosamente! El pago se mantendrá en escrow hasta completar el servicio.')
      setShowHireModal(false)
      
    } catch (error) {
      console.error('Error hiring service:', error)
      alert('Error al contratar el servicio. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Service Image */}
          <div className="relative h-96 rounded-xl overflow-hidden">
            <Image
              src={mockService.imageUrl}
              alt={mockService.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Service Info */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-display font-bold text-neutral-900 mb-2">
                  {mockService.title}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-neutral-600">
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span>{mockService.rating}</span>
                    <span>({mockService.totalReviews} reseñas)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin size={16} />
                    <span>{mockService.location}</span>
                  </div>
                </div>
              </div>
              <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                {mockService.category}
              </span>
            </div>

            <div className="prose prose-neutral max-w-none">
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">Descripción</h3>
              <p className="text-neutral-700 leading-relaxed mb-6">
                {mockService.description}
              </p>
              
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">Descripción Detallada</h3>
              <div className="text-neutral-700 leading-relaxed whitespace-pre-line">
                {mockService.longDescription}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Tecnologías y Habilidades</h3>
            <div className="flex flex-wrap gap-2">
              {mockService.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Portfolio</h3>
            <div className="grid grid-cols-3 gap-4">
              {mockService.portfolio.map((image, index) => (
                <div key={index} className="relative h-32 rounded-lg overflow-hidden">
                  <Image
                    src={image}
                    alt={`Portfolio ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <div className="bg-white rounded-xl shadow-soft p-6 sticky top-6">
            <div className="text-center mb-6">
              <div className="text-3xl font-bold text-neutral-900 mb-1">
                {mockService.price} ETH
              </div>
              <div className="text-sm text-neutral-600">
                Precio fijo
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">Duración estimada:</span>
                <span className="font-medium">{mockService.estimatedDuration}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">Estado:</span>
                <span className="font-medium text-success-600">{mockService.status}</span>
              </div>
            </div>

            <button
              onClick={() => setShowHireModal(true)}
              className="btn-primary w-full"
            >
              Contratar Servicio
            </button>

            <div className="mt-4 p-3 bg-primary-50 rounded-lg">
              <div className="flex items-start space-x-2">
                <Shield className="text-primary-600 mt-0.5" size={16} />
                <div className="text-xs text-primary-700">
                  <div className="font-medium">Pago Seguro</div>
                  <div>El pago se mantiene en escrow hasta completar el servicio</div>
                </div>
              </div>
            </div>
          </div>

          {/* Provider Info */}
          <div className="bg-white rounded-xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Proveedor del Servicio</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="text-primary-600" size={20} />
                </div>
                <div>
                  <div className="font-medium text-neutral-900">{mockService.company}</div>
                  <div className="text-sm text-neutral-600">
                    {formatAddress(mockService.providerAddress)}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-neutral-600">
                <Star className="text-yellow-400 fill-current" size={14} />
                <span>{mockService.rating} ({mockService.totalReviews} reseñas)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hire Modal */}
      {showHireModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-neutral-900 mb-4">
              Confirmar Contratación
            </h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-neutral-600">Servicio:</span>
                <span className="font-medium">{mockService.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Precio:</span>
                <span className="font-medium">{mockService.price} ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Proveedor:</span>
                <span className="font-medium">{mockService.company}</span>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
              <div className="flex items-start space-x-2">
                <AlertCircle className="text-yellow-600 mt-0.5" size={16} />
                <div className="text-sm text-yellow-800">
                  Al confirmar, se creará un smart contract de escrow que mantendrá el pago hasta completar el servicio.
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowHireModal(false)}
                className="btn-secondary flex-1"
                disabled={isLoading}
              >
                Cancelar
              </button>
              <button
                onClick={handleHire}
                disabled={isLoading}
                className="btn-primary flex-1 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Procesando...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle size={16} />
                    <span>Confirmar</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ServiceDetailPage() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ServiceDetail />
        </div>
      </div>
    </WalletProvider>
  )
} 