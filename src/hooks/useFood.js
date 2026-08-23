import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useFood(filters = {}) {
  const [dishes, setDishes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchDishes() {
      setLoading(true)
      let query = supabase
        .from('food')
        .select(`
          *,
          classification ( id, name ),
          region_of_origin ( id, name )
        `)
        .eq('available', true)
        .order('created_at', { ascending: false })

      if (filters.classificationId) {
        query = query.eq('classification_id', filters.classificationId)
      }
      if (filters.regionId) {
        query = query.eq('region_id', filters.regionId)
      }
      if (filters.search) {
        query = query.ilike('name', `%${filters.search}%`)
      }

      const { data, error } = await query

      if (error) {
        setError(error)
      } else {
        setDishes(data || [])
      }
      setLoading(false)
    }

    fetchDishes()
  }, [filters.classificationId, filters.regionId, filters.search])

  return { dishes, loading, error }
}