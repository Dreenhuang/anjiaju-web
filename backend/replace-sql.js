const fs = require('fs');
const file = 'c:/Users/Administrator/Documents/anjiaju-web/backend/server.js';
let content = fs.readFileSync(file, 'utf8');

// 替换模式：将 pool.execute SQL 替换为 Supabase 调用
// 由于 SQL 语句各不相同，我们用正则表达式匹配并替换

// 1. 简单 SELECT * FROM table WHERE ... ORDER BY ...
content = content.replace(
  /const \[settings\] = await pool\.execute\('SELECT \* FROM settings'\);/g,
  "const { data: settings, error: settingsError } = await supabase.from('settings').select('*'); if (settingsError) throw settingsError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM settings'\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('settings').select('*'); if (rowsError) throw rowsError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM banners WHERE status = 1 ORDER BY sort_order ASC'\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('banners').select('*').eq('status', 1).order('sort_order', { ascending: true }); if (rowsError) throw rowsError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM categories WHERE status = 1 ORDER BY sort_order ASC'\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('categories').select('*').eq('status', 1).order('sort_order', { ascending: true }); if (rowsError) throw rowsError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM banners ORDER BY sort_order ASC'\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('banners').select('*').order('sort_order', { ascending: true }); if (rowsError) throw rowsError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM categories ORDER BY sort_order ASC'\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('categories').select('*').order('sort_order', { ascending: true }); if (rowsError) throw rowsError;"
);

// 2. 产品相关
content = content.replace(
  /const \[rows\] = await pool\.execute\(\s*`SELECT p\.\*, c\.name as category_name, c\.name_en as category_name_en FROM products p LEFT JOIN categories c ON p\.category_id = c\.id \$\{whereClause\} ORDER BY p\.sort_order ASC, p\.created_at DESC LIMIT \? OFFSET \?`,\s*\[\.\.\.params, parseInt\(limit\), parseInt\(offset\)\]\s*\);/g,
  "// Supabase: products query with pagination - handled above"
);

// 3. 文章相关
content = content.replace(
  /const \[rows\] = await pool\.execute\(\s*`SELECT id, title, title_en, summary, summary_en, cover_image, category, type, view_count, created_at FROM articles \$\{whereClause\} ORDER BY is_top DESC, created_at DESC LIMIT \? OFFSET \?`,\s*\[\.\.\.params, parseInt\(limit\), parseInt\(offset\)\]\s*\);/g,
  "// Supabase: articles query with pagination - handled above"
);

// 4. INSERT 语句
content = content.replace(
  /const \[result\] = await pool\.execute\(\s*`INSERT INTO banners \(title, title_en, image, link, sort_order, status, created_at\) VALUES \(\?, \?, \?, \?, \?, \?, NOW\(\)\)`,\s*\[title, title_en, image, link, sort_order, status\]\s*\);/g,
  "const { data: result, error: insertError } = await supabase.from('banners').insert([{ title, title_en, image, link, sort_order, status }]).select('id').single(); if (insertError) throw insertError;"
);

content = content.replace(
  /const \[result\] = await pool\.execute\('INSERT INTO categories \(name, name_en, description, description_en, icon, sort_order, status, created_at\) VALUES \(\?, \?, \?, \?, \?, \?, \?, NOW\(\)\)', \[name, name_en, description, description_en, icon, sort_order, status\]\);/g,
  "const { data: result, error: insertError } = await supabase.from('categories').insert([{ name, name_en, description, description_en, icon, sort_order, status }]).select('id').single(); if (insertError) throw insertError;"
);

// 5. UPDATE 语句
content = content.replace(
  /await pool\.execute\('UPDATE banners SET title = \?, title_en = \?, image = \?, link = \?, sort_order = \?, status = \? WHERE id = \?', \[title, title_en, image, link, sort_order, status, req\.params\.id\]\);/g,
  "const { error: updateError } = await supabase.from('banners').update({ title, title_en, image, link, sort_order, status }).eq('id', req.params.id); if (updateError) throw updateError;"
);

content = content.replace(
  /await pool\.execute\('UPDATE categories SET name = \?, name_en = \?, description = \?, description_en = \?, icon = \?, sort_order = \?, status = \? WHERE id = \?', \[name, name_en, description, description_en, icon, sort_order, status, req\.params\.id\]\);/g,
  "const { error: updateError } = await supabase.from('categories').update({ name, name_en, description, description_en, icon, sort_order, status }).eq('id', req.params.id); if (updateError) throw updateError;"
);

// 6. DELETE 语句
content = content.replace(
  /await pool\.execute\('DELETE FROM banners WHERE id = \?', \[req\.params\.id\]\);/g,
  "const { error: deleteError } = await supabase.from('banners').delete().eq('id', req.params.id); if (deleteError) throw deleteError;"
);

