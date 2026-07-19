'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'

type Product = {
  id: string
  name: string
}

export default function HistoryFilters({ products }: { products: Product[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentType = searchParams.get('type') || ''
  const currentProduct = searchParams.get('product_id') || ''

  const applyFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== 'all') {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/history?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push('/history')
  }

  const selectedProductName = products.find(p => p.id === currentProduct)?.name

  return (
    <div className="flex flex-wrap gap-3 items-center">

      {/* Type Filter */}
      <Select
        value={currentType ?? 'all'}
        onValueChange={(value) => applyFilter('type', value ?? '')}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="All Types">
            {currentType ? currentType.toUpperCase() : 'All Types'}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="in">Stock IN</SelectItem>
          <SelectItem value="out">Stock OUT</SelectItem>
          <SelectItem value="adjustment">Adjustment</SelectItem>
        </SelectContent>
      </Select>

      {/* Product Filter */}
      <Select
        value={currentProduct || 'all'}
        onValueChange={(value) => applyFilter('product_id', value ?? '')}
      >
        <SelectTrigger className="w-52">
          <SelectValue placeholder="All Products">
            {selectedProductName ? selectedProductName : 'All Products'}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Products</SelectItem>
          {products.map((product) => (
            <SelectItem key={product.id} value={product.id}>
              {product.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Clear Filters */}
      {(currentType || currentProduct) && (
        <Button variant="outline" size="sm" onClick={clearFilters}>
          Clear Filters
        </Button>
      )}

    </div>
  )
}