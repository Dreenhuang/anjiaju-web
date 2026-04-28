/**
 * 数据库适配器 - 将 Supabase 客户端包装成 MySQL 风格接口
 * 这样无需修改所有 API 路由代码
 */

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || 'https://iwjbfffykzkyzcmoniqy.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM';

const supabase = createClient(supabaseUrl, supabaseKey);

// 模拟 MySQL 连接池接口
const pool = {
  execute: async (sql, params = []) => {
    // 解析 SQL 语句
    const sqlLower = sql.toLowerCase().trim();
    
    // SELECT 查询
    if (sqlLower.startsWith('select')) {
      return await handleSelect(sql, params);
    }
    
    // INSERT 查询
    if (sqlLower.startsWith('insert')) {
      return await handleInsert(sql, params);
    }
    
    // UPDATE 查询
    if (sqlLower.startsWith('update')) {
      return await handleUpdate(sql, params);
    }
    
    // DELETE 查询
    if (sqlLower.startsWith('delete')) {
      return await handleDelete(sql, params);
    }
    
    throw new Error(`不支持的 SQL 类型: ${sql.substring(0, 50)}`);
  }
};

// 解析 SELECT 语句
async function handleSelect(sql, params) {
  // 提取表名
  const tableMatch = sql.match(/FROM\s+(\w+)/i);
  const table = tableMatch ? tableMatch[1] : null;
  
  if (!table) throw new Error('无法解析表名');
  
  let query = supabase.from(table).select('*');
  
  // 解析 WHERE 条件
  const whereMatch = sql.match(/WHERE\s+(.+?)(?:ORDER|LIMIT|GROUP|$)/i);
  if (whereMatch) {
    const whereClause = whereMatch[1].trim();
    
    // 简单的等值条件: column = ?
    const eqMatches = whereClause.match(/(\w+)\s*=\s*\?/g);
    if (eqMatches) {
      let paramIndex = 0;
      eqMatches.forEach(match => {
        const col = match.match(/(\w+)\s*=/)[1];
        query = query.eq(col, params[paramIndex]);
        paramIndex++;
      });
    }
    
    // status = 1 条件
    if (whereClause.includes('status = 1')) {
      query = query.eq('status', 1);
    }
    
    // LIKE 条件
    const likeMatch = whereClause.match(/(\w+)\s+LIKE\s+\?/i);
    if (likeMatch) {
      // 简化处理，实际应该解析参数位置
    }
  }
  
  // 解析 ORDER BY
  const orderMatch = sql.match(/ORDER\s+BY\s+(.+?)(?:LIMIT|$)/i);
  if (orderMatch) {
    const orderParts = orderMatch[1].trim().split(',');
    orderParts.forEach(part => {
      const [col, dir] = part.trim().split(/\s+/);
      query = query.order(col, { ascending: dir?.toUpperCase() !== 'DESC' });
    });
  }
  
  // 解析 LIMIT 和 OFFSET
  const limitMatch = sql.match(/LIMIT\s+(\d+)/i);
  const offsetMatch = sql.match(/OFFSET\s+(\d+)/i);
  if (limitMatch) query = query.limit(parseInt(limitMatch[1]));
  if (offsetMatch) query = query.range(parseInt(offsetMatch[1]), parseInt(offsetMatch[1]) + parseInt(limitMatch?.[1] || 10) - 1);
  
  const { data, error } = await query;
  if (error) throw error;
  
  // 返回 MySQL 风格的 [rows] 格式
  return [data || []];
}

// 解析 INSERT 语句
async function handleInsert(sql, params) {
  const tableMatch = sql.match(/INTO\s+(\w+)/i);
  const table = tableMatch ? tableMatch[1] : null;
  
  if (!table) throw new Error('无法解析表名');
  
  // 提取列名
  const colsMatch = sql.match(/\(([^)]+)\)/);
  const cols = colsMatch ? colsMatch[1].split(',').map(c => c.trim()) : [];
  
  // 构建数据对象
  const data = {};
  cols.forEach((col, index) => {
    if (params[index] !== undefined) {
      data[col] = params[index];
    }
  });
  
  const { data: result, error } = await supabase.from(table).insert(data).select();
  if (error) throw error;
  
  // 返回 MySQL 风格的 [{ insertId }]
  return [{ insertId: result?.[0]?.id || 0 }];
}

// 解析 UPDATE 语句
async function handleUpdate(sql, params) {
  const tableMatch = sql.match(/UPDATE\s+(\w+)/i);
  const table = tableMatch ? tableMatch[1] : null;
  
  if (!table) throw new Error('无法解析表名');
  
  // 提取 SET 列
  const setMatch = sql.match(/SET\s+(.+?)WHERE/i);
  const setCols = setMatch ? setMatch[1].split(',').map(s => s.trim()) : [];
  
  // 提取 WHERE 条件（简化处理，假设是 id = ?）
  const whereMatch = sql.match(/WHERE\s+(\w+)\s*=\s*\?/i);
  const whereCol = whereMatch ? whereMatch[1] : 'id';
  
  // 构建更新数据（简化处理）
  const data = {};
  const whereValue = params[params.length - 1]; // 最后一个参数通常是 WHERE 值
  
  setCols.forEach((col, index) => {
    const colName = col.match(/(\w+)\s*=/)[1];
    if (params[index] !== undefined && params[index] !== whereValue) {
      data[colName] = params[index];
    }
  });
  
  const { error } = await supabase.from(table).update(data).eq(whereCol, whereValue);
  if (error) throw error;
  
  return [{ affectedRows: 1 }];
}

// 解析 DELETE 语句
async function handleDelete(sql, params) {
  const tableMatch = sql.match(/FROM\s+(\w+)/i);
  const table = tableMatch ? tableMatch[1] : null;
  
  if (!table) throw new Error('无法解析表名');
  
  // 提取 WHERE 条件
  const whereMatch = sql.match(/WHERE\s+(\w+)\s*=\s*\?/i);
  const whereCol = whereMatch ? whereMatch[1] : 'id';
  const whereValue = params[0];
  
  const { error } = await supabase.from(table).delete().eq(whereCol, whereValue);
  if (error) throw error;
  
  return [{ affectedRows: 1 }];
}

module.exports = { supabase, pool };
