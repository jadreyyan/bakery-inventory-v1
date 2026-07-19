'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export default function ProductFilters({
  search,
  category,
  pageSize,
  hasFilters,
}: {
  search: string
  category: string
  pageSize: number
  hasFilters: boolean
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function updateParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set(key, value)
    params.set('page', '1') // reset to page 1 on filter change
    router.push(`?${params.toString()}`)
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const searchValue = formData.get('search') as string
    updateParams('search', searchValue)
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

      {/* Search + Button */}
      <form onSubmit={handleSearch} className="flex gap-2 flex-1">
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
      </form>

      {/* Dropdowns — auto-trigger on change */}
      <div className="flex gap-2 flex-wrap">
        <select
          value={category}
          onChange={(e) => updateParams('category', e.target.value)}
          className="flex-1 min-w-[140px] px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm cursor-pointer"
        >
          <option value="">All Categories</option>
          <option value="ingredient">Ingredient</option>
          <option value="finished_good">Finished Good</option>
        </select>

        <select
          value={String(pageSize)}
          onChange={(e) => updateParams('pageSize', e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 shadow-sm cursor-pointer"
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

    </div>
  )
}