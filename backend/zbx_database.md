# 数据库文档（追加写入，禁止覆盖）

姓名：zhangboxin | 学号：24001010910 | 数据库：zbx_buff（MySQL 8.0，utf8mb4）

说明：本文件按执行顺序记录全部建表与测试数据 SQL，仅凭本文件即可在新机器完整重建数据库。凭据存放于 backend/.env。

---

## 2026-12-10 13:43 初次建库建表与数据插入

以下 SQL 按执行顺序与 backend/zbx_init.sql 一致：

```sql
CREATE DATABASE IF NOT EXISTS zbx_buff DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE zbx_buff;

-- 1. 用户表
CREATE TABLE zbx_user (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_username VARCHAR(50) NOT NULL UNIQUE COMMENT '登录用户名',
  zbx_password VARCHAR(64) NOT NULL COMMENT 'MD5加密密码',
  zbx_nickname VARCHAR(50), zbx_avatar VARCHAR(255),
  zbx_role TINYINT DEFAULT 0 COMMENT '0普通用户 1管理员',
  zbx_balance DECIMAL(10,2) DEFAULT 0.00, zbx_level INT DEFAULT 1,
  zbx_steam_id VARCHAR(50), zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_user (zbx_username,zbx_password,zbx_nickname,zbx_avatar,zbx_role,zbx_balance,zbx_level,zbx_steam_id) VALUES
('admin','0192023a7bbd73250516f069df18b500','BUFF管理员','/images/avatar1.svg',1,9999.00,10,'STEAM_0:1:00000001'),
('player01','e10adc3949ba59abbe56e057f20f883e','U51816501665','/images/avatar2.svg',0,0.50,3,'STEAM_0:1:51816501'),
('player02','e10adc3949ba59abbe56e057f20f883e','闪电侠','/images/avatar3.svg',0,1250.00,5,'STEAM_0:1:51816502'),
('player03','16d7a4fca7442dda3ad93c9a726597e4','老枪收集者','/images/avatar4.svg',0,320.80,7,'STEAM_0:1:51816503'),
('player04','d6b0ab7f1c8ab8f514db9a6d85de160a','CSGO萌新','/images/avatar5.svg',0,88.00,1,'STEAM_0:1:51816504'),
('player05','8b80ac52fdf755fcfb6c03cc2f7af894','印花控','/images/avatar6.svg',0,450.00,4,'STEAM_0:1:51816505'),
('player06','e10adc3949ba59abbe56e057f20f883e','蝴蝶刀大佬','/images/avatar7.svg',0,12000.00,9,'STEAM_0:1:51816506'),
('player07','16d7a4fca7442dda3ad93c9a726597e4','赛博朋克','/images/avatar8.svg',0,66.66,2,'STEAM_0:1:51816507');

-- 2. 分类表
CREATE TABLE zbx_category (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT, zbx_name VARCHAR(50) NOT NULL,
  zbx_icon VARCHAR(100), zbx_color VARCHAR(20), zbx_sort INT DEFAULT 0,
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_category (zbx_name,zbx_icon,zbx_color,zbx_sort) VALUES
('印花搜枪','zbx-icon-sticker','#b05c5c',1),('类型筛选','zbx-icon-filter','#5a9e6f',2),
('收藏品总览','zbx-icon-collection','#4a6fa5',3),('新加坡Major','zbx-icon-major','#c47b7b',4),
('步枪','zbx-icon-rifle','#5a7fa5',5),('手枪','zbx-icon-pistol','#a07a5a',6),
('冲锋枪','zbx-icon-smg','#7a5aa0',7),('狙击枪','zbx-icon-sniper','#5aa0a0',8),
('匕首','zbx-icon-knife','#a05a7a',9),('手套','zbx-icon-glove','#7aa05a',10);

-- 3. 饰品表
CREATE TABLE zbx_item (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT, zbx_name VARCHAR(120) NOT NULL,
  zbx_category_id INT NOT NULL, zbx_wear VARCHAR(30), zbx_price DECIMAL(10,2) NOT NULL,
  zbx_image VARCHAR(255), zbx_rarity VARCHAR(20), zbx_stattrak TINYINT DEFAULT 0,
  zbx_float DECIMAL(8,6), zbx_stock INT DEFAULT 1, zbx_sales INT DEFAULT 0,
  zbx_description TEXT, zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_item (zbx_name,zbx_category_id,zbx_wear,zbx_price,zbx_image,zbx_rarity,zbx_stattrak,zbx_float,zbx_stock,zbx_sales,zbx_description) VALUES
('AK-47 | 新红浪潮 (略有磨损)',5,'略有磨损',174.00,'/images/skin-ak47-red.svg','保密',0,0.131452,3,28,'红色浪潮席卷枪身，经典AK-47皮肤'),
('印花 | NiKo | 2024年上海锦标赛',1,'全新',0.52,'/images/skin-sticker-niko.svg','印花',0,0.000000,99,1250,'2024上海Major NiKo亲签印花'),
('XM1014 (StatTrak™) | 知更鸟 (战痕累累)',8,'战痕累累',0.34,'/images/skin-xm1014.svg','消费级',1,0.618513,12,86,'StatTrak暗金霰弹枪'),
('格洛克 18 型 (StatTrak™) | 冬 (久经沙场)',6,'久经沙场',0.93,'/images/skin-glock.svg','工业级',1,0.232017,8,203,'StatTrak暗金格洛克'),
('Tec-9 | 多变迷彩 (战痕累累)',6,'战痕累累',0.11,'/images/skin-tec9.svg','消费级',0,0.480021,25,456,'多变迷彩涂装'),
('SCAR-20 | 暗夜死鸡 (略有磨损)',8,'略有磨损',0.51,'/images/skin-scar20.svg','工业级',0,0.070349,7,94,'暗夜死鸡独特涂装'),
('MAC-10 | 坐牢 (战痕累累)',7,'战痕累累',0.30,'/images/skin-mac10.svg','消费级',0,0.850000,15,312,'坐牢主题涂装'),
('M4A4 | 炽烈之炎 (崭新出厂)',5,'崭新出厂',3750.00,'/images/skin-m4a4-fire.svg','隐秘',0,0.012345,1,12,'M4A4隐秘级皮肤'),
('AK-47 | 火神 (崭新出厂)',5,'崭新出厂',2480.00,'/images/skin-ak47-fire.svg','隐秘',0,0.023456,2,23,'AK-47火神收藏级'),
('蝴蝶刀 | 伽玛多普勒 (崭新出厂)',9,'崭新出厂',15780.00,'/images/skin-butterfly.svg','隐秘',0,0.001234,1,5,'蝴蝶刀顶级奢侈品'),
('AWP | 二西莫夫 (久经沙场)',8,'久经沙场',4488.00,'/images/skin-awp-asimov.svg','保密',0,0.234000,2,41,'AWP经典白橙配色'),
('血猎手套 | 运动手套 (久经沙场)',10,'久经沙场',15200.00,'/images/skin-glove-blood.svg','隐秘',0,0.187000,1,8,'血猎手套'),
('USP-S | 火焰黑 (略有磨损)',6,'略有磨损',680.00,'/images/skin-usps.svg','保密',0,0.145000,4,67,'消音手枪经典皮肤'),
('沙漠之鹰 | 印花集 (崭新出厂)',6,'崭新出厂',1280.00,'/images/skin-deagle.svg','保密',0,0.008900,3,55,'沙鹰印花集'),
('MP9 | 新星 (久经沙场)',7,'久经沙场',156.00,'/images/skin-mp9.svg','Mil-Spec',0,0.340000,9,178,'MP9新星涂装'),
('M4A1-S | 蓝色 (战痕累累)',5,'战痕累累',88.00,'/images/skin-m4a1s.svg','工业级',0,0.780000,6,290,'M4A1-S消音步枪蓝色涂装');

-- 4. 资讯表
CREATE TABLE zbx_news (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT, zbx_title VARCHAR(200) NOT NULL,
  zbx_summary VARCHAR(300), zbx_content TEXT, zbx_image VARCHAR(255),
  zbx_category VARCHAR(30), zbx_author VARCHAR(50),
  zbx_views INT DEFAULT 0, zbx_likes INT DEFAULT 0,
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_news (zbx_title,zbx_summary,zbx_content,zbx_image,zbx_category,zbx_author,zbx_views,zbx_likes) VALUES
('BUFF防骗指南：近期诈骗案例解析','近期出现多起冒充客服诈骗案例','提醒玩家提高警惕保护账号安全','/images/news-antifraud.svg','专栏','BUFF安全中心',1200,18),
('PARIVISION因预算不足未能买断K27选手xeedo','电竞转会动态','预算不足未能完成买断','/images/news-parivision.svg','赛事','电竞记者',890,4),
('Inner Circle重新启用jR出任主教练','教练变动消息','Inner Circle启用jR出任主教练','/images/news-innercircle.svg','赛事','电竞记者',756,21),
('OD继续吐槽zonic','OD吐槽zonic执教水平','OD采访后再度发表言论','/images/news-od.svg','话题','转载BOT',2100,36),
('新加坡Major赛事前瞻','Major赛事即将开打','全球强队汇聚新加坡','/images/news-major.svg','赛事','BUFF编辑部',3300,52),
('CS2更新：反作弊系统升级','VAC系统全面升级','新增硬件封禁与行为分析','/images/news-vac.svg','话题','V社官方',4500,88),
('玩家秀：我的十年CS收藏之路','老玩家分享收藏历程','从沙鹰到蝴蝶刀的十年','/images/news-collection.svg','玩家秀','老枪收集者',620,15),
('视频：Tec-9多变迷彩实战评测','UP主实测皮肤','性价比极高入门首选','/images/news-tec9.svg','视频','饰品测评君',980,27),
('专栏：如何判断饰品磨损值','解析磨损机制','五个磨损等级外观差异','/images/news-float.svg','专栏','饰品百科',1500,41),
('BUFF每周市场报告：印花板块走强','印花交易量增长23%','Major相关印花涨幅明显','/images/news-market.svg','专栏','BUFF数据中心',1100,19);

-- 5. 订单表
CREATE TABLE zbx_order (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT, zbx_order_no VARCHAR(50) NOT NULL UNIQUE,
  zbx_user_id INT NOT NULL, zbx_item_id INT NOT NULL, zbx_price DECIMAL(10,2) NOT NULL,
  zbx_status VARCHAR(20) DEFAULT '待发货', zbx_type VARCHAR(20) DEFAULT '购买',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_order (zbx_order_no,zbx_user_id,zbx_item_id,zbx_price,zbx_status,zbx_type) VALUES
('BUF20261201000001',1,1,174.00,'已完成','购买'),('BUF20261201000002',2,3,0.34,'待发货','购买'),
('BUF20261201000003',3,8,3750.00,'已完成','购买'),('BUF20261201000004',4,11,4488.00,'交易中','购买'),
('BUF20261201000005',5,2,0.52,'已完成','购买'),('BUF20261201000006',6,10,15780.00,'已完成','购买'),
('BUF20261201000007',7,4,0.93,'待发货','购买'),('BUF20261201000008',8,12,15200.00,'交易中','购买'),
('BUF20261201000009',2,15,156.00,'已完成','出售'),('BUF20261201000010',3,5,0.11,'已完成','购买');

-- 6. 收藏表
CREATE TABLE zbx_favorite (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT, zbx_user_id INT NOT NULL, zbx_item_id INT NOT NULL,
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY zbx_uk_user_item (zbx_user_id,zbx_item_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_favorite (zbx_user_id,zbx_item_id) VALUES
(2,1),(2,8),(2,10),(3,11),(3,12),(4,2),(5,9),(6,10),(7,13),(8,14);
```

