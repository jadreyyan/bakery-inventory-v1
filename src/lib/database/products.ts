import { createClient } from '@/lib/supabase/server'

export interface GetProductsOptions {
  page?: number
  pageSize?: number
  search?: string
  category?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export async function getProducts({
  page = 1,
  pageSize = 10,
  search = '',
  category = '',
  sortBy = 'name',
  sortOrder = 'asc',
}: GetProductsOptions = {}) {
  const supabase = await createClient()

  let query = supabase
    .from('products')
    .select('id, name, category, unit, reorder_level', { count: 'exact' })

  if (search) {
    query = query.ilike('name', `%${search}%`) // ← fix: add % wildcards
  }

  if (category) {
    query = query.eq('category', category)
  }

  const from = (page - 1) * pageSize
  const to = from + pageSize - 1

  return query
    .order(sortBy, { ascending: sortOrder === 'asc' })
    .range(from, to)
}

export async function getProduct(id: string) {
  const supabase = await createClient()

  return supabase
    .from('products')
    .select('id, name, category, unit, reorder_level')
    .eq('id', id)
    .single()
}