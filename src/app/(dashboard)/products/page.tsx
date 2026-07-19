import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AddProductModal from '@/components/products/AddProductModal'
import EditProductModal from '@/components/products/EditProductModal'
import DeleteProductButton from '@/components/products/DeleteProductModal'
import { getProducts } from '@/lib/database/products'
import ProductFilters from '@/components/products/ProductFilters'

type SearchParams = {
  search?: string
  category?: string
  page?: string
  pageSize?: string  // ← add this
  sortBy?: string
  sortOrder?: string
}

function SortHeader({
  label,
  field,
  currentSort,
  currentOrder,
  search,
  category,
  pageSize,
}: {
  label: string
  field: string
  currentSort: string
  currentOrder: string
  search: string
  category: string
  pageSize: number  // ← add this
}) {
  const isActive = currentSort === field
  const nextOrder = isActive && currentOrder === 'asc' ? 'desc' : 'asc'
  const arrow = isActive ? (currentOrder === 'asc' ? ' ↑' : ' ↓') : ''

  return (
    <th className="text-left py-3">
      <a
        href={`?search=${search}&category=${category}&pageSize=${pageSize}&sortBy=${field}&sortOrder=${nextOrder}&page=1`}
        className={`text-sm hover:text-gray-900 ${
          isActive ? 'text-gray-900 font-semibold' : 'text-gray-500'
        }`}
      >
        {label}{arrow}
      </a>
    </th>
  )
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const {
    search = '',
    category = '',
    page: pageParam = '1',
    pageSize: pageSizeParam = '10', // ← read from URL
    sortBy = 'name',
    sortOrder = 'asc',
  } = await searchParams

  const page = Number(pageParam)
  const pageSize = Number(pageSizeParam) // ← dynamic now!
  const validOrder = sortOrder === 'desc' ? 'desc' : 'asc'

  const { data: products, count } = await getProducts({
    search,
    category,
    page,
    pageSize,
    sortBy,
    sortOrder: validOrder,
  })

  const totalPages = Math.ceil((count ?? 0) / pageSize)
  const hasFilters = search || category

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 mt-1">
            Manage your ingredients and finished goods
          </p>
        </div>
        <AddProductModal />
      </div>

      {/* Filters */}
      {/* <form method="GET" className="flex flex-col gap-3 sm:flex-row sm:items-center"> */}

        {/* Search + Button */}
        {/* <div className="flex gap-2 flex-1">
          <input
            name="search"
            defaultValue={search}
            placeholder="Search products..."
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-colors whitespace-nowrap"
          >
            🔍 Search
          </button>
        </div> */}

        {/* Dropdowns */}
        {/* <div className="flex gap-2 flex-wrap">
          <select
            name="category"
            defaultValue={category}
            className="flex-1 min-w-[140px] px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm"
          >
            <option value="">All Categories</option>
            <option value="ingredient">Ingredient</option>
            <option value="finished_good">Finished Good</option>
          </select>

          <select
            name="pageSize"
            defaultValue={String(pageSize)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm"
          >
            <option value="5">5 rows</option>
            <option value="10">10 rows</option>
            <option value="25">25 rows</option>
            <option value="50">50 rows</option>
            <option value="100">100 rows</option>
          </select>

          {hasFilters && (
            <a
              href="/products"
              className="px-4 py-2 text-sm text-red-400 border border-red-200 rounded-lg hover:bg-red-50 shadow-sm whitespace-nowrap transition-colors"
            >
              ✕ Clear
            </a>
          )}
        </div>

      </form> */}
      <ProductFilters
        search={search}
        category={category}
        pageSize={pageSize}
        hasFilters={hasFilters}
      />

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Products ({count ?? 0})</CardTitle>
            <p className="text-sm text-gray-400">
              Showing {products?.length ?? 0} of {count ?? 0}
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <SortHeader
                  label="Name"
                  field="name"
                  currentSort={sortBy}
                  currentOrder={validOrder}
                  search={search}
                  category={category}
                  pageSize={pageSize}
                />
                <SortHeader
                  label="Category"
                  field="category"
                  currentSort={sortBy}
                  currentOrder={validOrder}
                  search={search}
                  category={category}
                  pageSize={pageSize}
                />
                <SortHeader
                  label="Unit"
                  field="unit"
                  currentSort={sortBy}
                  currentOrder={validOrder}
                  search={search}
                  category={category}
                  pageSize={pageSize}
                />
                <SortHeader
                  label="Reorder Level"
                  field="reorder_level"
                  currentSort={sortBy}
                  currentOrder={validOrder}
                  search={search}
                  category={category}
                  pageSize={pageSize}
                />
                <th className="text-left py-3 text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400">
                    No products found
                  </td>
                </tr>
              ) : (
                products?.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b last:border-0 hover:bg-gray-50"
                  >
                    <td className="py-3 font-medium">{product.name}</td>
                    <td className="py-3">
                      <Badge
                        variant={
                          product.category === 'ingredient' ? 'secondary' : 'default'
                        }
                      >
                        {product.category === 'ingredient'
                          ? 'Ingredient'
                          : 'Finished Good'}
                      </Badge>
                    </td>
                    <td className="py-3 text-gray-600">{product.unit}</td>
                    <td className="py-3 text-gray-600">{product.reorder_level}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <EditProductModal product={product} />
                        <DeleteProductButton product={product} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <p className="text-sm text-gray-400">
                Page {page} of {totalPages} · {pageSize} per page
              </p>
              <div className="flex gap-2">
                {page > 1 && (
                  <a
                    href={`?search=${search}&category=${category}&pageSize=${pageSize}&sortBy=${sortBy}&sortOrder=${sortOrder}&page=${page - 1}`}
                    className="px-3 py-1 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm"
                  >
                    ← Prev
                  </a>
                )}
                {page < totalPages && (
                  <a
                    href={`?search=${search}&category=${category}&pageSize=${pageSize}&sortBy=${sortBy}&sortOrder=${sortOrder}&page=${page + 1}`}
                    className="px-3 py-1 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm"
                  >
                    Next →
                  </a>
                )}
              </div>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  )
}