验证结果：zbx_user 8条、zbx_category 10条、zbx_item 16条、zbx_news 10条、zbx_order 10条、zbx_favorite 10条，每表均≥8条真实业务测试数据。

---

## 2026-12-14 饰品图片替换为真实皮肤图片

将 zbx_item 表的饰品图片由自绘 SVG 替换为真实 CS 饰品 PNG（已下载至 frontend/images/ 本地目录，对应初始化脚本 zbx_init.sql 同步更新）。

```sql
USE zbx_buff;
UPDATE zbx_item SET zbx_image = REPLACE(zbx_image, '.svg', '.png') WHERE zbx_image LIKE '/images/skin-%.svg';
```

影响行数：16（zbx_id 1~16 全部饰品记录）。分类图 cat-sticker/cat-filter/cat-collection/cat-major 为前端 index.html 静态引用，同步替换为 .png。

---

## 2026-12-14 新增新加坡Major印花商品数据

首页四宫格"新加坡Major"（zbx_category_id=4）点击后进入饰品市场列表页，补充 10 条 Singapore 2026 印花商品（真实贴纸 PNG 已下载至 frontend/images/，zbx_init.sql 同步追加）。

```sql
USE zbx_buff;
INSERT INTO zbx_item (zbx_name,zbx_category_id,zbx_wear,zbx_price,zbx_image,zbx_rarity,zbx_stattrak,zbx_float,zbx_stock,zbx_sales,zbx_description) VALUES
('印花 | tN1R (Foil) | Singapore 2026',4,'',11.79,'/images/skin-sg-tn1r-foil.png','卓越',0,0.000000,10,326,'2026新加坡Major tN1R闪亮印花，赛事纪念收藏'),
('印花 | KSCERATO (Foil) | Singapore 2026',4,'',11.00,'/images/skin-sg-kscerato-foil.png','卓越',0,0.000000,59,512,'2026新加坡Major KSCERATO闪亮印花，巴西枪男签名'),
('印花 | karrigan (Foil) | Singapore 2026',4,'',13.97,'/images/skin-sg-karrigan-foil.png','卓越',0,0.000000,17,418,'2026新加坡Major karrigan闪亮印花，传奇指挥签名'),
('印花 | dem0n (Foil) | Singapore 2026',4,'',8.99,'/images/skin-sg-dem0n-foil.png','卓越',0,0.000000,58,265,'2026新加坡Major dem0n闪亮印花，新秀选手签名'),
('印花 | tN1R | Singapore 2026',4,'',2.24,'/images/skin-sg-tn1r.png','高级',0,0.000000,46,890,'2026新加坡Major tN1R普通印花，入门收藏首选'),
('印花 | Team Spirit (Foil) | Singapore 2026',4,'',6.88,'/images/skin-sg-spirit-foil.png','卓越',0,0.000000,76,634,'2026新加坡Major Team Spirit闪亮队标印花，绿龙战队'),
('印花 | Nemiga (Foil) | Singapore 2026',4,'',9.50,'/images/skin-sg-nemiga-foil.png','卓越',0,0.000000,33,187,'2026新加坡Major Nemiga闪亮队标印花'),
('印花 | karrigan | Singapore 2026',4,'',1.85,'/images/skin-sg-karrigan.png','高级',0,0.000000,64,1024,'2026新加坡Major karrigan普通印花'),
('印花 | Team Spirit | Singapore 2026',4,'',1.66,'/images/skin-sg-spirit.png','高级',0,0.000000,88,956,'2026新加坡Major Team Spirit普通队标印花'),
('印花 | Nemiga | Singapore 2026',4,'',1.32,'/images/skin-sg-nemiga.png','高级',0,0.000000,47,452,'2026新加坡Major Nemiga普通队标印花');
```

