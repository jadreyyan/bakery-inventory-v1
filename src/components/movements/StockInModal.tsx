'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useRouter } from 'next/navigation'

type Product = {
  id: string
  name: string
  unit: string
}

export default function StockInModal({ products }: { products: Product[] }) {
  const router = useRouter()
  const supabase = createClient()

  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<{
    product_id: string
    quantity: number
    notes: string
  }>({
    product_id: '',
    quantity: 0,
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase
      .from('stock_movements')
      .insert([{ ...form, type: 'in' }])

    if (error) {
      alert('Error adding stock: ' + error.message)
    } else {
      setOpen(false)
      setForm({ product_id: '', quantity: 0, notes: '' })
      router.refresh()
    }

    setLoading(false)
  }

  const selectedProduct = products.find(p => p.id === form.product_id)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
          <Button className="bg-green-600 hover:bg-green-700">+ Stock In</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Stock In</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">

          {/* Product */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Product</label>
            <Select
              value={form.product_id}
              onValueChange={(value) => setForm({ ...form, product_id: value ?? '' })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select product">
                  {
                    form.product_id
                    ? (products ?? []).find(p => p.id === form.product_id)?.name
                    : 'Select product'
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Quantity */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Quantity {selectedProduct ? `(${selectedProduct.unit})` : ''}
            </label>
            <Input
              type="number"
              placeholder="e.g. 50"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
              min={1}
              required
            />
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Notes (optional)</label>
            <Input
              placeholder="e.g. Delivery from supplier"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Saving...' : 'Confirm Stock In'}
            </Button>
          </div>

        </form>
      </DialogContent>
    </Dialog>
  )
}