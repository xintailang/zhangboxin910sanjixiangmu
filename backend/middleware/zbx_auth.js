/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * JWT 鉴权中间件：后台接口与需登录接口统一校验 token
 */
const jwt = require('jsonwebtoken');
const { zbx_fail } = require('../utils/zbx_response');

function zbx_auth(req, res, next) {
  const zbx_header = req.headers.authorization || '';
  const zbx_token = zbx_header.startsWith('Bearer ') ? zbx_header.slice(7) : '';
  if (!zbx_token) {
    return zbx_fail(res, 401, '未登录或登录已过期');
  }
  try {
    const zbx_payload = jwt.verify(zbx_token, process.env.JWT_SECRET || 'zbx_buff_secret_2026');
    req.zbx_user = zbx_payload;
    next();
  } catch (zbx_err) {
    return zbx_fail(res, 401, 'token 无效或已过期');
  }
}

module.exports = zbx_auth;
