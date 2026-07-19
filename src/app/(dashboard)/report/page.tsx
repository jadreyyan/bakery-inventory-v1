import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function ReportsPage() {
  const supabase = await createClient()

  const { data: inventory } = await supabase
    .from('inventory_summary')
    .select('*')
    .order('current_stock', { ascending: true })

  const { data: movements } = await supabase
    .from('stock_movements')
    .select('*, products(name, unit)')
    .order('created_at', { ascending: false })

  const totalStockIn = movements
    ?.filter(m => m.type === 'in')
    .reduce((sum, m) => sum + m.quantity, 0) ?? 0

  const totalStockOut = movements
    ?.filter(m => m.type === 'out')
    .reduce((sum, m) => sum + m.quantity, 0) ?? 0

  const totalAdjustments = movements
    ?.filter(m => m.type === 'adjustment')
    .reduce((sum, m) => sum + m.quantity, 0) ?? 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-500 mt-1">Stock summary and movement history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Stock In</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{totalStockIn}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Stock Out</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{totalStockOut}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Adjustments</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">{totalAdjustments}</p>
          </CardContent>
        </Card>
      </div>

      {/* Stock Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 text-gray-500">Product</th>
                <th className="text-left py-3 text-gray-500">Category</th>
                <th className="text-left py-3 text-gray-500">Current Stock</th>
                <th className="text-left py-3 text-gray-500">Reorder Level</th>
                <th className="text-left py-3 text-gray-500">Unit</th>
                <th className="text-left py-3 text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {inventory?.map((item) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3 font-medium">{item.name}</td>
                  <td className="py-3">
                    <Badge variant={item.category === 'ingredient' ? 'secondary' : 'default'}>
                      {item.category === 'ingredient' ? 'Ingredient' : 'Finished Good'}
                    </Badge>
                  </td>
                  <td className="py-3 font-bold">{item.current_stock}</td>
                  <td className="py-3 text-gray-600">{item.reorder_level}</td>
                  <td className="py-3 text-gray-600">{item.unit}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.current_stock <= item.reorder_level
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {item.current_stock <= item.reorder_level ? 'Low Stock' : 'OK'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Movement History */}
      <Card>
        <CardHeader>
          <CardTitle>Full Movement History ({movements?.length ?? 0})</CardTitle>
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
            <p className="text-gray-400 text-center py-8">No movements recorded yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}