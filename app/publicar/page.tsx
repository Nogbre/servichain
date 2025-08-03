'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import { WalletProvider, useWallet } from '@/contexts/WalletContext'
import { Upload, Image as ImageIcon, DollarSign, FileText, Tag, MapPin } from 'lucide-react'

const categories = [
  'Tecnología',
  'Finanzas', 
  'Diseño',
  'Marketing',
  'Legal',
  'RRHH',
  'Consultoría',
  'Otros'
]

function PublishForm() {
  const { isConnected, account } = useWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    location: '',
    companyName: ''
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const uploadToIPFS = async (file: File): Promise<string> => {
    // Mock IPFS upload - replace with actual web3.storage or Pinata implementation
    console.log('Uploading to IPFS:', file.name)
    return `ipfs://mock-hash-${Date.now()}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isConnected) {
      alert('Por favor conecta tu wallet primero')
      return
    }

    setIsLoading(true)
    
    try {
      // Upload image to IPFS
      let imageUrl = ''
      if (imageFile) {
        imageUrl = await uploadToIPFS(imageFile)
      }

      // Prepare service data
      const serviceData = {
        ...formData,
        imageUrl,
        provider: account,
        createdAt: new Date().toISOString()
      }

      // TODO: Call smart contract to publish service
      console.log('Publishing service:', serviceData)
      
      // Mock transaction
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('¡Servicio publicado exitosamente!')
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: '',
        price: '',
        location: '',
        companyName: ''
      })
      setImageFile(null)
      setImagePreview('')
      
    } catch (error) {
      console.error('Error publishing service:', error)
      alert('Error al publicar el servicio. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <div className="bg-white rounded-xl shadow-soft p-8 max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">
            Conecta tu Wallet
          </h3>
          <p className="text-neutral-600 mb-6">
            Necesitas conectar tu wallet para publicar servicios
          </p>
          <button className="btn-primary">
            Conectar Wallet
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-soft p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-neutral-900 mb-2">
            Publicar Nuevo Servicio
          </h1>
          <p className="text-neutral-600">
            Completa el formulario para publicar tu servicio en ServiChain
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Título del Servicio *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="input-field pl-10"
                  placeholder="Ej: Desarrollo Web Full-Stack"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Categoría *
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="input-field pl-10"
                >
                  <option value="">Seleccionar categoría</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Descripción del Servicio *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={4}
              className="input-field"
              placeholder="Describe detalladamente tu servicio, experiencia, metodología..."
            />
          </div>

          {/* Price and Location */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Precio (ETH) *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                  className="input-field pl-10"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Ubicación *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="input-field pl-10"
                  placeholder="Ciudad, País"
                />
              </div>
            </div>
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Nombre de la Empresa *
            </label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              required
              className="input-field"
              placeholder="Nombre de tu empresa o consultora"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Imagen del Servicio
            </label>
            <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center">
              {imagePreview ? (
                <div className="space-y-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null)
                      setImagePreview('')
                    }}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Cambiar imagen
                  </button>
                </div>
              ) : (
                <div>
                  <ImageIcon className="mx-auto text-neutral-400 mb-4" size={48} />
                  <div className="space-y-2">
                    <p className="text-neutral-600">
                      Arrastra una imagen aquí o haz clic para seleccionar
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="btn-secondary cursor-pointer inline-flex items-center space-x-2"
                    >
                      <Upload size={16} />
                      <span>Seleccionar Imagen</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-neutral-200">
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Publicando...</span>
                </>
              ) : (
                <>
                  <Upload size={16} />
                  <span>Publicar Servicio</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function PublicarPage() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <PublishForm />
        </div>
      </div>
    </WalletProvider>
  )
} 