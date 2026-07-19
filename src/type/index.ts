export type Product = {
  id: string
  name: string
  category: 'ingredient' | 'finishing_good'
  unit: string
  reorder_level: number
  create_at: string
}

export type StockMovement = {
  id: string
  product_id: string
  type: 'in' | 'out' | 'adjustment'
  quantity: number
  notes?: string
  create_at: string
}

export type InventorySummary = Product & {
  current_stock: number
}