'use client'
import { Button } from '@/components/ui/button'
import { exportToCSV } from '@/lib/export'

type Movement = {
  created_at: string
  product: string
  type: string
  quantity: number
  notes: string
}

type Props = {
  data: Movement[]
}

export default function ExportButton({ data }: Props) {
  const handleExport = () => {
    if (!data.length) return

    const formatted = data.map((m) => ({
      Date: new Date(m.created_at).toLocaleString('en-PH'),
      Product: m.product,
      Type: m.type.toUpperCase(),
      Quantity: m.quantity,
      Notes: m.notes ?? '',
    }))

    exportToCSV(formatted, `stock-history-${Date.now()}`)
  }

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      className="border-gray-300"
    >
      📤 Export CSV
    </Button>
  )
}