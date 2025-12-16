
import { createClient } from "@supabase/supabase-js"

// const supabaseUrl = "https://grruludfygcelotbgxbd.supabase.co"
// const supabaseKey = "sb_publishable_DyOZz17Adv80Ia5Lf_5NTA_1DdR4X1T"

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

