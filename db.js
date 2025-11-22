import { createClient } from "@supabase/supabase-js"
import "dotenv/config"

// const supabase = createClient()
console.log(process.env.REACT_APP_URL)

const supabase = createClient(
    process.env.REACT_APP_URL,
    process.env.REACT_APP_API_KEY
)

console.log(supabase.from("member").select("*").then(res=>{
    console.log(res.data)
}))