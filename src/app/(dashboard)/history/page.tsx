import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import HistoryFilters from '@/components/history/HistoryFilters'
import ExportButton from '@/components/history/ExportButton'

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; product_id?: string }>
}) {

  const params = await searchParams
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('id, name')
    .order('name', { ascending: true })

  let query = supabase
    .from('stock_movements')
    .select('*, products(name, unit)')
    .order('created_at', { ascending: false })

  if (params.type) {
    query = query.eq('type', params.type)
  }

  if (params.product_id) {
    query = query.eq('product_id', params.product_id)
  }

  const { data: movements } = await query

  const exportData = (movements ?? []).map((m) => ({
  created_at: m.created_at,
  product: m.products?.name ?? '-',
  type: m.type,
  quantity: m.quantity,
  notes: m.notes ?? '',
}))

  const totalIn = movements?.filter(m => m.type === 'in').reduce((sum, m) => sum + m.quantity, 0) ?? 0
  const totalOut = movements?.filter(m => m.type === 'out').reduce((sum, m) => sum + m.quantity, 0) ?? 0
  const totalAdjustment = movements?.filter(m => m.type === 'adjustment').length ?? 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Stock History</h1>
        <p className="text-gray-500 mt-1">Full audit trail of all stock movements</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Total Stock In</div>
            <div className="text-2xl font-bold text-green-600">+{totalIn}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Total Stock Out</div>
            <div className="text-2xl font-bold text-red-600">-{totalOut}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Total Adjustments</div>
            <div className="text-2xl font-bold text-yellow-600">{totalAdjustment}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters + Table */}
      <Card>
        <CardHeader>
          <CardTitle>Movement Records ({movements?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* Filters */}
          <ExportButton data={exportData}/>
          <HistoryFilters products={products ?? []} />

          {/* Table */}
          {movements && movements.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-gray-500">Date</th>
                  <th className="text-left py-3 text-gray-500">Product</th>
                  <th className="text-left py-3 text-gray-500">Type</th>
                  <th className="text-left py-3 text-gray-500">Quantity</th>
                  <th className="text-left py-3 text-gray-500">Unit</th>
                  <th className="text-left py-3 text-gray-500">Notes / Reason</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((movement) => (
                  <tr key={movement.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-3 text-gray-500">
                      {new Date(movement.created_at).toLocaleDateString('en-PH', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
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
                    <td className="py-3 font-medium">
                      <span className={
                        movement.type === 'in'
                          ? 'text-green-600'
                          : movement.type === 'out'
                          ? 'text-red-600'
                          : 'text-yellow-600'
                      }>
                        {movement.type === 'in' ? '+' : movement.type === 'out' ? '-' : '±'}
                        {movement.quantity}
                      </span>
                    </td>
                    <td className="py-3 text-gray-500">{movement.products?.unit}</td>
                    <td className="py-3 text-gray-400">{movement.notes ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-400 text-center py-8">No movements found</p>
          )}

        </CardContent>
      </Card>
    </div>
  )
}