const fs = require('fs');
const file = 'c:/Users/Administrator/Documents/anjiaju-web/backend/server.js';
let content = fs.readFileSync(file, 'utf8');

// 替换所有 result.insertId 为 result.id
content = content.replace(/result\.insertId/g, 'result.id');

// 删除 Product images inserted in batch above 注释
content = content.replace(/\/\/ Product images inserted in batch above\n/g, '');

fs.writeFileSync(file, content);
console.log('✅ 已修复 result.insertId -> result.id');
console.log('✅ 已删除多余注释');
