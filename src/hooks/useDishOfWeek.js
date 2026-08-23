import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useDishOfWeek() {
  const [dish, setDish] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchDotw() {
      const { data, error } = await supabase
        .from('food')
        .select(`
          *,
          classification ( id, name ),
          region_of_origin ( id, name )
        `)
        .eq('is_dish_of_week', true)
        .eq('available', true)
        .limit(1)
        .single()

        console.log("Fetched dish of the week:", data, error)

      if (error) {
        setError(error)
      } else {
        setDish(data)
      }
      setLoading(false)
    }

    fetchDotw()
  }, [])

  return { dish, loading, error }
}