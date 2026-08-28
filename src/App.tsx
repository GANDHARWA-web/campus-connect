import { useEffect } from 'react'
import { supabase } from './lib/supabaseClient'

function App() {

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('notices')
        .select('*')

      console.log(data)
      console.log(error)
    }

    fetchData()
  }, [])

  return <h1>Connected</h1>
}

export default App