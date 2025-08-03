'use client'

import Link from 'next/link'
import { useWallet } from '@/contexts/WalletContext'
import { Wallet, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { account, isConnected, connectWallet, disconnectWallet, isLoading } = useWallet()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Publicar Servicio', href: '/publicar' },
    { name: 'Mi Perfil', href: '/perfil' },
  ]

  return (
    <nav className="bg-white shadow-soft border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="ml-2 text-xl font-display font-semibold text-neutral-900">
                ServiChain
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-neutral-600 hover:text-neutral-900 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {/* Wallet Connection */}
            <div className="hidden md:block">
              {isConnected ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-neutral-600">
                    {formatAddress(account!)}
                  </span>
                  <button
                    onClick={disconnectWallet}
                    className="btn-secondary text-sm py-2 px-4"
                  >
                    Desconectar
                  </button>
                </div>
              ) : (
                <button
                  onClick={connectWallet}
                  disabled={isLoading}
                  className="btn-primary text-sm py-2 px-4 flex items-center space-x-2"
                >
                  <Wallet size={16} />
                  <span>{isLoading ? 'Conectando...' : 'Conectar Wallet'}</span>
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neutral-600 hover:text-neutral-900 p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-neutral-100">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-neutral-600 hover:text-neutral-900 block px-3 py-2 text-base font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Wallet Connection */}
            <div className="pt-4 border-t border-neutral-200">
              {isConnected ? (
                <div className="px-3 py-2">
                  <p className="text-sm text-neutral-600 mb-2">
                    {formatAddress(account!)}
                  </p>
                  <button
                    onClick={disconnectWallet}
                    className="btn-secondary w-full text-sm py-2 px-4"
                  >
                    Desconectar
                  </button>
                </div>
              ) : (
                <button
                  onClick={connectWallet}
                  disabled={isLoading}
                  className="btn-primary w-full text-sm py-2 px-4 mx-3 flex items-center justify-center space-x-2"
                >
                  <Wallet size={16} />
                  <span>{isLoading ? 'Conectando...' : 'Conectar Wallet'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
} 