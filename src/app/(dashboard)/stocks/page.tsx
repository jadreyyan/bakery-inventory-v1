import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function StocksPage() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('id, name, unit, reorder_level')
    .order('name', { ascending: true })

  // Get all movements per product
  const { data: movements } = await supabase
    .from('stock_movements')
    .select('product_id, type, quantity')

  // Compute current stock per product
  const stockMap: Record<string, number> = {}

  movements?.forEach((m) => {
    if (!stockMap[m.product_id]) stockMap[m.product_id] = 0
    if (m.type === 'in') stockMap[m.product_id] += m.quantity
    else if (m.type === 'out') stockMap[m.product_id] -= m.quantity
    else if (m.type === 'adjustment') stockMap[m.product_id] += m.quantity
  })

  const stockList = (products ?? []).map((p) => ({
    ...p,
    current_stock: stockMap[p.id] ?? 0,
  }))

  const lowStock = stockList.filter(
    (p) => p.reorder_level && p.current_stock <= p.reorder_level
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Current Stock</h1>
        <p className="text-gray-500 mt-1">Real-time inventory levels per product</p>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStock.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700 font-medium">
            ⚠️ {lowStock.length} product{lowStock.length > 1 ? 's are' : ' is'} low on stock!
          </p>
          <ul className="mt-1 text-sm text-red-600 list-disc list-inside">
            {lowStock.map((p) => (
              <li key={p.id}>
                {p.name} — only {p.current_stock} {p.unit} left
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Total Products</div>
            <div className="text-2xl font-bold text-gray-900">{stockList.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Low Stock Items</div>
            <div className="text-2xl font-bold text-red-600">{lowStock.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Healthy Stock Items</div>
            <div className="text-2xl font-bold text-green-600">
              {stockList.length - lowStock.length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stock Table */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels ({stockList.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {stockList.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-gray-500">Product</th>
                  <th className="text-left py-3 text-gray-500">Current Stock</th>
                  <th className="text-left py-3 text-gray-500">Unit</th>
                  <th className="text-left py-3 text-gray-500">Reorder Level</th>
                  <th className="text-left py-3 text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {stockList.map((product) => {
                  const isLow =
                    product.reorder_level &&
                    product.current_stock <= product.reorder_level
                  const isOut = product.current_stock <= 0

                  return (
                    <tr
                      key={product.id}
                      className="border-b last:border-0 hover:bg-gray-50"
                    >
                      <td className="py-3 font-medium">{product.name}</td>
                      <td className={`py-3 font-bold ${
                        isOut
                          ? 'text-red-600'
                          : isLow
                          ? 'text-yellow-600'
                          : 'text-green-600'
                      }`}>
                        {product.current_stock}
                      </td>
                      <td className="py-3 text-gray-500">{product.unit}</td>
                      <td className="py-3 text-gray-400">
                        {product.reorder_level ?? '—'}
                      </td>
                      <td className="py-3">
                        {isOut ? (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                            Out of Stock
                          </span>
                        ) : isLow ? (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                            Low Stock
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            In Stock
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-400 text-center py-8">No products found</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}