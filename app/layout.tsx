import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ServiChain - Marketplace Descentralizado de Servicios',
  description: 'Conecta empresas y clientes sin intermediarios mediante smart contracts y blockchain.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-neutral-50">
        {children}
      </body>
    </html>
  )
} 