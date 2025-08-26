import { createClient } from '@supabase/supabase-js'

const url = "https://stmdnwiktltamkbnjfpc.supabase.co";
const key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0bWRud2lrdGx0YW1rYm5qZnBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNDM4NTQsImV4cCI6MjA3MTcxOTg1NH0.2VDfu6oFYP1zuMyOtinpuOuDdicr2mcBiOyYfc-U-yE";

// Create a single supabase client for interacting with your database
const supabase = createClient(url, key);
export default (async () => {
    const { data, error } = await supabase
        .from("all")
        .select()
})();




