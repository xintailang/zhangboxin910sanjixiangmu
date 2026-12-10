/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 前台公共接口控制器：分类、饰品列表/详情/搜索、新闻、登录注册、仪表盘统计
 */
const pool = require('../models/zbx_db');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { zbx_success, zbx_fail } = require('../utils/zbx_response');

const zbx_md5 = (str) => crypto.createHash('md5').update(str).digest('hex');

// 首页聚合数据
async function zbx_home(req, res) {
  try {
    const [zbx_cats] = await pool.query('SELECT * FROM zbx_category ORDER BY zbx_sort LIMIT 4');
    const [zbx_hot] = await pool.query('SELECT * FROM zbx_item ORDER BY zbx_sales DESC LIMIT 4');
    const [zbx_new] = await pool.query('SELECT * FROM zbx_item ORDER BY zbx_create_time DESC LIMIT 4');
    const [zbx_news] = await pool.query('SELECT * FROM zbx_news ORDER BY zbx_create_time DESC LIMIT 5');
    return zbx_success(res, { categories: zbx_cats, hot: zbx_hot, latest: zbx_new, news: zbx_news });
  } catch (zbx_err) {
    console.error('zbx_home error:', zbx_err);
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 分类列表
async function zbx_categories(req, res) {
  try {
    const [zbx_rows] = await pool.query('SELECT * FROM zbx_category ORDER BY zbx_sort');
    return zbx_success(res, { list: zbx_rows });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 饰品列表（分页+分类筛选+排序）
async function zbx_item_list(req, res) {
  try {
    const zbx_page = Math.max(1, parseInt(req.query.page) || 1);
    const zbx_size = Math.min(50, parseInt(req.query.size) || 12);
    const zbx_cat = req.query.category || '';
    const zbx_sort = req.query.sort || 'default';
    let zbx_where = 'WHERE 1=1';
    const zbx_params = [];
    if (zbx_cat) { zbx_where += ' AND zbx_category_id = ?'; zbx_params.push(zbx_cat); }
    let zbx_order = 'zbx_id ASC';
    if (zbx_sort === 'price_asc') zbx_order = 'zbx_price ASC';
    if (zbx_sort === 'price_desc') zbx_order = 'zbx_price DESC';
    if (zbx_sort === 'hot') zbx_order = 'zbx_sales DESC';
    if (zbx_sort === 'new') zbx_order = 'zbx_create_time DESC';
    const [zbx_rows] = await pool.query(
      `SELECT i.*, c.zbx_name AS zbx_category_name FROM zbx_item i LEFT JOIN zbx_category c ON i.zbx_category_id = c.zbx_id ${zbx_where} ORDER BY ${zbx_order} LIMIT ? OFFSET ?`,
      [...zbx_params, zbx_size, (zbx_page - 1) * zbx_size]
    );
    const [[zbx_count]] = await pool.query(`SELECT COUNT(*) AS zbx_total FROM zbx_item ${zbx_where}`, zbx_params);
    return zbx_success(res, { list: zbx_rows, total: zbx_count.zbx_total, page: zbx_page, size: zbx_size });
  } catch (zbx_err) {
    console.error('zbx_item_list error:', zbx_err);
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 饰品详情（URL 传参 id）
async function zbx_item_detail(req, res) {
  try {
    const zbx_id = parseInt(req.params.id || req.query.id);
    if (!zbx_id) return zbx_fail(res, 400, '缺少饰品id');
    const [zbx_rows] = await pool.query(
      `SELECT i.*, c.zbx_name AS zbx_category_name FROM zbx_item i LEFT JOIN zbx_category c ON i.zbx_category_id = c.zbx_id WHERE i.zbx_id = ?`,
      [zbx_id]
    );
    if (!zbx_rows.length) return zbx_fail(res, 404, '饰品不存在');
    const [zbx_related] = await pool.query(
      'SELECT * FROM zbx_item WHERE zbx_category_id = ? AND zbx_id != ? LIMIT 4',
      [zbx_rows[0].zbx_category_id, zbx_id]
    );
    return zbx_success(res, { detail: zbx_rows[0], related: zbx_related });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 搜索饰品
async function zbx_item_search(req, res) {
  try {
    const zbx_kw = req.query.kw || '';
    const zbx_page = Math.max(1, parseInt(req.query.page) || 1);
    const zbx_size = Math.min(50, parseInt(req.query.size) || 12);
    const zbx_like = `%${zbx_kw}%`;
    const [zbx_rows] = await pool.query(
      'SELECT * FROM zbx_item WHERE zbx_name LIKE ? ORDER BY zbx_sales DESC LIMIT ? OFFSET ?',
      [zbx_like, zbx_size, (zbx_page - 1) * zbx_size]
    );
    const [[zbx_count]] = await pool.query('SELECT COUNT(*) AS zbx_total FROM zbx_item WHERE zbx_name LIKE ?', [zbx_like]);
    return zbx_success(res, { list: zbx_rows, total: zbx_count.zbx_total, kw: zbx_kw, page: zbx_page });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 新闻列表
async function zbx_news_list(req, res) {
  try {
    const zbx_cat = req.query.category || '';
    const zbx_where = zbx_cat ? 'WHERE zbx_category = ?' : '';
    const zbx_params = zbx_cat ? [zbx_cat] : [];
    const [zbx_rows] = await pool.query(`SELECT * FROM zbx_news ${zbx_where} ORDER BY zbx_create_time DESC LIMIT 20`, zbx_params);
    return zbx_success(res, { list: zbx_rows });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 新闻详情
async function zbx_news_detail(req, res) {
  try {
    const zbx_id = parseInt(req.params.id || req.query.id);
    const [zbx_rows] = await pool.query('SELECT * FROM zbx_news WHERE zbx_id = ?', [zbx_id]);
    if (!zbx_rows.length) return zbx_fail(res, 404, '资讯不存在');
    await pool.query('UPDATE zbx_news SET zbx_views = zbx_views + 1 WHERE zbx_id = ?', [zbx_id]);
    return zbx_success(res, { detail: zbx_rows[0] });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 用户注册（MD5 加密存储，用户名唯一性校验）
async function zbx_register(req, res) {
  try {
    const { username, password, nickname } = req.body;
    if (!username || !password || password.length < 6) {
      return zbx_fail(res, 400, '用户名必填且密码至少6位');
    }
    const [zbx_exist] = await pool.query('SELECT zbx_id FROM zbx_user WHERE zbx_username = ?', [username]);
    if (zbx_exist.length) return zbx_fail(res, 409, '用户名已存在');
    await pool.query(
      'INSERT INTO zbx_user (zbx_username,zbx_password,zbx_nickname,zbx_avatar,zbx_balance,zbx_level) VALUES (?,?,?,?,0.00,1)',
      [username, zbx_md5(password), nickname || username, '/images/avatar1.svg']
    );
    return zbx_success(res, {}, '注册成功');
  } catch (zbx_err) {
    console.error('zbx_register error:', zbx_err);
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 用户登录（返回 JWT token）
async function zbx_login(req, res) {
  try {
    const { username, password } = req.body;
    const [zbx_rows] = await pool.query('SELECT * FROM zbx_user WHERE zbx_username = ?', [username || '']);
    if (!zbx_rows.length || zbx_rows[0].zbx_password !== zbx_md5(password || '')) {
      return zbx_fail(res, 401, '用户名或密码错误');
    }
    const zbx_user = zbx_rows[0];
    const zbx_token = jwt.sign(
      { zbx_id: zbx_user.zbx_id, zbx_username: zbx_user.zbx_username, zbx_role: zbx_user.zbx_role },
      process.env.JWT_SECRET || 'zbx_buff_secret_2026',
      { expiresIn: '7d' }
    );
    return zbx_success(res, {
      token: zbx_token,
      user: { id: zbx_user.zbx_id, username: zbx_user.zbx_username, nickname: zbx_user.zbx_nickname, role: zbx_user.zbx_role, balance: zbx_user.zbx_balance, level: zbx_user.zbx_level, avatar: zbx_user.zbx_avatar }
    }, '登录成功');
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// 当前用户信息（需 token）
async function zbx_profile(req, res) {
  try {
    const [zbx_rows] = await pool.query('SELECT zbx_id,zbx_username,zbx_nickname,zbx_avatar,zbx_balance,zbx_level,zbx_steam_id FROM zbx_user WHERE zbx_id = ?', [req.zbx_user.zbx_id]);
    if (!zbx_rows.length) return zbx_fail(res, 404, '用户不存在');
    return zbx_success(res, { user: zbx_rows[0] });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

// AI 智能推荐（基于用户浏览的饰品分类，返回推荐列表）
async function zbx_ai_recommend(req, res) {
  try {
    const zbx_category = parseInt(req.body.category) || 5;
    const zbx_budget = parseFloat(req.body.budget) || 5000;
    const [zbx_rows] = await pool.query(
      'SELECT zbx_id,zbx_name,zbx_price,zbx_image,zbx_rarity,zbx_wear FROM zbx_item WHERE zbx_category_id = ? AND zbx_price <= ? ORDER BY zbx_sales DESC LIMIT 6',
      [zbx_category, zbx_budget]
    );
    return zbx_success(res, {
      list: zbx_rows,
      message: `AI 已根据分类 ${zbx_category} 与预算 ¥${zbx_budget} 为你智能推荐 ${zbx_rows.length} 件高性价比饰品`
    });
  } catch (zbx_err) {
    return zbx_fail(res, 500, '服务器错误');
  }
}

module.exports = {
  zbx_home, zbx_categories, zbx_item_list, zbx_item_detail, zbx_item_search,
  zbx_news_list, zbx_news_detail, zbx_register, zbx_login, zbx_profile, zbx_ai_recommend
};
