'use client'

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GOLF_PRODUCTS } from '@/lib/products'

export default function GolfProductPage({ params }: { params: { product: string } }) {
  const product = GOLF_PRODUCTS.find(p => p.slug === params.product)
  if (!product) notFound()

  return (
    <div className="pdp">
      <div className="pdp-breadcrumb">
        <Link href="/golf">Golf</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="pdp-grid">
        <div className="pdp-img-wrap">
          <Image
            src={product.imgLg}
            alt={product.name}
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            style={{ objectFit: 'cover', objectPosition: 'top' }}
            priority
          />
          {product.droppingFirst && (
            <span className="pdp-badge-first">Dropping First</span>
          )}
          <span className="pdp-badge-soon">Coming Soon</span>
        </div>

        <div className="pdp-info">
          <div className="pdp-collection">{product.collection}</div>
          <h1 className="pdp-name">{product.name}</h1>
          <div className="pdp-price gold">${product.price}</div>

          <p className="pdp-desc">{product.description}</p>

          <div className="pdp-note">Coming Soon. Golf orders open at a later drop.</div>

          <div className="pdp-details">
            <div className="pdp-details-title">Details</div>
            <ul className="pdp-details-list">
              {product.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
