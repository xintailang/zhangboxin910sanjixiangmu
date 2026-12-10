/**
 * 姓名：zhangboxin | 学号：24001010910 | 时间：2026-12-10 | 大模型：Tencent Hunyuan Hy
 * 网易BUFF模仿站 - 完整数据库建表与测试数据（按执行顺序）
 */
CREATE DATABASE IF NOT EXISTS zbx_buff DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE zbx_buff;

-- 1. 用户表
DROP TABLE IF EXISTS zbx_user;
CREATE TABLE zbx_user (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_username VARCHAR(50) NOT NULL UNIQUE COMMENT '登录用户名',
  zbx_password VARCHAR(64) NOT NULL COMMENT 'MD5加密密码',
  zbx_nickname VARCHAR(50) COMMENT '昵称',
  zbx_avatar VARCHAR(255) COMMENT '头像路径',
  zbx_role TINYINT DEFAULT 0 COMMENT '0普通用户 1管理员',
  zbx_balance DECIMAL(10,2) DEFAULT 0.00 COMMENT '资金余额',
  zbx_level INT DEFAULT 1 COMMENT '用户等级',
  zbx_steam_id VARCHAR(50) COMMENT 'Steam ID',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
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

-- 2. 商品分类表
DROP TABLE IF EXISTS zbx_category;
CREATE TABLE zbx_category (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_name VARCHAR(50) NOT NULL COMMENT '分类名称',
  zbx_icon VARCHAR(100) COMMENT '图标类名',
  zbx_color VARCHAR(20) COMMENT '主题色',
  zbx_sort INT DEFAULT 0 COMMENT '排序',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_category (zbx_name,zbx_icon,zbx_color,zbx_sort) VALUES
('印花搜枪','zbx-icon-sticker','#b05c5c',1),
('类型筛选','zbx-icon-filter','#5a9e6f',2),
('收藏品总览','zbx-icon-collection','#4a6fa5',3),
('新加坡Major','zbx-icon-major','#c47b7b',4),
('步枪','zbx-icon-rifle','#5a7fa5',5),
('手枪','zbx-icon-pistol','#a07a5a',6),
('冲锋枪','zbx-icon-smg','#7a5aa0',7),
('狙击枪','zbx-icon-sniper','#5aa0a0',8),
('匕首','zbx-icon-knife','#a05a7a',9),
('手套','zbx-icon-glove','#7aa05a',10);

-- 3. 饰品商品表
DROP TABLE IF EXISTS zbx_item;
CREATE TABLE zbx_item (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_name VARCHAR(120) NOT NULL COMMENT '饰品名称',
  zbx_category_id INT NOT NULL COMMENT '分类ID',
  zbx_wear VARCHAR(30) COMMENT '磨损等级',
  zbx_price DECIMAL(10,2) NOT NULL COMMENT '价格',
  zbx_image VARCHAR(255) COMMENT '图片路径',
  zbx_rarity VARCHAR(20) COMMENT '稀有度',
  zbx_stattrak TINYINT DEFAULT 0 COMMENT '是否暗金(StatTrak)',
  zbx_float DECIMAL(8,6) COMMENT '磨损值',
  zbx_stock INT DEFAULT 1 COMMENT '库存数量',
  zbx_sales INT DEFAULT 0 COMMENT '成交数',
  zbx_description TEXT COMMENT '描述',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_item (zbx_name,zbx_category_id,zbx_wear,zbx_price,zbx_image,zbx_rarity,zbx_stattrak,zbx_float,zbx_stock,zbx_sales,zbx_description) VALUES
('AK-47 | 新红浪潮 (略有磨损)',5,'略有磨损',174.00,'/images/skin-ak47-red.svg','保密',0,0.131452,3,28,'红色浪潮席卷枪身，经典AK-47皮肤，略有磨损收藏首选'),
('印花 | NiKo | 2024年上海锦标赛',1,'全新',0.52,'/images/skin-sticker-niko.svg','印花',0,0.000000,99,1250,'2024上海Major NiKo亲签印花，纪念收藏'),
('XM1014 (StatTrak™) | 知更鸟 (战痕累累)',8,'战痕累累',0.34,'/images/skin-xm1014.svg','消费级',1,0.618513,12,86,'StatTrak暗金霰弹枪，知更鸟涂装，战痕累累'),
('格洛克 18 型 (StatTrak™) | 冬 (久经沙场)',6,'久经沙场',0.93,'/images/skin-glock.svg','工业级',1,0.232017,8,203,' StatTrak暗金格洛克，冬季主题涂装'),
('Tec-9 | 多变迷彩 (战痕累累)',6,'战痕累累',0.11,'/images/skin-tec9.svg','消费级',0,0.480021,25,456,'多变迷彩涂装，经济实惠入门首选'),
('SCAR-20 | 暗夜死鸡 (略有磨损)',8,'略有磨损',0.51,'/images/skin-scar20.svg','工业级',0,0.070349,7,94,'暗夜死鸡独特涂装，略有磨损外观精良'),
('MAC-10 | 坐牢 (战痕累累)',7,'战痕累累',0.30,'/images/skin-mac10.svg','消费级',0,0.850000,15,312,'坐牢主题涂装，MAC-10经典皮肤'),
('M4A4 | 炽烈之炎 (崭新出厂)',5,'崭新出厂',3750.00,'/images/skin-m4a4-fire.svg','隐秘',0,0.012345,1,12,'M4A4隐秘级皮肤，炽烈之炎崭新出厂，投资佳品'),
('AK-47 | 火神 (崭新出厂)',5,'崭新出厂',2480.00,'/images/skin-ak47-fire.svg','隐秘',0,0.023456,2,23,'AK-47火神，崭新出厂收藏级'),
('蝴蝶刀 | 伽玛多普勒 (崭新出厂)',9,'崭新出厂',15780.00,'/images/skin-butterfly.svg','隐秘',0,0.001234,1,5,'蝴蝶刀伽玛多普勒，顶级奢侈品皮肤'),
('AWP | 二西莫夫 (久经沙场)',8,'久经沙场',4488.00,'/images/skin-awp-asimov.svg','保密',0,0.234000,2,41,'AWP二西莫夫经典白橙配色，久经沙场'),
('血猎手套 | 运动手套 (久经沙场)',10,'久经沙场',15200.00,'/images/skin-glove-blood.svg','隐秘',0,0.187000,1,8,'血猎手套，久经沙场色泽饱满'),
('USP-S | 火焰黑 (略有磨损)',6,'略有磨损',680.00,'/images/skin-usps.svg','保密',0,0.145000,4,67,'USP-S火焰黑，消音手枪经典皮肤'),
('沙漠之鹰 | 印花集 (崭新出厂)',6,'崭新出厂',1280.00,'/images/skin-deagle.svg','保密',0,0.008900,3,55,'沙鹰印花集，崭新出厂土豪金必备'),
('MP9 | 新星 (久经沙场)',7,'久经沙场',156.00,'/images/skin-mp9.svg',' Mil-Spec',0,0.340000,9,178,'MP9新星涂装，性价比冲锋枪'),
('M4A1-S | 蓝色 printed (战痕累累)',5,'战痕累累',88.00,'/images/skin-m4a1s.svg','工业级',0,0.780000,6,290,'M4A1-S消音步枪蓝色涂装，战痕累累');

-- 4. 新闻资讯表
DROP TABLE IF EXISTS zbx_news;
CREATE TABLE zbx_news (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_title VARCHAR(200) NOT NULL COMMENT '新闻标题',
  zbx_summary VARCHAR(300) COMMENT '摘要',
  zbx_content TEXT COMMENT '正文',
  zbx_image VARCHAR(255) COMMENT '封面图',
  zbx_category VARCHAR(30) COMMENT '分类：话题/视频/玩家秀/赛事/专栏',
  zbx_author VARCHAR(50) COMMENT '作者',
  zbx_views INT DEFAULT 0 COMMENT '浏览量',
  zbx_likes INT DEFAULT 0 COMMENT '点赞数',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_news (zbx_title,zbx_summary,zbx_content,zbx_image,zbx_category,zbx_author,zbx_views,zbx_likes) VALUES
('BUFF防骗指南：近期诈骗案例解析','近期出现多起冒充客服诈骗案例，BUFF提醒广大玩家提高警惕，保护账号安全。','近期我们接到多位用户反馈，有不法分子冒充BUFF客服，以"账号异常""交易冻结"为由诱导用户点击钓鱼链接。BUFF官方永远不会主动联系用户索要验证码或密码。请务必通过官方渠道登录，开启Steam令牌保护。','/images/news-antifraud.svg','专栏','BUFF安全中心',15820,892),
('PARIVISION因预算不足未能买断K27选手xeedo','据外媒报道，PARIVISION因预算问题未能完成对K27选手xeedo的买断，选手去向成谜。','知名电竞记者爆料，PARIVISION俱乐部由于本赛季预算超支，未能按照合同买断从K27租借来的明星选手xeedo。目前该选手已成为自由人，多支战队表示有意签约。','/images/news-parivision.svg','赛事','电竞观察员',8920,321),
('Inner Circle重新启用jR出任主教练','Inner Circle战队官宣重新启用jR担任主教练，带队冲击接下来的Major赛事。','Inner Circle官方微博发布公告，宣布重新启用资深教练jR出任主教练一职。jR曾带领多支战队打进Major正赛，经验丰富。粉丝对此次调整普遍持乐观态度。','/images/news-innercircle.svg','赛事','CS2资讯',7560,418),
('OD继续吐槽zonic：串猎鹰水平一流','OD在看完zonic采访后直言其教练水平不行，建议猎鹰直接签下自己当教练。','知名选手OD在直播中继续吐槽zonic，表示"OD不会放过任何一个串猎鹰的机会"。OD此前也多次发表zonic执教水平不行的言论，引发社区热议。','/images/news-od.svg','话题','转载BOT',12450,620),
('新加坡Major即将开赛，BUFF推出专属活动','随着新加坡Major临近，BUFF推出印花竞猜、观赛礼包等系列活动，玩家参与可获得丰厚奖励。','新加坡Major是2026年首场CS2顶级赛事，全球顶尖战队将齐聚狮城争夺冠军。BUFF平台同步推出Major专属活动，包括印花竞猜、观赛礼包、战队应援等，玩家参与即有机会获得稀有印花和饰品奖励。','/images/news-major.svg','赛事','BUFF运营',6320,285),
('CS2更新日志：反作弊系统全面升级','V社发布CS2最新更新，VAC反作弊系统全面升级，新增硬件封禁与行为分析功能。','Valve今日发布CS2更新公告，本次更新重点升级了VAC反作弊系统，新增硬件级别封禁机制和AI行为分析功能。官方表示此次更新将大幅减少作弊行为，为玩家营造更公平的游戏环境。','/images/news-vac.svg','话题','V社官方',9870,534),
('玩家秀：我的十年CS收藏之路','一位老玩家分享了自己十年来的CS饰品收藏历程，从第一把沙鹰到如今的顶级蝴蝶刀。','"从2016年入手第一把沙漠之鹰开始，CS饰品已经陪伴我走过十年。"这位ID为"老枪收集者"的玩家在社区分享了自己的收藏故事，从最初的几块钱印花到如今价值数万的蝴蝶刀，每一件饰品都承载着一段回忆。','/images/news-collection.svg','玩家秀','老枪收集者',5430,387),
('视频：Tec-9多变迷彩实战评测','UP主实测Tec-9多变迷彩皮肤，性价比极高，适合预算有限的玩家入手。','本期视频带来Tec-9多变迷彩的深度评测。作为消费级皮肤，其价格仅需0.11元，但迷彩涂装在不同光照下呈现丰富变化，是预算有限玩家的理想选择。视频中还对比了同价位其他皮肤的外观表现。','/images/news-tec9.svg','视频','饰品测评君',4210,198),
('专栏：如何判断饰品磨损值？一文看懂CSGO磨损机制','详细解析CSGO饰品磨损机制，帮助玩家理解磨损值与实际外观的关系。','很多玩家对饰品磨损值存在误解。本文详细解析了崭新出厂、略有磨损、久经沙场、破损不堪、战痕累累五个磨损等级的实际外观差异，以及不同饰品磨损值的最佳选购区间，帮助玩家做出明智的购买决策。','/images/news-float.svg','专栏','饰品百科',7850,462),
('BUFF每周市场报告：印花板块持续走强','本周BUFF平台印花板块交易量增长23%，Major相关印花涨幅明显。','根据BUFF平台最新数据，本周印花板块交易量环比增长23%，其中Major赛事相关印花涨幅最为明显，部分选手印花单周涨幅超过50%。分析师预计随着新加坡Major临近，印花板块仍将保持强势。','/images/news-market.svg','专栏','BUFF数据中心',6930,301);

-- 5. 订单交易表
DROP TABLE IF EXISTS zbx_order;
CREATE TABLE zbx_order (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_order_no VARCHAR(50) NOT NULL UNIQUE COMMENT '订单号',
  zbx_user_id INT NOT NULL COMMENT '用户ID',
  zbx_item_id INT NOT NULL COMMENT '饰品ID',
  zbx_price DECIMAL(10,2) NOT NULL COMMENT '成交价',
  zbx_status VARCHAR(20) DEFAULT '待发货' COMMENT '订单状态',
  zbx_type VARCHAR(20) DEFAULT '购买' COMMENT '购买/出售/租赁',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_order (zbx_order_no,zbx_user_id,zbx_item_id,zbx_price,zbx_status,zbx_type) VALUES
('BUF20261201000001',1,1,174.00,'已完成','购买'),
('BUF20261201000002',2,3,0.34,'待发货','购买'),
('BUF20261201000003',3,8,3750.00,'已完成','购买'),
('BUF20261201000004',4,11,4488.00,'交易中','购买'),
('BUF20261201000005',5,2,0.52,'已完成','购买'),
('BUF20261201000006',6,10,15780.00,'已完成','购买'),
('BUF20261201000007',7,4,0.93,'待发货','购买'),
('BUF20261201000008',8,12,15200.00,'交易中','购买'),
('BUF20261201000009',2,15,156.00,'已完成','出售'),
('BUF20261201000010',3,5,0.11,'已完成','购买');

-- 6. 收藏表
DROP TABLE IF EXISTS zbx_favorite;
CREATE TABLE zbx_favorite (
  zbx_id INT PRIMARY KEY AUTO_INCREMENT,
  zbx_user_id INT NOT NULL COMMENT '用户ID',
  zbx_item_id INT NOT NULL COMMENT '饰品ID',
  zbx_create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY zbx_uk_user_item (zbx_user_id,zbx_item_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO zbx_favorite (zbx_user_id,zbx_item_id) VALUES
(2,1),(2,8),(2,10),(3,11),(3,12),(4,2),(5,9),(6,10),(7,13),(8,14);
