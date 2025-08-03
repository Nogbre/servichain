# ServiChain - Marketplace Descentralizado de Servicios

ServiChain es un marketplace descentralizado donde las empresas publican sus servicios y los clientes pueden contratarlos pagando en criptomonedas mediante smart contracts con escrow. La plataforma incluye un sistema de reputación on-chain y gestión de disputas.

## 🚀 Características

- **Marketplace Descentralizado**: Conexión directa entre empresas y clientes sin intermediarios
- **Smart Contracts con Escrow**: Pagos seguros mantenidos en contratos inteligentes
- **Reputación On-Chain**: Sistema de reputación transparente y verificable
- **Gestión de Disputas**: Resolución de conflictos mediante smart contracts
- **Interfaz Minimalista**: Diseño limpio y profesional con TailwindCSS
- **Multi-Chain**: Compatible con Avalanche y Arbitrum

## 🛠️ Tecnologías

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS
- **Blockchain**: Ethers.js, MetaMask
- **Storage**: IPFS (web3.storage)
- **UI Components**: Lucide React, Headless UI

## 📁 Estructura del Proyecto

```
servichain/
├── app/                    # Next.js App Router
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── servicios/         # Páginas de servicios
│   ├── publicar/          # Página de publicación
│   └── perfil/            # Página de perfil
├── components/            # Componentes reutilizables
│   ├── Navbar.tsx         # Barra de navegación
│   └── ServiceCard.tsx    # Tarjeta de servicio
├── contexts/              # Contextos de React
│   └── WalletContext.tsx  # Gestión de wallet
├── types/                 # Definiciones de tipos
└── public/                # Archivos estáticos
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- MetaMask instalado en el navegador

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd servichain
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
```

Editar `.env.local` con tus configuraciones:
```env
NEXT_PUBLIC_WEB3_STORAGE_TOKEN=your_web3_storage_token
NEXT_PUBLIC_CONTRACT_ADDRESS=your_smart_contract_address
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

## 📱 Páginas y Funcionalidades

### 🏠 HomePage
- Hero section con mensaje principal
- Características destacadas
- Servicios recientes
- Call-to-action para explorar

### 📋 ServiciosPage
- Lista filtrable de servicios
- Filtros por categoría y precio
- Búsqueda por texto
- Vista en grid y lista

### ➕ PublicarServicioPage
- Formulario completo de publicación
- Upload de imágenes a IPFS
- Validación de campos
- Integración con smart contracts

### 🔍 ServicioDetallePage
- Información completa del servicio
- Imágenes y portfolio
- Información del proveedor
- Botón de contratación con escrow

### 👤 PerfilPage
- Información del usuario
- Servicios publicados y contratados
- Historial de reputación
- Estadísticas de actividad

## 🔗 Integración con Smart Contracts

### Funciones Principales

```typescript
// Publicar servicio
async function publishService(serviceData: ServiceData) {
  // TODO: Implementar llamada al smart contract
  const contract = new ethers.Contract(contractAddress, abi, signer)
  const tx = await contract.publishService(serviceData)
  await tx.wait()
}

// Contratar servicio
async function hireService(serviceId: string, price: string) {
  // TODO: Implementar creación de escrow
  const contract = new ethers.Contract(contractAddress, abi, signer)
  const tx = await contract.createEscrow(serviceId, { value: price })
  await tx.wait()
}

// Completar servicio
async function completeService(escrowId: string) {
  // TODO: Implementar liberación de fondos
  const contract = new ethers.Contract(contractAddress, abi, signer)
  const tx = await contract.releaseFunds(escrowId)
  await tx.wait()
}
```

## 🎨 Diseño y UX

### Paleta de Colores
- **Primario**: Azul (#0ea5e9)
- **Neutral**: Grises (#fafafa, #e5e5e5, #525252)
- **Éxito**: Verde (#22c55e)
- **Fondo**: Gris claro (#fafafa)

### Tipografías
- **Display**: Poppins (títulos)
- **Body**: Inter (texto general)

### Componentes
- Botones con estados hover y loading
- Cards con sombras suaves
- Formularios con validación visual
- Modales para confirmaciones

## 🔧 Configuración para Producción

### Despliegue en Vercel

1. **Conectar repositorio a Vercel**
2. **Configurar variables de entorno**
3. **Desplegar automáticamente**

### Configuración de IPFS

```typescript
import { Web3Storage } from 'web3.storage'

const client = new Web3Storage({ token: process.env.NEXT_PUBLIC_WEB3_STORAGE_TOKEN })

export async function uploadToIPFS(file: File): Promise<string> {
  const cid = await client.put([file])
  return `ipfs://${cid}/${file.name}`
}
```

## 🧪 Testing

```bash
# Ejecutar tests
npm run test

# Ejecutar linting
npm run lint

# Build de producción
npm run build
```

## 📝 TODO para Hackatón

### Prioridad Alta
- [ ] Integrar smart contracts reales
- [ ] Implementar upload a IPFS
- [ ] Conectar con MetaMask
- [ ] Sistema de escrow funcional

### Prioridad Media
- [ ] Sistema de reputación
- [ ] Gestión de disputas
- [ ] Notificaciones push
- [ ] Chat entre usuarios

### Prioridad Baja
- [ ] Multi-chain support
- [ ] Analytics dashboard
- [ ] Sistema de reviews
- [ ] API documentation

## 🤝 Contribución

1. Fork el proyecto
2. Crear feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Equipo

- **Desarrollador Frontend**: [Tu Nombre]
- **Smart Contracts**: [Tu Nombre]
- **UI/UX Design**: [Tu Nombre]

## 📞 Contacto

- **Email**: tu-email@ejemplo.com
- **GitHub**: [@tu-usuario](https://github.com/tu-usuario)
- **LinkedIn**: [Tu Perfil](https://linkedin.com/in/tu-perfil)

---

**ServiChain** - Revolucionando el marketplace de servicios empresariales con blockchain 🚀 