执行结果：插入 10 行，实际 zbx_id 为 19~28（17/18 为此前测试数据占用）。zbx_wear 为空表示贴纸无磨损，列表页标签回退显示稀有度（卓越/高级）。

---

## 2026-12-14 新增收藏品总览高端枪械数据

首页四宫格"收藏品总览"（zbx_category_id=3）点击后进入饰品市场列表页，补充 10 件真实收藏品系列皮肤（龙狙/咆哮/火蛇/美杜莎/波塞冬/永恒之枪/骑士/伊卡洛斯/猎户/炽烈之焰，PNG 已下载至 frontend/images/，zbx_init.sql 同步追加）。

```sql
USE zbx_buff;
INSERT INTO zbx_item (zbx_name,zbx_category_id,zbx_wear,zbx_price,zbx_image,zbx_rarity,zbx_stattrak,zbx_float,zbx_stock,zbx_sales,zbx_description) VALUES
('AWP | 巨龙传说 (久经沙场)',3,'久经沙场',28999.00,'/images/skin-col-dlore.png','隐秘',0,0.265432,1,2,'古堡激战收藏品，龙狙，CS最传奇皮肤之一'),
('M4A4 | 咆哮 (久经沙场)',3,'久经沙场',26500.00,'/images/skin-col-howl.png','隐秘',0,0.298765,1,3,'猎杀者收藏品，咆哮，因侵权绝版的狼头涂装'),
('AK-47 | 火蛇 (略有磨损)',3,'略有磨损',3980.00,'/images/skin-col-fireserpent.png','隐秘',0,0.112345,2,15,'英勇收藏品，火蛇，绿色蛇纹经典AK皮肤'),
('AWP | 美杜莎 (久经沙场)',3,'久经沙场',8900.00,'/images/skin-col-medusa.png','隐秘',0,0.234567,1,6,'神魔收藏品，美杜莎，蛇发女妖冷艳涂装'),
('M4A4 | 波塞冬 (崭新出厂)',3,'崭新出厂',6800.00,'/images/skin-col-poseidon.png','隐秘',0,0.023456,1,9,'神魔收藏品，波塞冬，海神三叉戟主题'),
('AWP | 永恒之枪 (久经沙场)',3,'久经沙场',21500.00,'/images/skin-col-gungnir.png','隐秘',0,0.287654,1,4,'挪威人收藏品，永恒之枪冈格尼尔，北欧神话涂装'),
('M4A1-S | 骑士 (崭新出厂)',3,'崭新出厂',3200.00,'/images/skin-col-knight.png','隐秘',0,0.012345,2,18,'圣马克镇收藏品，骑士，黑金中世纪铠甲风'),
('M4A1-S | 伊卡洛斯的陨落 (崭新出厂)',3,'崭新出厂',1450.00,'/images/skin-col-icarus.png','隐秘',0,0.034567,3,42,'神魔收藏品，伊卡洛斯，太阳神话题材涂装'),
('USP-S | 猎户 (崭新出厂)',3,'崭新出厂',320.00,'/images/skin-col-orion.png','保密',0,0.045678,5,96,'猎杀者收藏品，猎户，橙黑星空主题手枪'),
('沙漠之鹰 | 炽烈之焰 (崭新出厂)',3,'崭新出厂',780.00,'/images/skin-col-blaze.png','保密',0,0.008765,4,73,'炙热沙城收藏品，炽烈之焰，火焰涂装沙鹰');
```

