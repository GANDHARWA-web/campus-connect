import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://obqwvduzmnpdibqkwxgs.supabase.co"
const supabaseKey = "sb_publishable_T836zmlrN-7AP2bDkA2-4g_3-aAJKaU"

export const supabase = createClient(supabaseUrl, supabaseKey)