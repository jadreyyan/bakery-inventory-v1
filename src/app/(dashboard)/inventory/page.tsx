import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function InventoryPage() {
  const supabase = await createClient()

  const { data: inventory } = await supabase
    .from('inventory_summary')
    .select('*')
    .order('category', { ascending: true })

  const lowStock = inventory?.filter(i => i.current_stock <= i.reorder_level) ?? []
  const inStock = inventory?.filter(i => i.current_stock > i.reorder_level) ?? []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
        <p className="text-gray-500 mt-1">Current stock levels and low stock alerts</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{inventory?.length ?? 0}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">In Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{inStock.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{lowStock.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {lowStock.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-700">⚠️ Low Stock Alerts ({lowStock.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-red-200">
                  <th className="text-left py-3 text-red-500">Product</th>
                  <th className="text-left py-3 text-red-500">Category</th>
                  <th className="text-left py-3 text-red-500">Current Stock</th>
                  <th className="text-left py-3 text-red-500">Reorder Level</th>
                  <th className="text-left py-3 text-red-500">Unit</th>
                </tr>
              </thead>
              <tbody>
                {lowStock.map((item) => (
                  <tr key={item.id} className="border-b border-red-100 last:border-0">
                    <td className="py-3 font-medium text-red-900">{item.name}</td>
                    <td className="py-3">
                      <Badge variant="secondary">
                        {item.category === 'ingredient' ? 'Ingredient' : 'Finished Good'}
                      </Badge>
                    </td>
                    <td className="py-3 font-bold text-red-600">{item.current_stock}</td>
                    <td className="py-3 text-red-700">{item.reorder_level}</td>
                    <td className="py-3 text-red-700">{item.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* Current Stock Table */}
      <Card>
        <CardHeader>
          <CardTitle>Current Stock Levels</CardTitle>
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
    </div>
  )
}