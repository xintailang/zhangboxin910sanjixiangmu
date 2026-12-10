/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 统一 JSON 响应格式 { code, msg, data }，code=0 成功，非 0 失败
 */

function zbx_success(res, data = {}, msg = 'ok') {
  return res.json({ code: 0, msg, data });
}

function zbx_fail(res, code, msg, data = null) {
  return res.json({ code, msg, data });
}

module.exports = { zbx_success, zbx_fail };
