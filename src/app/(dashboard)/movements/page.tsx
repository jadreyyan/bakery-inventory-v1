import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import StockInModal from '@/components/movements/StockInModal'
import StockOutModal from '@/components/movements/StockOutModal'
import StockAdjustmentModal from '@/components/movements/StockAdjustmentModal'

export default async function MovementsPage() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('id, name, unit')
    .order('name', { ascending: true })

  const { data: movements } = await supabase
    .from('stock_movements')
    .select('*, products(name, unit)')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Stock Movements</h1>
          <p className="text-gray-500 mt-1">Track all stock in, out, and adjustments</p>
        </div>
        <div className="flex gap-2">
          <StockInModal products={products ?? []} />
          <StockOutModal products={products ?? []} />
          <StockAdjustmentModal products={products ?? []} />
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Movements ({movements?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {movements && movements.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-gray-500">Product</th>
                  <th className="text-left py-3 text-gray-500">Type</th>
                  <th className="text-left py-3 text-gray-500">Quantity</th>
                  <th className="text-left py-3 text-gray-500">Unit</th>
                  <th className="text-left py-3 text-gray-500">Notes</th>
                  <th className="text-left py-3 text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((movement) => (
                  <tr key={movement.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-3 font-medium">{movement.products?.name}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        movement.type === 'in'
                          ? 'bg-green-100 text-green-700'
                          : movement.type === 'out'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {movement.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3">{movement.quantity}</td>
                    <td className="py-3 text-gray-600">{movement.products?.unit}</td>
                    <td className="py-3 text-gray-400">{movement.notes ?? '—'}</td>
                    <td className="py-3 text-gray-500">
                      {new Date(movement.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-400 text-center py-8">No stock movements yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}