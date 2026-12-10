/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * Express 服务入口：静态托管 frontend、开放跨域、统一 /api 前缀
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./models/zbx_db');
const { zbx_fail } = require('./utils/zbx_response');

const app = express();
const PORT = 8910;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态资源托管 frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// 接口路由
app.use('/api', require('./routes/zbx_public'));
app.use('/api/admin', require('./routes/zbx_admin'));

// 404 兜底
app.use('/api', (req, res) => zbx_fail(res, 404, '接口不存在'));

// 启动前测试数据库连接
pool.query('SELECT 1')
  .then(() => console.log('[zbx] MySQL 数据库连接成功'))
  .catch((err) => console.error('[zbx] MySQL 连接失败:', err.message));

app.listen(PORT, () => {
  console.log(`[zbx] BUFF 后端服务已启动: http://localhost:${PORT}`);
});
