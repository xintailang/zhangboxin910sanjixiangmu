/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 公共脚本：API 请求封装、本地存储鉴权、图标渲染、Toast、表单校验工具、Canvas 动画
 */
const ZBX_API_BASE = 'http://localhost:8910/api';

// ===== 统一请求封装（含登录态拦截） =====
async function zbx_request(path, options = {}) {
  const zbx_token = localStorage.getItem('zbx_token');
  const zbx_headers = { 'Content-Type': 'application/json' };
  if (zbx_token) zbx_headers['Authorization'] = 'Bearer ' + zbx_token;
  try {
    const zbx_res = await fetch(ZBX_API_BASE + path, {
      method: options.method || 'GET',
      headers: zbx_headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const zbx_result = await zbx_res.json();
    console.log('[zbx]', path, zbx_result); // 服务器数据输出到控制台
    if (zbx_result.code === 401 && !options.silent) {
      localStorage.removeItem('zbx_token');
      if (!location.pathname.includes('login')) {
        zbx_toast('登录已过期，请重新登录');
        setTimeout(() => location.href = 'login.html', 1200);
      }
    }
    return zbx_result;
  } catch (zbx_err) {
    console.error('[zbx] request error:', zbx_err);
    zbx_toast('网络错误，请检查后端服务');
    return { code: -1, msg: '网络错误', data: null };
  }
}

// ===== Toast 提示 =====
function zbx_toast(msg, duration = 1800) {
  let zbx_el = document.getElementById('zbx_toast');
  if (!zbx_el) {
    zbx_el = document.createElement('div');
    zbx_el.id = 'zbx_toast';
    zbx_el.className = 'zbx_toast';
    document.body.appendChild(zbx_el);
  }
  zbx_el.textContent = msg;
  zbx_el.classList.add('zbx_show');
  clearTimeout(zbx_el._timer);
  zbx_el._timer = setTimeout(() => zbx_el.classList.remove('zbx_show'), duration);
}

// ===== 图标渲染：把 .zbx_icon[data-icon] 替换为本地 SVG =====
let zbx_icon_cache = null;
async function zbx_render_icons(root = document) {
  try {
    if (!zbx_icon_cache) {
      const zbx_res = await fetch('/fonts/zbx-icons.svg');
      zbx_icon_cache = await zbx_res.text();
    }
    const zbx_parser = new DOMParser();
    const zbx_svgDoc = zbx_parser.parseFromString(zbx_icon_cache, 'image/svg+xml');
    root.querySelectorAll('.zbx_icon[data-icon]').forEach((zbx_el) => {
      const zbx_name = zbx_el.dataset.icon;
      const zbx_symbol = zbx_svgDoc.getElementById('zbx-icon-' + zbx_name);
      if (zbx_symbol) {
        zbx_el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${zbx_symbol.innerHTML}</svg>`;
      }
    });
  } catch (zbx_err) {
    console.error('[zbx] icon render error:', zbx_err);
  }
}

// ===== 登录状态 =====
function zbx_is_login() { return !!localStorage.getItem('zbx_token'); }
function zbx_get_user() {
  try { return JSON.parse(localStorage.getItem('zbx_user') || 'null'); } catch (e) { return null; }
}
function zbx_logout() {
  localStorage.removeItem('zbx_token');
  localStorage.removeItem('zbx_user');
  location.href = 'login.html';
}

// ===== 表单校验 =====
function zbx_validate(zbx_rules) {
  // zbx_rules: [{id, test: fn, msg}]
  let zbx_ok = true;
  zbx_rules.forEach((r) => {
    const zbx_el = document.getElementById(r.id);
    const zbx_errEl = document.getElementById(r.id + '_err');
    const zbx_val = zbx_el ? zbx_el.value.trim() : '';
    if (!r.test(zbx_val)) {
      zbx_ok = false;
      if (zbx_errEl) zbx_errEl.textContent = r.msg;
    } else if (zbx_errEl) zbx_errEl.textContent = '';
  });
  return zbx_ok;
}

// ===== Canvas 粒子动画（首页背景） =====
function zbx_canvas_particles(zbx_canvas) {
  if (!zbx_canvas) return;
  const zbx_ctx = zbx_canvas.getContext('2d');
  let zbx_w, zbx_h, zbx_particles = [];
  function zbx_resize() {
    zbx_w = zbx_canvas.width = zbx_canvas.offsetWidth;
    zbx_h = zbx_canvas.height = zbx_canvas.offsetHeight;
  }
  zbx_resize();
  window.addEventListener('resize', zbx_resize);
  for (let i = 0; i < 30; i++) {
    zbx_particles.push({
      x: Math.random() * zbx_w, y: Math.random() * zbx_h,
      vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
      r: Math.random() * 2 + 1
    });
  }
  function zbx_draw() {
    zbx_ctx.clearRect(0, 0, zbx_w, zbx_h);
    zbx_particles.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > zbx_w) p.vx *= -1;
      if (p.y < 0 || p.y > zbx_h) p.vy *= -1;
      zbx_ctx.beginPath();
      zbx_ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      zbx_ctx.fillStyle = '#4a7bf0';
      zbx_ctx.fill();
    });
    requestAnimationFrame(zbx_draw);
  }
  zbx_draw();
}

// ===== 价格格式化 =====
function zbx_price(v) { return '¥' + Number(v || 0).toFixed(2); }

// ===== 页面加载时渲染图标 =====
document.addEventListener('DOMContentLoaded', () => zbx_render_icons());