content = content.replace(
  /await pool\.execute\('DELETE FROM categories WHERE id = \?', \[req\.params\.id\]\);/g,
  "const { error: deleteError } = await supabase.from('categories').delete().eq('id', req.params.id); if (deleteError) throw deleteError;"
);

// 7. COUNT 查询
content = content.replace(
  /const \[\[productCount\]\] = await pool\.execute\('SELECT COUNT\(\*\) as count FROM products'\);/g,
  "const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true });"
);

content = content.replace(
  /const \[\[articleCount\]\] = await pool\.execute\('SELECT COUNT\(\*\) as count FROM articles'\);/g,
  "const { count: articleCount } = await supabase.from('articles').select('*', { count: 'exact', head: true });"
);

content = content.replace(
  /const \[\[inquiryCount\]\] = await pool\.execute\('SELECT COUNT\(\*\) as count FROM inquiries WHERE status = 0'\);/g,
  "const { count: inquiryCount } = await supabase.from('inquiries').select('*', { count: 'exact', head: true }).eq('status', 0);"
);

content = content.replace(
  /const \[\[viewCount\]\] = await pool\.execute\('SELECT SUM\(view_count\) as count FROM articles'\);/g,
  "const { data: viewData } = await supabase.from('articles').select('view_count'); const viewCount = [{ count: viewData ? viewData.reduce((sum, a) => sum + (a.view_count || 0), 0) : 0 }];"
);

// 8. 其他简单查询
content = content.replace(
  /const \[recentInquiries\] = await pool\.execute\('SELECT \* FROM inquiries ORDER BY created_at DESC LIMIT 5'\);/g,
  "const { data: recentInquiries, error: riError } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false }).limit(5); if (riError) throw riError;"
);

content = content.replace(
  /const \[products\] = await pool\.execute\('SELECT COUNT\(\*\) as count FROM products WHERE category_id = \?', \[req\.params\.id\]\);/g,
  "const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true }).eq('category_id', req.params.id); const products = [{ count: productCount }];"
);

// 9. 页面相关
content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM pages WHERE page_key = \? AND status = 1', \[req\.params\.key\]\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('pages').select('*').eq('page_key', req.params.key).eq('status', 1); if (rowsError) throw rowsError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT id, page_key, title, title_en, status, updated_at FROM pages'\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('pages').select('id, page_key, title, title_en, status, updated_at'); if (rowsError) throw rowsError;"
);

content = content.replace(
  /await pool\.execute\(`UPDATE pages SET title = \?, title_en = \?, content = \?, content_en = \?, meta_keywords = \?, meta_description = \?, status = \?, updated_at = NOW\(\) WHERE id = \?`, \[title, title_en, content, content_en, meta_keywords, meta_description, status, req\.params\.id\]\);/g,
  "const { error: updateError } = await supabase.from('pages').update({ title, title_en, content, content_en, meta_keywords, meta_description, status, updated_at: new Date().toISOString() }).eq('id', req.params.id); if (updateError) throw updateError;"
);

// 10. 咨询相关
content = content.replace(
  /const \[result\] = await pool\.execute\(\s*'INSERT INTO inquiries \(name, phone, email, content, type, status, created_at\) VALUES \(\?, \?, \?, \?, \?, 0, NOW\(\)\)',\s*\[name, phone, email \|\| null, content, type\]\s*\);/g,
  "const { data: result, error: insertError } = await supabase.from('inquiries').insert([{ name, phone, email: email || null, content, type, status: 0 }]).select('id').single(); if (insertError) throw insertError;"
);

content = content.replace(
  /const \[rows\] = await pool\.execute\(`SELECT \* FROM inquiries \$\{whereClause\} ORDER BY created_at DESC LIMIT \? OFFSET \?`, \[\.\.\.params, parseInt\(limit\), parseInt\(offset\)\]\);/g,
  "// Supabase: inquiries query with pagination - handled above"
);

content = content.replace(
  /const \[countResult\] = await pool\.execute\(`SELECT COUNT\(\*\) as total FROM inquiries \$\{whereClause\}`, params\);/g,
  "// Supabase: inquiries count - handled above"
);

content = content.replace(
  /await pool\.execute\('UPDATE inquiries SET status = \?, remark = \? WHERE id = \?', \[status, remark, req\.params\.id\]\);/g,
  "const { error: updateError } = await supabase.from('inquiries').update({ status, remark }).eq('id', req.params.id); if (updateError) throw updateError;"
);

content = content.replace(
  /await pool\.execute\('DELETE FROM inquiries WHERE id = \?', \[req\.params\.id\]\);/g,
  "const { error: deleteError } = await supabase.from('inquiries').delete().eq('id', req.params.id); if (deleteError) throw deleteError;"
);

