'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ServiceCard from '@/components/ServiceCard'
import { WalletProvider } from '@/contexts/WalletContext'
import { ArrowRight, TrendingUp, Shield, Users } from 'lucide-react'

// Mock data for recent services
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
  }
]

const features = [
  {
    icon: Shield,
    title: 'Escrow Seguro',
    description: 'Los pagos se mantienen en smart contracts hasta completar el servicio'
  },
  {
    icon: Users,
    title: 'Reputación On-Chain',
    description: 'Sistema de reputación transparente y verificable en blockchain'
  },
  {
    icon: TrendingUp,
    title: 'Sin Intermediarios',
    description: 'Conexión directa entre empresas y clientes, sin comisiones ocultas'
  }
]

export default function HomePage() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary-50 to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-display font-bold text-neutral-900 mb-6">
                Conecta empresas y clientes
                <span className="block text-primary-600">sin intermediarios</span>
              </h1>
              <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto">
                ServiChain es el marketplace descentralizado donde las empresas publican sus servicios 
                y los clientes los contratan pagando en criptomonedas mediante smart contracts seguros.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/servicios">
                  <button className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
                    <span>Explorar Servicios</span>
                    <ArrowRight size={20} />
                  </button>
                </Link>
                <Link href="/publicar">
                  <button className="btn-secondary text-lg px-8 py-4">
                    Publicar Servicio
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold text-neutral-900 mb-4">
                ¿Por qué elegir ServiChain?
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Nuestra plataforma combina la transparencia de blockchain con la facilidad de uso 
                de las mejores aplicaciones web.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Services Section */}
        <section className="py-20 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-display font-bold text-neutral-900 mb-2">
                  Servicios Recientes
                </h2>
                <p className="text-neutral-600">
                  Descubre los últimos servicios publicados en la plataforma
                </p>
              </div>
              <Link href="/servicios">
                <button className="btn-secondary">
                  Ver Todos
                </button>
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockServices.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              ¿Listo para empezar?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Únete a la revolución del marketplace descentralizado y comienza a ofrecer 
              o contratar servicios de forma segura y transparente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/publicar">
                <button className="bg-white text-primary-600 hover:bg-neutral-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                  Publicar Mi Primer Servicio
                </button>
              </Link>
              <Link href="/servicios">
                <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                  Explorar Servicios
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-neutral-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="ml-2 text-xl font-display font-semibold">
                  ServiChain
                </span>
              </div>
              <p className="text-neutral-400">
                © 2024 ServiChain. Marketplace descentralizado de servicios empresariales.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </WalletProvider>
  )
} 