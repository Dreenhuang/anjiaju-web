const fs = require('fs');
const file = 'c:/Users/Administrator/Documents/anjiaju-web/backend/server.js';
let content = fs.readFileSync(file, 'utf8');

// 1. 添加 Supabase 连接检测函数
if (!content.includes('async function checkSupabase')) {
  content = content.replace(
    'let dynamicSettings = { ...mockData.settings };',
    `let dynamicSettings = { ...mockData.settings };

// ============ Supabase 连接检测 ============
async function checkSupabase() {
  try {
    const { data, error } = await supabase.from('banners').select('count', { count: 'exact', head: true });
    if (error) throw error;
    supabaseAvailable = true;
    console.log('✅ Supabase 连接成功');
  } catch (error) {
    supabaseAvailable = false;
    console.log('⚠️ Supabase 连接失败，使用 Mock 数据模式:', error.message);
  }
}`
  );
}

// 2. 全局替换 dbAvailable -> supabaseAvailable
content = content.replace(/\bdbAvailable\b/g, 'supabaseAvailable');

// 3. 替换启动时的数据库模式显示
content = content.replace(
  `数据库模式: ${dbAvailable ? 'MySQL' : 'Mock数据'}`,
  `数据库模式: ${supabaseAvailable ? 'Supabase' : 'Mock数据'}`
);

// 4. 在启动时调用 checkSupabase
if (!content.includes('checkSupabase()')) {
  content = content.replace(
    'app.listen(PORT, () => {',
    `// 启动时检测 Supabase 连接
checkSupabase();

app.listen(PORT, () => {'
  );
}

fs.writeFileSync(file, content);
console.log('✅ 基础替换完成：dbAvailable -> supabaseAvailable');
console.log('⚠️  注意：所有 pool.execute 调用需要手动替换为 Supabase 查询');
