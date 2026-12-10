/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 后台管理控制器：饰品/资讯/用户/分类 四实体 CRUD + 搜索分页 + 仪表盘统计
 */
const pool = require('../models/zbx_db');
const crypto = require('crypto');
const { zbx_success, zbx_fail } = require('../utils/zbx_response');

const zbx_md5 = (str) => crypto.createHash('md5').update(str).digest('hex');

// 仪表盘统计（图表数据来自真实 SQL）
async function zbx_stats(req, res) {
  try {
    const [[zbx_item_count]] = await pool.query('SELECT COUNT(*) AS zbx_total FROM zbx_item');
    const [[zbx_user_count]] = await pool.query('SELECT COUNT(*) AS zbx_total FROM zbx_user');
    const [[zbx_news_count]] = await pool.query('SELECT COUNT(*) AS zbx_total FROM zbx_news');
    const [[zbx_order_count]] = await pool.query('SELECT COUNT(*) AS zbx_total FROM zbx_order');
    const [zbx_cat] = await pool.query('SELECT c.zbx_name AS zbx_name, COUNT(i.zbx_id) AS zbx_value FROM zbx_category c LEFT JOIN zbx_item i ON c.zbx_id = i.zbx_category_id GROUP BY c.zbx_id ORDER BY c.zbx_sort');
    const [zbx_price] = await pool.query("SELECT zbx_wear AS zbx_name, ROUND(AVG(zbx_price),2) AS zbx_value FROM zbx_item GROUP BY zbx_wear ORDER BY zbx_value DESC");
    const [zbx_trend] = await pool.query("SELECT DATE_FORMAT(zbx_create_time,'%m-%d') AS zbx_date, COUNT(*) AS zbx_value FROM zbx_item GROUP BY DATE(zbx_create_time) ORDER BY zbx_create_time DESC LIMIT 7");
    return zbx_success(res, {
      overview: { items: zbx_item_count.zbx_total, users: zbx_user_count.zbx_total, news: zbx_news_count.zbx_total, orders: zbx_order_count.zbx_total },
      category: zbx_cat,
      price: zbx_price,
      trend: zbx_trend.reverse()
    });
  } catch (zbx_err) {
    console.error('zbx_stats error:', zbx_err);
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 通用列表（搜索+分页）
async function zbx_list(req, res, zbx_table, zbx_fields, zbx_search_field) {
  try {
    const zbx_page = Math.max(1, parseInt(req.query.page) || 1);
    const zbx_size = Math.min(50, parseInt(req.query.size) || 10);
    const zbx_kw = req.query.kw || '';
    const zbx_where = zbx_kw && zbx_search_field ? `WHERE ${zbx_search_field} LIKE ?` : '';
    const zbx_params = zbx_where ? [`%${zbx_kw}%`] : [];
    const [zbx_rows] = await pool.query(`SELECT ${zbx_fields} FROM ${zbx_table} ${zbx_where} ORDER BY zbx_id DESC LIMIT ? OFFSET ?`, [...zbx_params, zbx_size, (zbx_page - 1) * zbx_size]);
    const [[zbx_count]] = await pool.query(`SELECT COUNT(*) AS zbx_total FROM ${zbx_table} ${zbx_where}`, zbx_params);
    return zbx_success(res, { list: zbx_rows, total: zbx_count.zbx_total, page: zbx_page, size: zbx_size });
  } catch (zbx_err) {
    console.error('zbx_list error:', zbx_err);
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 通用新增
async function zbx_add(req, res, zbx_table, zbx_fields, zbx_values) {
  try {
    const zbx_data = zbx_fields.map((f) => req.body[f] ?? null);
    await pool.query(`INSERT INTO ${zbx_table} (${zbx_fields.join(',')}) VALUES (${zbx_values || zbx_fields.map(() => '?').join(',')})`, zbx_data);
    return zbx_success(res, {}, '新增成功');
  } catch (zbx_err) {
    console.error('zbx_add error:', zbx_err);
    return zbx_fail(res, 500, '新增失败：' + zbx_err.message);
  }
}

// 通用修改
async function zbx_update(req, res, zbx_table, zbx_fields) {
  try {
    const zbx_id = parseInt(req.params.id);
    const zbx_data = zbx_fields.map((f) => req.body[f] ?? null);
    await pool.query(`UPDATE ${zbx_table} SET ${zbx_fields.map((f) => `${f}=?`).join(',')} WHERE zbx_id=?`, [...zbx_data, zbx_id]);
    return zbx_success(res, {}, '修改成功');
  } catch (zbx_err) {
    return zbx_fail(res, 500, '修改失败');
  }
}

// 通用删除
async function zbx_delete(req, res, zbx_table) {
  try {
    const zbx_id = parseInt(req.params.id);
    await pool.query(`DELETE FROM ${zbx_table} WHERE zbx_id=?`, [zbx_id]);
    return zbx_success(res, {}, '删除成功');
  } catch (zbx_err) {
    return zbx_fail(res, 500, '删除失败');
  }
}

// —— 饰品管理 ——
const zbx_item_fields = ['zbx_name','zbx_category_id','zbx_wear','zbx_price','zbx_image','zbx_rarity','zbx_stattrak','zbx_float','zbx_stock','zbx_sales','zbx_description'];
const zbx_items = {
  list: (req, res) => zbx_list(req, res, 'zbx_item', '*', 'zbx_name'),
  add: (req, res) => zbx_add(req, res, 'zbx_item', zbx_item_fields),
  update: (req, res) => zbx_update(req, res, 'zbx_item', zbx_item_fields),
  delete: (req, res) => zbx_delete(req, res, 'zbx_item')
};

// —— 资讯管理 ——
const zbx_news_fields = ['zbx_title','zbx_summary','zbx_content','zbx_image','zbx_category','zbx_author','zbx_views','zbx_likes'];
const zbx_news = {
  list: (req, res) => zbx_list(req, res, 'zbx_news', '*', 'zbx_title'),
  add: (req, res) => zbx_add(req, res, 'zbx_news', zbx_news_fields),
  update: (req, res) => zbx_update(req, res, 'zbx_news', zbx_news_fields),
  delete: (req, res) => zbx_delete(req, res, 'zbx_news')
};

// —— 用户管理 ——
const zbx_user_fields = ['zbx_username','zbx_password','zbx_nickname','zbx_avatar','zbx_role','zbx_balance','zbx_level','zbx_steam_id'];
const zbx_users = {
  list: (req, res) => zbx_list(req, res, 'zbx_user', 'zbx_id,zbx_username,zbx_nickname,zbx_avatar,zbx_role,zbx_balance,zbx_level,zbx_steam_id,zbx_create_time', 'zbx_username'),
  add: async (req, res) => {
    const zbx_data = zbx_user_fields.map((f) => f === 'zbx_password' ? zbx_md5(req.body[f] || '123456') : (req.body[f] ?? null));
    try {
      await pool.query(`INSERT INTO zbx_user (${zbx_user_fields.join(',')}) VALUES (${zbx_user_fields.map(() => '?').join(',')})`, zbx_data);
      return zbx_success(res, {}, '新增成功');
    } catch (zbx_err) { return zbx_fail(res, 500, '新增失败：' + zbx_err.message); }
  },
  update: async (req, res) => {
    const zbx_id = parseInt(req.params.id);
    const zbx_data = zbx_user_fields.map((f) => f === 'zbx_password' && req.body[f] ? zbx_md5(req.body[f]) : (req.body[f] ?? null));
    try {
      await pool.query(`UPDATE zbx_user SET ${zbx_user_fields.map((f) => `${f}=?`).join(',')} WHERE zbx_id=?`, [...zbx_data, zbx_id]);
      return zbx_success(res, {}, '修改成功');
    } catch (zbx_err) { return zbx_fail(res, 500, '修改失败'); }
  },
  delete: (req, res) => zbx_delete(req, res, 'zbx_user')
};

// —— 分类管理 ——
const zbx_cat_fields = ['zbx_name','zbx_icon','zbx_color','zbx_sort'];
const zbx_categories = {
  list: (req, res) => zbx_list(req, res, 'zbx_category', '*', 'zbx_name'),
  add: (req, res) => zbx_add(req, res, 'zbx_category', zbx_cat_fields),
  update: (req, res) => zbx_update(req, res, 'zbx_category', zbx_cat_fields),
  delete: (req, res) => zbx_delete(req, res, 'zbx_category')
};

module.exports = { zbx_stats, zbx_items, zbx_news, zbx_users, zbx_categories };
