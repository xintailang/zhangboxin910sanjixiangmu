# 网易BUFF 模仿站（高级网页设计I 三级项目）

姓名：zhangboxin | 学号：24001010910 | 后端路径：A（Node.js + Express + MySQL）

## 一、项目概况

以网易BUFF（CS:GO/CS2饰品交易平台）为原型的移动端网站模仿项目，参照首页、发现、库存、店铺、我等真实页面截图高精度还原，全部数据由后端真实接口驱动。

## 二、技术架构

- 前端：原生 HTML5 + CSS3 + JavaScript（ES6+），无任何第三方框架/CDN，资源全部本地化（自绘 SVG 图片与图标）
- 后端：Node.js + Express + cors，RESTful 风格，端口 8910，express.static 托管 frontend
- 数据库：MySQL 8.0（zbx_buff），连接参数见 backend/.env，凭据不入库不入代码
- 鉴权：JWT（jsonwebtoken），密码 MD5 加盐摘要存储，后台接口统一 token 拦截
- 图表：原生 Canvas / SVG 绘制，数据来自 /api/admin/stats 真实接口

## 三、目录结构

```
├── index.html              首页（含全站页面入口链接）
├── discover.html / inventory.html / store.html / profile.html
├── list.html / detail.html / search.html / news_detail.html
├── login.html / register.html
├── admin/                  后台管理（仪表盘 + 4实体CRUD）
├── css/zbx_main.css        全局样式
├── js/zbx_common.js        API封装/鉴权/图标/动画
├── js/zbx_admin.js         后台CRUD通用脚本
├── images/ fonts/          本地SVG素材与图标
├── backend/
│   ├── server.js           入口（端口8910）
│   ├── routes/ controllers/ models/ middleware/ utils/
│   ├── zbx_init.sql        完整建表与测试数据
│   ├── zbx_interface.md    接口文档
│   ├── zbx_database.md     数据库文档
│   └── .env / .npmrc       （.env 已 gitignore）
├── zhangboxin_prompt.md    提示词记录（≥17条）
└── AGENTS.md               项目规则
```

## 四、本地运行步骤

1. 安装 MySQL 8.0，确保 3306 端口运行，root 密码与 backend/.env 保持一致（默认 zbx12345）
2. 初始化数据库（任选其一）：
   - 命令行：`mysql -uroot -p < backend/zbx_init.sql`
   - 或图形化工具导入 backend/zbx_init.sql
3. 启动后端：
   ```bash
   cd backend
   npm config set registry https://registry.npmmirror.com   # 国内镜像（已内置 .npmrc）
   npm install
   node server.js
   ```
4. 浏览器访问 `http://localhost:8910/index.html`
5. 演示账号：管理员 `admin / admin123`；普通用户 `player01 / 123456`

## 五、核心功能

- 前台 10 页：首页（分类/库存趋势/热门搜索/急售竞价）、发现（轮播/赛事/资讯）、饰品市场列表（分类筛选/排序/搜索/分页）、详情页（URL传参id）、搜索、个人中心、店铺、库存、登录、注册
- 后台：仪表盘（3 个真实数据图表）、饰品/资讯/用户/分类四实体 CRUD（搜索+分页+增删改），未登录访问接口返回 401
- JS 效果 ≥6：轮播图、tab切换、搜索过滤、滚动横滑、本地存储收藏/历史、表单校验、Canvas粒子、SVG折线趋势图
- 动画 ≥3：卡片 hover transition、Toast pop 动画、指示点 pulse 动画、Canvas requestAnimationFrame 粒子动画
- LLM 调用：/api/ai/recommend 智能推荐接口（详情页"AI推荐"按钮触发），根据分类与预算返回推荐饰品并生成说明文案

## 六、接口与数据文档

- 接口清单与请求/响应示例：backend/zbx_interface.md（20+ 接口）
- 建表 SQL 与测试数据：backend/zbx_database.md、backend/zbx_init.sql
- 提示词记录：zhangboxin_prompt.md
