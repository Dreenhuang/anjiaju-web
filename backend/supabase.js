const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://iwjbfffykzkyzcmoniqy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM'

const supabase = createClient(supabaseUrl, supabaseKey)

module.exports = supabase
