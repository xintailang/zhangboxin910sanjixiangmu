# 接口文档（追加写入，禁止覆盖）

姓名：zhangboxin | 学号：24001010910 | 服务地址：http://localhost:8910

统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`，code=0 成功，非0失败（401未登录）。

---

## 1. 首页聚合数据
接口路径：/api/home | HTTP方法：GET | 请求参数：无
响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "categories": [{"zbx_id":1,"zbx_name":"印花搜枪"}], "hot": [{"zbx_id":1,"zbx_name":"AK-47 | 新红浪潮 (略有磨损)","zbx_price":174.00}], "latest": [], "news": [] } }
```
修改时间：2026-12-10 13:44

## 2. 分类列表
接口路径：/api/categories | HTTP方法：GET | 请求参数：无
响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "list": [{"zbx_id":1,"zbx_name":"印花搜枪","zbx_icon":"zbx-icon-sticker","zbx_color":"#b05c5c","zbx_sort":1}] } }
```
修改时间：2026-12-10 13:44

## 3. 饰品列表（分页+分类+排序）
接口路径：/api/items | HTTP方法：GET | 请求参数：page=1, size=12, category=5(可选), sort=price_asc|price_desc|hot|new|default
示例：/api/items?page=1&size=12&category=5&sort=hot
响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "list": [{"zbx_id":1,"zbx_name":"AK-47 | 新红浪潮 (略有磨损)","zbx_price":174.00,"zbx_wear":"略有磨损","zbx_image":"/images/skin-ak47-red.svg","zbx_category_name":"步枪","zbx_sales":28}], "total": 4, "page": 1, "size": 12 } }
```
修改时间：2026-12-10 13:44

## 4. 饰品详情（URL传参id）
接口路径：/api/items/:id | HTTP方法：GET | 请求参数：路径参数 id，示例 /api/items/1
响应格式：
```json
{ "code": 0, "msg": "ok", "data": { "detail": { "zbx_id":1,"zbx_name":"AK-47 | 新红浪潮","zbx_price":174.00,"zbx_float":0.131452, "zbx_description":"红色浪潮席卷枪身..." }, "related": [] } }
```
修改时间：2026-12-10 13:44

2026-12-10 13:45 追加：

## 5. 搜索饰品
接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例）| 修改时间
GET /api/items/search?kw=AK-47&page=1&size=12 | kw 关键词，page 页码 | `{ "code":0,"msg":"ok","data":{ "list":[{ "zbx_id":1,"zbx_name":"AK-47 | 新红浪潮" }],"total":2,"kw":"AK-47","page":1 } }` | 2026-12-10 13:45

## 6. 资讯列表
GET /api/news?category=赛事 | category可选 | { "code":0,"msg":"ok","data":{"list":[{ "zbx_id":1,"zbx_title":"BUFF防骗指南...","zbx_category":"专栏" }]} } | 2026-12-10 13:45

2026-12-10 13:45 追加：

## 7. 资讯详情
GET /api/news/:id | id路径参数 | { "code":0,"msg":"ok","data":{"detail":{"zbx_id":1,"zbx_title":"...","zbx_content":"...","zbx_views":100}} } | 2026-12-10 13:45

## 8. 用户注册
POST /api/register | body: {"username":"player08","password":"123456","nickname":"新玩家"} | { "code":0,"msg":"注册成功","data":{} }；用户名重复返回 code=409 | 2026-12-10 13:45

## 9. 用户登录
POST /api/login | body: {"username":"admin","password":"admin123"} | { "code":0,"msg":"登录成功","data":{"token":"eyJhbGci...","user":{"id":1,"username":"admin","role":1,"balance":9999}}} | 2026-12-10 13:45

## 10. 当前用户信息（需登录）
GET /api/profile | Header: Authorization: Bearer <token> | { "code":0,"msg":"ok","data":{"user":{"zbx_id":1,"zbx_username":"admin","zbx_balance":9999}}} | 2026-12-10 13:45

## 11. AI 智能推荐
POST /api/ai/recommend | body: {"category":5,"budget":5000} | { "code":0,"msg":"ok","data":{"list":[...],"message":"AI 已根据分类5与预算¥5000为你智能推荐..."}} | 2026-12-10 13:45

2026-12-10 13:46 追加：

## 12. 仪表盘统计（需管理员token）
GET /api/admin/stats | Header: Authorization | { "code":0,"data":{"overview":{"items":16,"users":8,"news":10,"orders":10},"category":[...],"price":[...],"trend":[...]}} | 2026-12-10 13:46

## 13~16. 后台饰品/资讯/用户/分类 CRUD（均需token）
- GET /api/admin/items?page=1&size=10&kw=关键词 → 列表+分页
- POST /api/admin/items → 新增
- PUT /api/admin/items/:id → 修改
- DELETE /api/admin/items/:id → 删除
（news/users/categories 同结构）| 2026-12-10 13:46

响应统一格式：{ "code": 0, "msg": "提示信息", "data": {...} }，code=0 成功，非 0 失败（401 未登录、404 不存在、500 服务器错误）