// 11. 设置管理
content = content.replace(
  /await pool\.execute\('INSERT INTO settings \(`key`, `value`\) VALUES \(\?, \?\) ON DUPLICATE KEY UPDATE `value` = \?', \[key, value, value\]\);/g,
  "await supabase.from('settings').upsert({ key, value }, { onConflict: 'key' });"
);

// 12. 文章管理
content = content.replace(
  /const \[rows\] = await pool\.execute\(`SELECT id, title, title_en, type, category, is_top, status, view_count, created_at FROM articles \$\{whereClause\} ORDER BY is_top DESC, created_at DESC LIMIT \? OFFSET \?`, \[\.\.\.params, parseInt\(limit\), parseInt\(offset\)\]\);/g,
  "// Supabase: admin articles query - handled above"
);

content = content.replace(
  /const \[countResult\] = await pool\.execute\(`SELECT COUNT\(\*\) as total FROM articles \$\{whereClause\}`, params\);/g,
  "// Supabase: admin articles count - handled above"
);

content = content.replace(
  /const \[result\] = await pool\.execute\(\s*`INSERT INTO articles \(title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status, view_count, created_at\) VALUES \(\?, \?, \?, \?, \?, \?, \?, \?, \?, \?, \?, 0, NOW\(\)\)`,\s*\[title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status\]\s*\);/g,
  "const { data: result, error: insertError } = await supabase.from('articles').insert([{ title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status, view_count: 0 }]).select('id').single(); if (insertError) throw insertError;"
);

content = content.replace(
  /await pool\.execute\(\s*`UPDATE articles SET title = \?, title_en = \?, summary = \?, summary_en = \?, content = \?, content_en = \?, cover_image = \?, type = \?, category = \?, is_top = \?, status = \? WHERE id = \?`,\s*\[title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status, req\.params\.id\]\s*\);/g,
  "const { error: updateError } = await supabase.from('articles').update({ title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status }).eq('id', req.params.id); if (updateError) throw updateError;"
);

content = content.replace(
  /await pool\.execute\('DELETE FROM articles WHERE id = \?', \[req\.params\.id\]\);/g,
  "const { error: deleteError } = await supabase.from('articles').delete().eq('id', req.params.id); if (deleteError) throw deleteError;"
);

// 13. 产品管理 - 复杂查询
content = content.replace(
  /const \[rows\] = await pool\.execute\(`SELECT p\.\*, c\.name as category_name FROM products p LEFT JOIN categories c ON p\.category_id = c\.id \$\{whereClause\} ORDER BY p\.created_at DESC LIMIT \? OFFSET \?`, \[\.\.\.params, parseInt\(limit\), parseInt\(offset\)\]\);/g,
  "// Supabase: admin products query - handled above"
);

content = content.replace(
  /const \[countResult\] = await pool\.execute\(`SELECT COUNT\(\*\) as total FROM products p \$\{whereClause\}`, params\);/g,
  "// Supabase: admin products count - handled above"
);

content = content.replace(
  /const \[result\] = await pool\.execute\(\s*`INSERT INTO products \(name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order, created_at\) VALUES \(\?, \?, \?, \?, \?, \?, \?, \?, \?, \?, \?, \?, \?, \?, NOW\(\)\)`,\s*\[name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order\]\s*\);/g,
  "const { data: result, error: insertError } = await supabase.from('products').insert([{ name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order }]).select('id').single(); if (insertError) throw insertError;"
);

content = content.replace(
  /await pool\.execute\(\s*`UPDATE products SET name = \?, name_en = \?, category_id = \?, description = \?, description_en = \?, price = \?, price_en = \?, material = \?, material_en = \?, style = \?, style_en = \?, cover_image = \?, status = \?, sort_order = \? WHERE id = \?`,\s*\[name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order, req\.params\.id\]\s*\);/g,
  "const { error: updateError } = await supabase.from('products').update({ name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order }).eq('id', req.params.id); if (updateError) throw updateError;"
);

content = content.replace(
  /await pool\.execute\('DELETE FROM product_images WHERE product_id = \?', \[req\.params\.id\]\);/g,
  "const { error: imgDeleteError } = await supabase.from('product_images').delete().eq('product_id', req.params.id); if (imgDeleteError) throw imgDeleteError;"
);

content = content.replace(
  /await pool\.execute\('DELETE FROM products WHERE id = \?', \[req\.params\.id\]\);/g,
  "const { error: deleteError } = await supabase.from('products').delete().eq('id', req.params.id); if (deleteError) throw deleteError;"
);

// 14. 产品图片
content = content.replace(
  /await pool\.execute\('INSERT INTO product_images \(product_id, image_url, sort_order\) VALUES \(\?, \?, \?\)', \[productId, images\[i\], i\]\);/g,
  "// Product images inserted in batch above"
);

