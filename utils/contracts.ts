import { ethers } from 'ethers'

// Service interface
export interface ServiceData {
  title: string
  description: string
  category: string
  price: string
  location: string
  companyName: string
  imageUrl: string
  provider: string
  createdAt: string
}

// Escrow interface
export interface EscrowData {
  id: string
  serviceId: string
  client: string
  provider: string
  amount: string
  status: 'pending' | 'in_progress' | 'completed' | 'disputed'
  createdAt: string
  completedAt?: string
}

/**
 * Get contract instance
 * @param signer - Ethers signer
 * @returns Contract instance
 */
export function getContract(signer: ethers.JsonRpcSigner) {
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS
  if (!contractAddress) {
    throw new Error('Contract address not configured')
  }

  // TODO: Import actual ABI
  const abi = [
    // Service management
    'function publishService(string title, string description, string category, uint256 price, string location, string companyName, string imageUrl) external returns (uint256)',
    'function getService(uint256 serviceId) external view returns (tuple(string title, string description, string category, uint256 price, string location, string companyName, string imageUrl, address provider, uint256 createdAt, bool active))',
    'function getServices() external view returns (uint256[])',
    
    // Escrow management
    'function createEscrow(uint256 serviceId) external payable returns (uint256)',
    'function releaseFunds(uint256 escrowId) external',
    'function disputeEscrow(uint256 escrowId) external',
    'function getEscrow(uint256 escrowId) external view returns (tuple(uint256 serviceId, address client, address provider, uint256 amount, uint8 status, uint256 createdAt, uint256 completedAt))',
    
    // Reputation system
    'function rateProvider(uint256 escrowId, uint8 rating, string comment) external',
    'function getProviderRating(address provider) external view returns (uint256 totalRating, uint256 totalReviews)',
    
    // Events
    'event ServicePublished(uint256 indexed serviceId, address indexed provider, string title, uint256 price)',
    'event EscrowCreated(uint256 indexed escrowId, uint256 indexed serviceId, address indexed client, uint256 amount)',
    'event EscrowCompleted(uint256 indexed escrowId, address indexed provider)',
    'event EscrowDisputed(uint256 indexed escrowId, address indexed disputer)'
  ]

  return new ethers.Contract(contractAddress, abi, signer)
}

/**
 * Publish a new service
 * @param signer - Ethers signer
 * @param serviceData - Service data
 * @returns Transaction hash
 */
export async function publishService(signer: ethers.JsonRpcSigner, serviceData: ServiceData): Promise<string> {
  try {
    const contract = getContract(signer)
    
    // Convert price to wei
    const priceInWei = ethers.parseEther(serviceData.price)
    
    console.log('Publishing service:', serviceData.title)
    
    const tx = await contract.publishService(
      serviceData.title,
      serviceData.description,
      serviceData.category,
      priceInWei,
      serviceData.location,
      serviceData.companyName,
      serviceData.imageUrl
    )
    
    console.log('Transaction sent:', tx.hash)
    
    // Wait for transaction confirmation
    const receipt = await tx.wait()
    console.log('Transaction confirmed:', receipt.hash)
    
    return receipt.hash
  } catch (error) {
    console.error('Error publishing service:', error)
    throw new Error('Failed to publish service')
  }
}

/**
 * Get all services
 * @param signer - Ethers signer
 * @returns Array of service IDs
 */
export async function getServices(signer: ethers.JsonRpcSigner): Promise<string[]> {
  try {
    const contract = getContract(signer)
    const serviceIds = await contract.getServices()
    return serviceIds.map((id: ethers.BigNumberish) => id.toString())
  } catch (error) {
    console.error('Error getting services:', error)
    throw new Error('Failed to get services')
  }
}

/**
 * Get service details
 * @param signer - Ethers signer
 * @param serviceId - Service ID
 * @returns Service data
 */
export async function getService(signer: ethers.JsonRpcSigner, serviceId: string): Promise<any> {
  try {
    const contract = getContract(signer)
    const service = await contract.getService(serviceId)
    
    return {
      id: serviceId,
      title: service[0],
      description: service[1],
      category: service[2],
      price: ethers.formatEther(service[3]),
      location: service[4],
      companyName: service[5],
      imageUrl: service[6],
      provider: service[7],
      createdAt: new Date(Number(service[8]) * 1000).toISOString(),
      active: service[9]
    }
  } catch (error) {
    console.error('Error getting service:', error)
    throw new Error('Failed to get service')
  }
}

/**
 * Create escrow for service
 * @param signer - Ethers signer
 * @param serviceId - Service ID
 * @param price - Service price in ETH
 * @returns Transaction hash
 */
export async function createEscrow(signer: ethers.JsonRpcSigner, serviceId: string, price: string): Promise<string> {
  try {
    const contract = getContract(signer)
    const priceInWei = ethers.parseEther(price)
    
    console.log('Creating escrow for service:', serviceId)
    
    const tx = await contract.createEscrow(serviceId, { value: priceInWei })
    
    console.log('Escrow transaction sent:', tx.hash)
    
    const receipt = await tx.wait()
    console.log('Escrow transaction confirmed:', receipt.hash)
    
    return receipt.hash
  } catch (error) {
    console.error('Error creating escrow:', error)
    throw new Error('Failed to create escrow')
  }
}

/**
 * Release funds from escrow
 * @param signer - Ethers signer
 * @param escrowId - Escrow ID
 * @returns Transaction hash
 */
export async function releaseFunds(signer: ethers.JsonRpcSigner, escrowId: string): Promise<string> {
  try {
    const contract = getContract(signer)
    
    console.log('Releasing funds from escrow:', escrowId)
    
    const tx = await contract.releaseFunds(escrowId)
    
    console.log('Release transaction sent:', tx.hash)
    
    const receipt = await tx.wait()
    console.log('Release transaction confirmed:', receipt.hash)
    
    return receipt.hash
  } catch (error) {
    console.error('Error releasing funds:', error)
    throw new Error('Failed to release funds')
  }
}

/**
 * Rate a provider
 * @param signer - Ethers signer
 * @param escrowId - Escrow ID
 * @param rating - Rating (1-5)
 * @param comment - Review comment
 * @returns Transaction hash
 */
export async function rateProvider(signer: ethers.JsonRpcSigner, escrowId: string, rating: number, comment: string): Promise<string> {
  try {
    const contract = getContract(signer)
    
    console.log('Rating provider for escrow:', escrowId)
    
    const tx = await contract.rateProvider(escrowId, rating, comment)
    
    console.log('Rating transaction sent:', tx.hash)
    
    const receipt = await tx.wait()
    console.log('Rating transaction confirmed:', receipt.hash)
    
    return receipt.hash
  } catch (error) {
    console.error('Error rating provider:', error)
    throw new Error('Failed to rate provider')
  }
}

/**
 * Mock function for development/testing
 * @param serviceData - Service data
 * @returns Mock transaction hash
 */
export async function mockPublishService(serviceData: ServiceData): Promise<string> {
  console.log('Mock publishing service:', serviceData.title)
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Return mock transaction hash
  return `0x${Math.random().toString(16).substr(2, 64)}`
} 