import ProductCard from './ProductCard.jsx'
import { ProductCardSkeleton } from '../ui/Skeleton.jsx'
import styles from './ProductGrid.module.css'

export default function ProductGrid({ products, loading = false, skeletonCount = 6 }) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