执行结果：插入 10 行，实际 zbx_id 为 29~38。

---

## 2026-12-14 发现页社区化：资讯表加字段与新帖子

发现页还原真实 BUFF 社区帖子流（头像/昵称/等级/评论数/点赞），zbx_news 表新增 zbx_avatar、zbx_comments 两列，并新增 2 条新加坡Major玩家秀帖子（zbx_init.sql 已同步表结构与数据）。

```sql
USE zbx_buff;
ALTER TABLE zbx_news
  ADD COLUMN zbx_avatar VARCHAR(255) COMMENT '作者头像' AFTER zbx_author,
  ADD COLUMN zbx_comments INT DEFAULT 0 COMMENT '评论数' AFTER zbx_likes;

UPDATE zbx_news SET zbx_avatar = CASE zbx_author
  WHEN 'BUFF安全中心' THEN '/images/avatar1.svg'
  WHEN '电竞观察员' THEN '/images/avatar3.svg'
  WHEN 'CS2资讯' THEN '/images/avatar4.svg'
  WHEN '转载BOT' THEN '/images/avatar5.svg'
  WHEN 'BUFF运营' THEN '/images/avatar6.svg'
  WHEN 'V社官方' THEN '/images/avatar7.svg'
  WHEN '老枪收集者' THEN '/images/avatar4.svg'
  WHEN '饰品测评君' THEN '/images/avatar8.svg'
  WHEN '饰品百科' THEN '/images/avatar2.svg'
  ELSE '/images/avatar1.svg' END,
  zbx_comments = ROUND(zbx_likes * 0.55);

INSERT INTO zbx_news (zbx_title,zbx_summary,zbx_content,zbx_image,zbx_category,zbx_author,zbx_avatar,zbx_views,zbx_likes,zbx_comments) VALUES
('【新加坡Major战队数据】黑豹夺冠新加坡Major除了黑闪和卡神稳定carry外，教父在个人火力上也是有正面贡献','整个第三阶段教父打出了79火力值，1.07Rating的钢枪指挥数据，谁能想到一个35岁老头能打出这种数据。NAVI全队看起来很平均，但是缺少了一个曾经的核心火力点，决赛的发挥证明了团队协作的重要性。','黑豹FURIA在新加坡Major总决赛3:1战胜NAVI夺冠。整个第三阶段教父FalleN打出了79火力值、1.07Rating的钢枪指挥数据，作为一名35岁的老将指挥，这样的个人火力贡献令人惊叹。makazze以69火力值成为队内第二输出点。NAVI全队数据看起来很平均，但缺少一个能够在关键时刻站出来的核心火力点，这也是他们决赛失利的重要原因。','/images/news-major-data.svg','玩家秀','Bu33','/images/avatar3.svg',2360,24,16),
('【Major观赛日记】决赛现场的氛围太燃了，黑豹粉丝太幸福','从小组赛一路追到决赛，教父的每一次残局都让人热血沸腾。分享一下现场拍到的奖杯和应援，明年Major继续冲！','从小组赛一路追到决赛，见证黑豹FURIA捧起新加坡Major冠军奖杯。教父FalleN的每一次残局都让人热血沸腾，karrigan虽然没能带队走到最后，但这位传奇指挥的表现依然值得尊敬。分享现场拍到的奖杯和应援照片，明年Major继续冲！','/images/news-major.svg','玩家秀','治疗型高松灯','/images/avatar6.svg',1890,42,18);
```

执行结果：ALTER 成功（2 列），UPDATE 10 行，INSERT 2 行（zbx_id 11、12）。另补齐此前缺失的 4 张新闻封面素材 news-collection/news-tec9/news-float/news-market.svg，新增 news-falcons.svg 轮播横幅与 news-major-data.svg 帖子数据图。
