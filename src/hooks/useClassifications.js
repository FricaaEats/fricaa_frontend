import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useClassifications() {
  const [classifications, setClassifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase
        .from('classification')
        .select('*')
        .order('name')
      setClassifications(data || [])
      setLoading(false)
    }
    fetch()
  }, [])

  return { classifications, loading }
}