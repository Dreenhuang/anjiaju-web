const axios = require('axios');

const url = 'https://iwjbfffykzkyzcmoniqy.supabase.co';
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 'YOUR_SUPABASE_SERVICE_ROLE_KEY_HERE';

async function testConnection() {
  console.log('Testing Supabase connection with Service Role Key...');
  
  try {
    // 测试 1: 尝试创建表
    console.log('\n1. Trying to create table via RPC...');
    const response = await axios.post(
      url + '/rest/v1/rpc/exec_sql',
      { 
        sql: 'CREATE TABLE IF NOT EXISTS test_table (id SERIAL PRIMARY KEY, name VARCHAR(100))'
      },
      {
        headers: {
          'apikey': key,
          'Authorization': 'Bearer ' + key,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('Success:', response.data);
  } catch (error) {
    console.log('Error:', error.response?.status, error.response?.data?.message || error.message);
    
    if (error.response?.status === 404) {
      console.log('\n2. RPC function not found. Trying alternative method...');
      
      // 测试 2: 尝试直接查询现有表
      try {
        const queryResponse = await axios.get(
          url + '/rest/v1/banners?select=id&limit=1',
          {
            headers: {
              'apikey': key,
              'Authorization': 'Bearer ' + key
            }
          }
        );
        console.log('Query Success - banners table exists:', queryResponse.data);
      } catch (queryError) {
        console.log('Query Error:', queryError.response?.status, queryError.response?.data?.message || queryError.message);
        
        if (queryError.response?.status === 404) {
          console.log('\n=== CONCLUSION ===');
          console.log('Tables do not exist yet.');
          console.log('Please create tables manually in Supabase Dashboard SQL Editor.');
          console.log('SQL file location: backend/scripts/supabase-schema.sql');
        }
      }
    }
  }
}

testConnection();
