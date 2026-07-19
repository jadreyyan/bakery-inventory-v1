import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('id, name, unit, reorder_level')

  const { data: movements } = await supabase
    .from('stock_movements')
    .select('product_id, type, quantity, created_at, product:products(name)')
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: allMovements } = await supabase
    .from('stock_movements')
    .select('product_id, type, quantity')

  // Compute stock per product
  const stockMap: Record<string, number> = {}
  allMovements?.forEach((m) => {
    if (!stockMap[m.product_id]) stockMap[m.product_id] = 0
    if (m.type === 'in') stockMap[m.product_id] += m.quantity
    else if (m.type === 'out') stockMap[m.product_id] -= m.quantity
    else if (m.type === 'adjustment') stockMap[m.product_id] += m.quantity
  })

  const stockList = (products ?? []).map((p) => ({
    ...p,
    current_stock: stockMap[p.id] ?? 0,
  }))

  const totalProducts = stockList.length
  const outOfStock = stockList.filter((p) => p.current_stock <= 0).length
  const lowStock = stockList.filter(
    (p) => p.reorder_level && p.current_stock > 0 && p.current_stock <= p.reorder_level
  ).length
  const healthyStock = stockList.filter(
    (p) => !p.reorder_level || p.current_stock > p.reorder_level
  ).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's your inventory overview.</p>
      </div>

      {/* Alert Banner */}
      {(outOfStock > 0 || lowStock > 0) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700 font-medium">
            ⚠️ Attention needed:
            {outOfStock > 0 && ` ${outOfStock} product(s) out of stock.`}
            {lowStock > 0 && ` ${lowStock} product(s) running low.`}
          </p>
          <Link href="/stocks" className="text-sm text-red-600 underline mt-1 inline-block">
            View Stock Levels →
          </Link>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Total Products</div>
            <div className="text-2xl font-bold text-gray-900">{totalProducts}</div>
            <Link href="/products" className="text-xs text-blue-500 mt-1 inline-block">
              View all →
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">In Stock</div>
            <div className="text-2xl font-bold text-green-600">{healthyStock}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Low Stock</div>
            <div className="text-2xl font-bold text-yellow-600">{lowStock}</div>
            <Link href="/stocks" className="text-xs text-blue-500 mt-1 inline-block">
              View →
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-gray-500">Out of Stock</div>
            <div className="text-2xl font-bold text-red-600">{outOfStock}</div>
            <Link href="/stocks" className="text-xs text-blue-500 mt-1 inline-block">
              View →
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Movements */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Movements</CardTitle>
          <Link href="/history" className="text-sm text-blue-500 hover:underline">
            View all →
          </Link>
        </CardHeader>
        <CardContent>
          {movements && movements.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-gray-500">Date</th>
                  <th className="text-left py-3 text-gray-500">Product</th>
                  <th className="text-left py-3 text-gray-500">Type</th>
                  <th className="text-left py-3 text-gray-500">Quantity</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((m, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-3 text-gray-400">
                      {new Date(m.created_at).toLocaleDateString('en-PH', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 font-medium">{(m.product as any)?.name ?? '-'}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        m.type === 'in'
                          ? 'bg-green-100 text-green-700'
                          : m.type === 'out'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {m.type.toUpperCase()}
                      </span>
                    </td>
                    <td className={`py-3 font-bold ${
                      m.type === 'in'
                        ? 'text-green-600'
                        : m.type === 'out'
                        ? 'text-red-600'
                        : 'text-yellow-600'
                    }`}>
                      {m.type === 'in' ? '+' : m.type === 'out' ? '-' : '±'}
                      {m.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-400 text-center py-8">No movements yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}