/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 后台管理路由（全部需 JWT 鉴权）
 */
const express = require('express');
const router = express.Router();
const c = require('../controllers/zbx_admin');
const zbx_auth = require('../middleware/zbx_auth');

router.use(zbx_auth);

router.get('/stats', c.zbx_stats);

router.get('/items', c.zbx_items.list);
router.post('/items', c.zbx_items.add);
router.put('/items/:id', c.zbx_items.update);
router.delete('/items/:id', c.zbx_items.delete);

router.get('/news', c.zbx_news.list);
router.post('/news', c.zbx_news.add);
router.put('/news/:id', c.zbx_news.update);
router.delete('/news/:id', c.zbx_news.delete);

router.get('/users', c.zbx_users.list);
router.post('/users', c.zbx_users.add);
router.put('/users/:id', c.zbx_users.update);
router.delete('/users/:id', c.zbx_users.delete);

router.get('/categories', c.zbx_categories.list);
router.post('/categories', c.zbx_categories.add);
router.put('/categories/:id', c.zbx_categories.update);
router.delete('/categories/:id', c.zbx_categories.delete);

module.exports = router;