content = content.replace(
  /await pool\.execute\('INSERT INTO product_images \(product_id, image_url, sort_order\) VALUES \(\?, \?, \?\)', \[req\.params\.id, images\[i\], i\]\);/g,
  "// Product images inserted in batch above"
);

// 15. 文章浏览量
content = content.replace(
  /await pool\.execute\('UPDATE articles SET view_count = view_count \+ 1 WHERE id = \?', \[req\.params\.id\]\);/g,
  "await supabase.from('articles').update({ view_count: (rows.view_count || 0) + 1 }).eq('id', req.params.id);"
);

// 16. 产品详情中的图片查询
content = content.replace(
  /const \[images\] = await pool\.execute\('SELECT \* FROM product_images WHERE product_id = \? ORDER BY sort_order ASC', \[req\.params\.id\]\);/g,
  "const { data: images } = await supabase.from('product_images').select('*').eq('product_id', req.params.id).order('sort_order', { ascending: true });"
);

// 17. 文章详情
content = content.replace(
  /const \[rows\] = await pool\.execute\('SELECT \* FROM articles WHERE id = \? AND status = 1', \[req\.params\.id\]\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('articles').select('*').eq('id', req.params.id).eq('status', 1); if (rowsError) throw rowsError;"
);

// 18. 产品详情
content = content.replace(
  /const \[rows\] = await pool\.execute\(\s*`SELECT p\.\*, c\.name as category_name, c\.name_en as category_name_en FROM products p LEFT JOIN categories c ON p\.category_id = c\.id WHERE p\.id = \? AND p\.status = 1`,\s*\[req\.params\.id\]\s*\);/g,
  "const { data: rows, error: rowsError } = await supabase.from('products').select('*').eq('id', req.params.id).eq('status', 1); if (rowsError) throw rowsError;"
);

// 19. 产品列表前台
content = content.replace(
  /const \[rows\] = await pool\.execute\(\s*`SELECT p\.\*, c\.name as category_name, c\.name_en as category_name_en FROM products p LEFT JOIN categories c ON p\.category_id = c\.id \$\{whereClause\} ORDER BY p\.sort_order ASC, p\.created_at DESC LIMIT \? OFFSET \?`,\s*\[\.\.\.params, parseInt\(limit\), parseInt\(offset\)\]\s*\);/g,
  "// Supabase: products list query - handled above"
);

content = content.replace(
  /const \[countResult\] = await pool\.execute\(`SELECT COUNT\(\*\) as total FROM products p \$\{whereClause\}`, params\);/g,
  "// Supabase: products count - handled above"
);

// 20. 删除产品图片（在删除产品前）
content = content.replace(
  /await pool\.execute\('DELETE FROM product_images WHERE product_id = \?', \[req\.params\.id\]\);\s*await pool\.execute\('DELETE FROM products WHERE id = \?', \[req\.params\.id\]\);/g,
  "await supabase.from('product_images').delete().eq('product_id', req.params.id); await supabase.from('products').delete().eq('id', req.params.id);"
);

// 21. 更新产品图片
content = content.replace(
  /await pool\.execute\('DELETE FROM product_images WHERE product_id = \?', \[req\.params\.id\]\);\s*for \(let i = 0; i < images\.length; i\+\+\) \{\s*await pool\.execute\('INSERT INTO product_images \(product_id, image_url, sort_order\) VALUES \(\?, \?, \?\)', \[req\.params\.id, images\[i\], i\]\);\s*\}/g,
  "await supabase.from('product_images').delete().eq('product_id', req.params.id); if (images && images.length > 0) { const imgInserts = images.map((img, i) => ({ product_id: req.params.id, image_url: img, sort_order: i })); await supabase.from('product_images').insert(imgInserts); }"
);

// 22. 创建产品时插入图片
content = content.replace(
  /const productId = result\.insertId;\s*if \(images && images\.length > 0\) \{\s*for \(let i = 0; i < images\.length; i\+\+\) \{\s*await pool\.execute\('INSERT INTO product_images \(product_id, image_url, sort_order\) VALUES \(\?, \?, \?\)', \[productId, images\[i\], i\]\);\s*\}\s*\}/g,
  "const productId = result.id; if (images && images.length > 0) { const imgInserts = images.map((img, i) => ({ product_id: productId, image_url: img, sort_order: i })); await supabase.from('product_images').insert(imgInserts); }"
);

// 23. 修复启动日志
content = content.replace(
  "数据库模式: ${supabaseAvailable ? 'MySQL' : 'Mock数据'}",
  "数据库模式: ${supabaseAvailable ? 'Supabase' : 'Mock数据'}"
);

fs.writeFileSync(file, content);
console.log('✅ SQL替换完成');
