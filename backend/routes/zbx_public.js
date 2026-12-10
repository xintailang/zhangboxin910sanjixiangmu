/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 前台公共路由
 */
const express = require('express');
const router = express.Router();
const c = require('../controllers/zbx_public');
const zbx_auth = require('../middleware/zbx_auth');

router.get('/home', c.zbx_home);
router.get('/categories', c.zbx_categories);
router.get('/items', c.zbx_item_list);
router.get('/items/search', c.zbx_item_search);
router.get('/items/:id', c.zbx_item_detail);
router.get('/news', c.zbx_news_list);
router.get('/news/:id', c.zbx_news_detail);
router.post('/register', c.zbx_register);
router.post('/login', c.zbx_login);
router.get('/profile', zbx_auth, c.zbx_profile);
router.post('/ai/recommend', c.zbx_ai_recommend);

module.exports = router;
