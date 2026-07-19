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
  category: string
  unit: string
  reorder_level: number
}

export default function EditProductModal({ product }: { product: Product }) {
  const router = useRouter()
  const supabase = createClient()

  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<{
    name: string
    category: string
    unit: string
    reorder_level: number
  }>({
    name: product.name,
    category: product.category,
    unit: product.unit,
    reorder_level: product.reorder_level,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase
      .from('products')
      .update(form)
      .eq('id', product.id)

    if (error) {
      alert('Error updating product: ' + error.message)
    } else {
      setOpen(false)
      router.refresh()
    }

    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
          <Button variant="outline" size="sm">Edit</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">

          {/* Name */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Product Name</label>
            <Input
              placeholder="e.g. All-Purpose Flour"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <Select
              value={form.category}
              onValueChange={(value) => setForm({ ...form, category: value ?? '' })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ingredient">Ingredient</SelectItem>
                <SelectItem value="finished_good">Finished Good</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Unit */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Unit</label>
            <Select
              value={form.unit}
              onValueChange={(value) => setForm({ ...form, unit: value ?? '' })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kg">kg</SelectItem>
                <SelectItem value="pcs">pcs</SelectItem>
                <SelectItem value="liter">liter</SelectItem>
                <SelectItem value="pack">pack</SelectItem>
                <SelectItem value="tray">tray</SelectItem>
                <SelectItem value="box">box</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reorder Level */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Reorder Level</label>
            <Input
              type="number"
              placeholder="e.g. 10"
              value={form.reorder_level}
              onChange={(e) => setForm({ ...form, reorder_level: Number(e.target.value) })}
              min={0}
              required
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
            <Button type="submit" disabled={loading}>
              {loading ? 'Updating...' : 'Update Product'}
            </Button>
          </div>

        </form>
      </DialogContent>
    </Dialog>
  )
}