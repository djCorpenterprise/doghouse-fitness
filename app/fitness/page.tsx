import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { FITNESS_KIT, FITNESS_PRODUCTS } from '@/lib/products'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dog House Fitness — Dog Days Collection',
  description: 'Dog Days Collection 001. Built different, made in limited runs. Order from the Dog Days collection by email.',
}

export default function FitnessPage() {
  return (
    <>
      {/* HERO */}
      <div
        className="store-hero-img"
        style={{ backgroundImage: "url('/images/bg_fit_hero.jpg')" }}
      />

      {/* ANNOUNCE BAR */}
      <div className="announce-bar">
        <span className="announce-dot" />
        <span className="announce-text">Dog Days — Drop 001 &nbsp;·&nbsp; Limited Quantity</span>
      </div>

      {/* COMPLETE KIT BANNER */}
      <div className="kit-banner">
        <Link className="kit-banner-inner" href={`/fitness/${FITNESS_KIT.slug}`}>
          <div className="kit-left">
            <div className="kit-label">Complete Kit</div>
            <div className="kit-items">Tee · Zip Hoodie · Joggers · Tank · Beanie</div>
          </div>
          <div className="kit-right">
            <span className="kit-price">${FITNESS_KIT.price}</span>
            <span className="kit-save">Limited Quantity · Shop →</span>
          </div>
        </Link>
      </div>

      {/* COLLECTION */}
      <div className="section-label">
        <span className="section-line" />
        <h2>Dog Days Collection</h2>
        <span className="section-line" />
      </div>

      <div className="pgrid">
        {FITNESS_PRODUCTS.map(p => (
          <ProductCard
            key={p.id}
            id={p.id}
            slug={p.slug}
            name={p.name}
            price={p.price}
            img={p.img}
            orderable={p.orderable}
            href={`/fitness/${p.slug}`}
          />
        ))}
      </div>
    </>
  )
}
