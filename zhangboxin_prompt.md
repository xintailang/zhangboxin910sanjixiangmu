# 提示词记录（追加写入，禁止覆盖）

姓名：zhangboxin | 学号：24001010910

---

## 记录格式
时间 | 提示词全文 | 大模型名称

---

2026-12-10 13:36 | @"D:/企业微信/WXWork/1688855631607868/Cache/File/2026-11/高级网页设计I 三级项目报告2026.doc" @"D:/企业微信/WXWork/1688855631607868/Cache/File/2026-11/高级网页设计I 三级项目实验指导书.docx" 我的自拟题目为网易BUFF，这是网易BUFF的页面图片（5张首页/发现/库存/店铺/我截图），按照这几个图片，来完成这个项目。后端环境（按所选路径）：路径 A 使用 Node.js（Express、KOA）等 + MySQL / SQLite；路径 B 使用 Supabase 等 BAAS，二者选其一 | Tencent Hunyuan Hy

2026-12-10 13:40 | 阅读实验指导书与项目报告模板，提取要求：移动端网站不少于8页、前后端分离、路径A Node.js+Express+MySQL、3个实体后台CRUD、不少于5个接口、登录注册鉴权、仪表盘图表、LLM调用、命名以 zbx_ 开头、文件头注释、记录文件追加写入 | Tencent Hunyuan Hy

2026-12-10 13:41 | 规划项目架构：前台10页（首页/发现/库存/店铺/我/列表/详情/搜索/登录/注册）+后台5页；数据库5张表 zbx_user/zbx_category/zbx_item/zbx_news/zbx_order/zbx_favorite；设计20+ RESTful接口 | Tencent Hunyuan Hy

2026-12-10 13:42 | 创建 backend 目录结构（routes/controllers/models/middleware/utils），编写 package.json、.env（DB_USER/DB_PASSWORD/DB_HOST/DB_NAME）、.gitignore、数据库连接池 zbx_db.js、统一响应 zbx_response.js、JWT鉴权 zbx_auth.js；npm源切换为国内镜像安装依赖 | Tencent Hunyuan Hy

2026-12-10 13:43 | 编写数据库脚本 zbx_init.sql：5张表每张8~16条真实业务测试数据（饰品16条、用户8条、分类10条、资讯10条、订单10条、收藏10条），并执行建库建表 | Tencent Hunyuan Hy

2026-12-10 13:44 | 编写后台控制器 zbx_public.js（首页聚合、分类、列表、详情、搜索、资讯、登录注册、AI推荐）与 zbx_admin.js（仪表盘统计、四实体CRUD+搜索分页），路由 zbx_public.js / zbx_admin.js，入口 server.js（端口8910、cors、静态托管） | Tencent Hunyuan Hy

2026-12-10 13:45 | 启动后端服务并用 curl 逐接口测试：首页/列表/搜索/详情/登录/后台统计/鉴权拦截/AI推荐全部通过，未带token访问后台返回401 | Tencent Hunyuan Hy

2026-12-10 13:46 | 生成34个本地SVG图片素材（饰品枪械/手套/印花、头像、新闻封面、分类图）与27个SVG symbol图标，禁止使用CDN和带文字截图 | Tencent Hunyuan Hy

2026-12-10 13:47 | 编写全局样式 zbx_main.css：移动端480px居中、zbx_前缀类名、Flex/Grid布局、卡片/导航/表单/模态框样式、transition/animation动画 | Tencent Hunyuan Hy

2026-12-10 13:48 | 编写公共脚本 zbx_common.js：fetch封装（401拦截）、JWT本地存储、SVG图标渲染、Toast、表单校验、Canvas粒子动画 | Tencent Hunyuan Hy

2026-12-10 13:49 | 逐页编写前端HTML：index首页（分类四宫格+库存趋势+热门搜索+急售竞价）、discover发现（轮播+赛事+新闻）、inventory库存、store店铺、profile我、list列表、detail详情、search搜索、login登录、register注册、news_detail资讯详情 | Tencent Hunyuan Hy

2026-12-10 13:50 | 编写后台管理页面：admin/index仪表盘（3个图表由真实接口数据驱动，Canvas/SVG原生绘制）、items/news/users/categories四个CRUD页面（列表+搜索+分页+增删改） | Tencent Hunyuan Hy

2026-12-10 13:51 | 使用浏览器验证：首页/列表/详情页/登录跳转后台/仪表盘/饰品管理/发现页均正常渲染，修复分类图片路径404与后台图标路径404问题；测试CRUD新增/修改/删除/搜索全流程通过 | Tencent Hunyuan Hy

2026-12-10 13:52 | 补充编写 README.md、backend/zbx_interface.md（全部接口含请求响应示例）、backend/zbx_database.md（全部SQL按执行顺序）、更新 zbx_init.sql 与数据库文档一致 | Tencent Hunyuan Hy

2026-12-10 13:53 | 最终自查：文件头注释全覆盖、命名zbx_前缀、无CDN链接、detail页不在index入口、记录文件追加写入、Git初始化与提交 | Tencent Hunyuan Hy
