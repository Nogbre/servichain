'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star, MapPin, Clock } from 'lucide-react'

interface ServiceCardProps {
  id: string
  title: string
  description: string
  price: string
  company: string
  imageUrl: string
  rating: number
  location: string
  category: string
}

export default function ServiceCard({
  id,
  title,
  description,
  price,
  company,
  imageUrl,
  rating,
  location,
  category
}: ServiceCardProps) {
  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
        <Image
          src={imageUrl || '/placeholder-service.jpg'}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 left-2">
          <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 line-clamp-1">
            {title}
          </h3>
          <p className="text-sm text-neutral-600 line-clamp-2 mt-1">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin size={14} className="text-neutral-400" />
            <span className="text-xs text-neutral-500">{location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star size={14} className="text-yellow-400 fill-current" />
            <span className="text-xs text-neutral-600">{rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
          <div>
            <p className="text-sm text-neutral-500">por {company}</p>
            <p className="text-lg font-semibold text-primary-600">{price} ETH</p>
          </div>
          <Link href={`/servicios/${id}`}>
            <button className="btn-primary text-sm py-2 px-4">
              Ver Detalles
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
} 