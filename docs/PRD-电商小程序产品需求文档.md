# 电商小程序产品需求文档 (PRD)

## 📋 文档信息

| 项目名称 | 飞猪优选电商小程序 |
|---------|-----------------|
| 产品版本 | v1.0 |
| 文档版本 | v1.0 |
| 创建日期 | 2025-12-17 |
| 产品经理 | AI Product Manager |
| 目标平台 | 微信小程序 / H5 / App |

---

## 📱 产品概述

### 产品定位
飞猪优选是一款面向年轻消费群体的综合性电商小程序,专注于提供优质商品和便捷购物体验。通过精选商品、智能推荐和社交分享,打造新一代移动购物平台。

### 核心价值
- **用户价值**: 快速发现优质商品,享受便捷购物体验
- **商业价值**: 提高用户留存率,增加GMV和复购率
- **社交价值**: 通过分享裂变,降低获客成本

### 目标用户
- **主要用户**: 18-35岁年轻消费者
- **使用场景**: 碎片化时间购物、节日促销、好物分享
- **用户特征**: 追求品质、注重体验、喜欢分享

---

## 🎯 产品目标

### 业务目标
- DAU (日活跃用户): 10,000+ (3个月内)
- GMV (成交总额): 100万+ (首月)
- 用户留存率: 30天留存 > 40%
- 转化率: 访问-购买转化率 > 5%

### 用户目标
- 商品浏览时长: 平均 8 分钟/次
- 加购率: > 25%
- 复购率: > 30%
- 分享率: > 15%

---

## 🚀 迭代开发计划

### 迭代一:MVP核心功能 (2周)
**目标**: 完成基础电商流程,实现商品浏览到下单的完整链路

**功能范围**:
- ✅ 首页商品展示
- ✅ 商品分类
- ✅ 商品详情
- ✅ 购物车
- ✅ 个人中心
- ✅ 微信授权登录

### 迭代二:交易与订单 (2周)
**目标**: 完善交易流程,支持完整的订单管理

**功能范围**:
- ✅ 地址管理
- ✅ 订单确认
- ✅ 在线支付(模拟)
- ✅ 订单列表
- ✅ 订单详情
- ✅ 订单状态流转

### 迭代三:营销与社交 (2周)
**目标**: 增加营销玩法,提升用户活跃度和转化率

**功能范围**:
- ✅ 优惠券系统
- ✅ 限时秒杀
- ✅ 商品收藏
- ✅ 商品分享
- ✅ 积分系统
- ✅ 新人礼包

### 迭代四:体验优化 (1周)
**目标**: 优化用户体验,提升性能和交互

**功能范围**:
- ✅ 搜索功能
- ✅ 筛选排序
- ✅ 商品评价
- ✅ 消息通知
- ✅ 性能优化
- ✅ 数据埋点

---

## 📐 功能需求详细说明

## 迭代一:MVP核心功能

### 1.1 首页

**功能描述**:
首页是用户进入小程序的第一入口,需要展示轮播图、分类导航、推荐商品等核心内容。

**页面结构**:
```
┌─────────────────────────┐
│   搜索框                 │
├─────────────────────────┤
│   轮播Banner (3-5张)     │
├─────────────────────────┤
│   分类导航 (8个icon)     │
├─────────────────────────┤
│   秒杀专区              │
├─────────────────────────┤
│   推荐商品 (瀑布流)      │
└─────────────────────────┘
```

**Mock数据结构**:

```json
{
  "banners": [
    {
      "id": 1,
      "image": "https://picsum.photos/750/400?random=1",
      "title": "年终大促,全场5折起",
      "link": "/pages/activity/index?id=1",
      "sort": 1
    },
    {
      "id": 2,
      "image": "https://picsum.photos/750/400?random=2",
      "title": "新品首发,限时特惠",
      "link": "/pages/goods/detail?id=101",
      "sort": 2
    },
    {
      "id": 3,
      "image": "https://picsum.photos/750/400?random=3",
      "title": "品质生活,精选好物",
      "link": "/pages/category/index?id=5",
      "sort": 3
    }
  ],
  "categories": [
    {
      "id": 1,
      "name": "数码家电",
      "icon": "https://picsum.photos/100/100?random=11",
      "color": "#FF6B6B"
    },
    {
      "id": 2,
      "name": "服饰鞋包",
      "icon": "https://picsum.photos/100/100?random=12",
      "color": "#4ECDC4"
    },
    {
      "id": 3,
      "name": "美妆个护",
      "icon": "https://picsum.photos/100/100?random=13",
      "color": "#FFE66D"
    },
    {
      "id": 4,
      "name": "食品生鲜",
      "icon": "https://picsum.photos/100/100?random=14",
      "color": "#95E1D3"
    },
    {
      "id": 5,
      "name": "家居家纺",
      "icon": "https://picsum.photos/100/100?random=15",
      "color": "#F38181"
    },
    {
      "id": 6,
      "name": "运动户外",
      "icon": "https://picsum.photos/100/100?random=16",
      "color": "#AA96DA"
    },
    {
      "id": 7,
      "name": "母婴玩具",
      "icon": "https://picsum.photos/100/100?random=17",
      "color": "#FCBAD3"
    },
    {
      "id": 8,
      "name": "图书文娱",
      "icon": "https://picsum.photos/100/100?random=18",
      "color": "#A8D8EA"
    }
  ],
  "flashSale": {
    "title": "限时秒杀",
    "endTime": "2025-12-17 23:59:59",
    "products": [
      {
        "id": 1001,
        "name": "Apple AirPods Pro 2代",
        "image": "https://picsum.photos/300/300?random=101",
        "originalPrice": 1999,
        "salePrice": 1499,
        "stock": 50,
        "sold": 38
      },
      {
        "id": 1002,
        "name": "小米手环8 NFC版",
        "image": "https://picsum.photos/300/300?random=102",
        "originalPrice": 299,
        "salePrice": 199,
        "stock": 100,
        "sold": 67
      },
      {
        "id": 1003,
        "name": "戴森吹风机HD15",
        "image": "https://picsum.photos/300/300?random=103",
        "originalPrice": 2990,
        "salePrice": 2490,
        "stock": 30,
        "sold": 22
      }
    ]
  },
  "recommendProducts": [
    {
      "id": 101,
      "name": "iPhone 15 Pro Max 256GB",
      "image": "https://picsum.photos/300/300?random=201",
      "price": 9999,
      "originalPrice": 10999,
      "sales": 1234,
      "tags": ["热销", "新品"],
      "rating": 4.9,
      "commentCount": 567
    },
    {
      "id": 102,
      "name": "Nike Air Max 270 运动鞋",
      "image": "https://picsum.photos/300/300?random=202",
      "price": 899,
      "originalPrice": 1299,
      "sales": 856,
      "tags": ["限时特惠"],
      "rating": 4.7,
      "commentCount": 432
    },
    {
      "id": 103,
      "name": "雅诗兰黛小棕瓶精华液50ml",
      "image": "https://picsum.photos/300/300?random=203",
      "price": 680,
      "originalPrice": 880,
      "sales": 2341,
      "tags": ["爆款"],
      "rating": 4.8,
      "commentCount": 1205
    },
    {
      "id": 104,
      "name": "三只松鼠坚果大礼包1358g",
      "image": "https://picsum.photos/300/300?random=204",
      "price": 99.9,
      "originalPrice": 159.9,
      "sales": 5678,
      "tags": ["好评如潮"],
      "rating": 4.9,
      "commentCount": 3421
    },
    {
      "id": 105,
      "name": "无印良品纯棉四件套",
      "image": "https://picsum.photos/300/300?random=205",
      "price": 399,
      "originalPrice": 599,
      "sales": 445,
      "tags": ["精选"],
      "rating": 4.6,
      "commentCount": 234
    },
    {
      "id": 106,
      "name": "Keep 瑜伽垫 10mm加厚",
      "image": "https://picsum.photos/300/300?random=206",
      "price": 129,
      "originalPrice": 199,
      "sales": 789,
      "tags": ["运动必备"],
      "rating": 4.8,
      "commentCount": 567
    }
  ]
}
```

**交互说明**:
1. 轮播图自动播放,间隔3秒,支持手动滑动
2. 点击轮播图跳转到对应活动页或商品详情
3. 分类导航点击跳转到对应分类页
4. 秒杀商品展示倒计时,点击进入商品详情
5. 推荐商品使用瀑布流布局,下拉加载更多

**UI设计要求**:
- 使用 uView UI 的 `u-swiper` 组件实现轮播
- 使用 `u-grid` 组件实现分类导航
- 商品卡片使用 Tailwind CSS 的 card 样式
- 颜色主题:#ffd300 (黄色主题)

---

### 1.2 商品分类

**功能描述**:
左右分栏展示商品分类,左侧一级分类,右侧二级分类和商品列表。

**页面结构**:
```
┌──────┬──────────────────┐
│      │  二级分类         │
│ 一级 ├──────────────────┤
│ 分类 │                  │
│ 列表 │  商品列表(瀑布流) │
│      │                  │
└──────┴──────────────────┘
```

**Mock数据结构**:

```json
{
  "categories": [
    {
      "id": 1,
      "name": "数码家电",
      "icon": "https://picsum.photos/100/100?random=11",
      "children": [
        {
          "id": 11,
          "name": "手机通讯",
          "productCount": 156
        },
        {
          "id": 12,
          "name": "电脑办公",
          "productCount": 234
        },
        {
          "id": 13,
          "name": "家用电器",
          "productCount": 189
        },
        {
          "id": 14,
          "name": "摄影摄像",
          "productCount": 78
        },
        {
          "id": 15,
          "name": "智能设备",
          "productCount": 125
        }
      ]
    },
    {
      "id": 2,
      "name": "服饰鞋包",
      "icon": "https://picsum.photos/100/100?random=12",
      "children": [
        {
          "id": 21,
          "name": "女装",
          "productCount": 567
        },
        {
          "id": 22,
          "name": "男装",
          "productCount": 432
        },
        {
          "id": 23,
          "name": "运动鞋",
          "productCount": 345
        },
        {
          "id": 24,
          "name": "箱包皮具",
          "productCount": 234
        }
      ]
    }
  ],
  "products": [
    {
      "id": 201,
      "categoryId": 11,
      "name": "华为Mate 60 Pro 512GB",
      "image": "https://picsum.photos/300/300?random=301",
      "price": 6999,
      "originalPrice": 7999,
      "sales": 2345,
      "tags": ["5G", "鸿蒙"],
      "rating": 4.9
    },
    {
      "id": 202,
      "categoryId": 11,
      "name": "小米14 Ultra 16GB+1TB",
      "image": "https://picsum.photos/300/300?random=302",
      "price": 5999,
      "originalPrice": 6999,
      "sales": 1876,
      "tags": ["徕卡", "骁龙8Gen3"],
      "rating": 4.8
    }
  ]
}
```

**交互说明**:
1. 点击左侧一级分类,右侧展示对应二级分类和商品
2. 点击二级分类,筛选显示该分类商品
3. 支持下拉刷新,上拉加载更多

---

### 1.3 商品详情

**功能描述**:
展示商品完整信息,包括图片、价格、规格、评价等,支持加入购物车和立即购买。

**页面结构**:
```
┌─────────────────────────┐
│   商品轮播图             │
├─────────────────────────┤
│   价格 | 销量 | 分享     │
├─────────────────────────┤
│   商品名称               │
├─────────────────────────┤
│   优惠券 (可领取)        │
├─────────────────────────┤
│   规格选择 (SKU)         │
├─────────────────────────┤
│   商品详情图             │
├─────────────────────────┤
│   用户评价               │
└─────────────────────────┘
│ 加入购物车 | 立即购买    │
└─────────────────────────┘
```

**Mock数据结构**:

```json
{
  "product": {
    "id": 101,
    "name": "iPhone 15 Pro Max 256GB 深空黑色",
    "subtitle": "A17 Pro芯片 | 钛金属边框 | 5倍光学变焦",
    "images": [
      "https://picsum.photos/750/750?random=401",
      "https://picsum.photos/750/750?random=402",
      "https://picsum.photos/750/750?random=403",
      "https://picsum.photos/750/750?random=404",
      "https://picsum.photos/750/750?random=405"
    ],
    "video": "https://www.w3school.com.cn/example/html5/mov_bbb.mp4",
    "price": 9999,
    "originalPrice": 10999,
    "vipPrice": 9799,
    "stock": 156,
    "sales": 1234,
    "rating": 4.9,
    "commentCount": 567,
    "freight": 0,
    "freightText": "包邮",
    "tags": ["官方正品", "顺丰速运", "7天无理由"],
    "coupons": [
      {
        "id": 1,
        "name": "满5000减200",
        "type": "满减",
        "condition": 5000,
        "amount": 200,
        "status": "可领取"
      },
      {
        "id": 2,
        "name": "新人专享9折",
        "type": "折扣",
        "discount": 0.9,
        "status": "已领取"
      }
    ],
    "skus": [
      {
        "name": "颜色",
        "values": [
          {
            "id": 1,
            "name": "深空黑色",
            "image": "https://picsum.photos/100/100?random=501"
          },
          {
            "id": 2,
            "name": "原色钛金属",
            "image": "https://picsum.photos/100/100?random=502"
          },
          {
            "id": 3,
            "name": "白色钛金属",
            "image": "https://picsum.photos/100/100?random=503"
          },
          {
            "id": 4,
            "name": "蓝色钛金属",
            "image": "https://picsum.photos/100/100?random=504"
          }
        ]
      },
      {
        "name": "容量",
        "values": [
          {
            "id": 5,
            "name": "256GB"
          },
          {
            "id": 6,
            "name": "512GB"
          },
          {
            "id": 7,
            "name": "1TB"
          }
        ]
      },
      {
        "name": "版本",
        "values": [
          {
            "id": 8,
            "name": "国行"
          },
          {
            "id": 9,
            "name": "港版"
          }
        ]
      }
    ],
    "skuCombinations": [
      {
        "skuIds": [1, 5, 8],
        "price": 9999,
        "stock": 50,
        "image": "https://picsum.photos/750/750?random=401"
      },
      {
        "skuIds": [1, 6, 8],
        "price": 11999,
        "stock": 30,
        "image": "https://picsum.photos/750/750?random=401"
      },
      {
        "skuIds": [2, 5, 9],
        "price": 9599,
        "stock": 20,
        "image": "https://picsum.photos/750/750?random=402"
      }
    ],
    "detailImages": [
      "https://picsum.photos/750/1000?random=601",
      "https://picsum.photos/750/1000?random=602",
      "https://picsum.photos/750/1000?random=603",
      "https://picsum.photos/750/1000?random=604"
    ],
    "params": [
      {
        "name": "品牌",
        "value": "Apple"
      },
      {
        "name": "型号",
        "value": "iPhone 15 Pro Max"
      },
      {
        "name": "上市时间",
        "value": "2023年9月"
      },
      {
        "name": "屏幕尺寸",
        "value": "6.7英寸"
      },
      {
        "name": "分辨率",
        "value": "2796 x 1290"
      },
      {
        "name": "处理器",
        "value": "A17 Pro"
      },
      {
        "name": "后置摄像头",
        "value": "4800万主摄 + 1200万超广角 + 1200万长焦"
      },
      {
        "name": "电池容量",
        "value": "4422mAh"
      }
    ],
    "comments": [
      {
        "id": 1,
        "userId": 1001,
        "userName": "张**",
        "avatar": "https://picsum.photos/100/100?random=701",
        "rating": 5,
        "content": "手机非常好用,拍照效果惊艳,A17 Pro芯片性能强劲,玩游戏很流畅。钛金属边框质感一流,值得购买!",
        "images": [
          "https://picsum.photos/200/200?random=801",
          "https://picsum.photos/200/200?random=802",
          "https://picsum.photos/200/200?random=803"
        ],
        "sku": "深空黑色 256GB 国行",
        "createTime": "2025-12-10 14:32:15",
        "likeCount": 128
      },
      {
        "id": 2,
        "userId": 1002,
        "userName": "李**",
        "avatar": "https://picsum.photos/100/100?random=702",
        "rating": 5,
        "content": "物流很快,包装完好。5倍光学变焦真的很实用,拍远处的景物也很清晰。续航表现不错,重度使用一天没问题。",
        "images": [
          "https://picsum.photos/200/200?random=804"
        ],
        "sku": "蓝色钛金属 512GB 国行",
        "createTime": "2025-12-08 09:18:42",
        "likeCount": 86
      },
      {
        "id": 3,
        "userId": 1003,
        "userName": "王**",
        "avatar": "https://picsum.photos/100/100?random=703",
        "rating": 4,
        "content": "整体很满意,就是价格有点贵。不过品质确实好,系统流畅,拍照专业。希望后续能有更多优惠活动。",
        "images": [],
        "sku": "原色钛金属 256GB 国行",
        "createTime": "2025-12-05 16:45:23",
        "likeCount": 52
      }
    ]
  },
  "recommendProducts": [
    {
      "id": 102,
      "name": "Apple 原装20W快充充电器",
      "image": "https://picsum.photos/300/300?random=901",
      "price": 145,
      "sales": 3456
    },
    {
      "id": 103,
      "name": "iPhone 15 Pro Max 手机壳",
      "image": "https://picsum.photos/300/300?random=902",
      "price": 199,
      "sales": 2341
    }
  ]
}
```

**交互说明**:
1. 图片支持缩放预览
2. 点击优惠券可领取(需登录)
3. 选择SKU后显示对应价格和库存
4. 加入购物车成功后弹窗提示
5. 立即购买跳转到订单确认页
6. 评价图片点击可放大查看
7. 支持评价点赞

**UI设计要求**:
- 使用 `u-swiper` 展示商品轮播
- 使用 `u-button` 底部操作按钮
- SKU选择使用 `u-radio` 和弹窗组件
- 评价列表使用 Tailwind CSS 卡片样式

---

### 1.4 购物车

**功能描述**:
管理已加入购物车的商品,支持数量修改、删除、全选、结算等操作。

**页面结构**:
```
┌─────────────────────────┐
│ 全选 | 店铺名称          │
├─────────────────────────┤
│ ☑️ [图] 商品信息        │
│     规格 | 价格 | 数量   │
├─────────────────────────┤
│ ☑️ [图] 商品信息        │
│     规格 | 价格 | 数量   │
└─────────────────────────┘
│ 全选 | 合计:¥xxx | 结算 │
└─────────────────────────┘
```

**Mock数据结构**:

```json
{
  "cartItems": [
    {
      "id": 1,
      "productId": 101,
      "name": "iPhone 15 Pro Max 256GB",
      "image": "https://picsum.photos/200/200?random=1001",
      "sku": "深空黑色 256GB 国行",
      "price": 9999,
      "originalPrice": 10999,
      "quantity": 1,
      "stock": 156,
      "selected": true,
      "valid": true,
      "shopId": 1,
      "shopName": "Apple官方旗舰店"
    },
    {
      "id": 2,
      "productId": 102,
      "name": "Nike Air Max 270 运动鞋",
      "image": "https://picsum.photos/200/200?random=1002",
      "sku": "黑白配色 42码",
      "price": 899,
      "originalPrice": 1299,
      "quantity": 2,
      "stock": 50,
      "selected": true,
      "valid": true,
      "shopId": 2,
      "shopName": "Nike官方旗舰店"
    },
    {
      "id": 3,
      "productId": 103,
      "name": "雅诗兰黛小棕瓶精华液50ml",
      "image": "https://picsum.photos/200/200?random=1003",
      "sku": "50ml 修护精华",
      "price": 680,
      "originalPrice": 880,
      "quantity": 1,
      "stock": 0,
      "selected": false,
      "valid": false,
      "shopId": 3,
      "shopName": "雅诗兰黛官方旗舰店",
      "invalidReason": "库存不足"
    }
  ],
  "summary": {
    "totalCount": 4,
    "selectedCount": 3,
    "totalPrice": 11797,
    "totalDiscount": 2401,
    "payPrice": 11797
  }
}
```

**交互说明**:
1. 单选/全选商品,自动计算总价
2. 左滑商品显示删除按钮
3. 数量加减按钮,最小1件
4. 失效商品置灰显示,不可选中
5. 点击结算跳转订单确认页(需选中商品)
6. 空购物车展示推荐商品

**UI设计要求**:
- 使用 `u-checkbox` 实现选择
- 使用 `u-number-box` 实现数量调整
- 使用 `u-swipe-action` 实现左滑删除
- 底部固定操作栏使用 Tailwind CSS 固定定位

---

### 1.5 个人中心

**功能描述**:
展示用户信息、订单入口、常用功能等。

**页面结构**:
```
┌─────────────────────────┐
│ 头像 | 昵称 | 会员等级   │
├─────────────────────────┤
│ 我的订单 >               │
│ 待付款|待发货|待收货|售后│
├─────────────────────────┤
│ 我的优惠券 | 我的积分    │
├─────────────────────────┤
│ 收货地址 | 我的收藏     │
│ 联系客服 | 设置         │
└─────────────────────────┘
```

**Mock数据结构**:

```json
{
  "userInfo": {
    "id": 10001,
    "avatar": "https://picsum.photos/200/200?random=1101",
    "nickname": "飞猪用户_8888",
    "mobile": "138****8888",
    "vipLevel": "VIP3",
    "vipLevelName": "黄金会员",
    "points": 2580,
    "balance": 356.50,
    "coupons": 5
  },
  "orderStats": {
    "waitPay": 1,
    "waitDeliver": 2,
    "waitReceive": 3,
    "afterSale": 0
  },
  "menuList": [
    {
      "id": 1,
      "name": "收货地址",
      "icon": "map-pin-fill",
      "url": "/pages/address/list"
    },
    {
      "id": 2,
      "name": "我的收藏",
      "icon": "heart-fill",
      "url": "/pages/favorite/list"
    },
    {
      "id": 3,
      "name": "优惠券",
      "icon": "coupon-fill",
      "url": "/pages/coupon/list",
      "badge": 5
    },
    {
      "id": 4,
      "name": "积分商城",
      "icon": "gift-fill",
      "url": "/pages/points/index"
    },
    {
      "id": 5,
      "name": "联系客服",
      "icon": "chat-fill",
      "url": "/pages/service/index"
    },
    {
      "id": 6,
      "name": "设置",
      "icon": "setting-fill",
      "url": "/pages/setting/index"
    }
  ]
}
```

**交互说明**:
1. 未登录状态显示"点击登录"
2. 点击头像跳转个人信息编辑页
3. 订单状态点击跳转对应订单列表
4. 功能菜单点击跳转对应页面

---

### 1.6 微信授权登录

**功能描述**:
通过微信授权获取用户信息,实现快速登录。

**流程**:
1. 用户点击"微信授权登录"
2. 调用 `uni.getUserProfile` 获取用户信息
3. 调用 `uni.login` 获取code
4. 将code和用户信息发送到后端
5. 后端返回token和用户信息
6. 存储token,更新Vuex状态
7. 跳转到之前页面或首页

**Mock登录接口**:

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": 10001,
      "openid": "oABC123456789",
      "unionid": "uABC123456789",
      "nickname": "微信用户_8888",
      "avatar": "https://picsum.photos/200/200?random=1201",
      "mobile": "",
      "gender": 1,
      "city": "深圳",
      "province": "广东",
      "country": "中国",
      "vipLevel": "VIP1",
      "points": 0,
      "createTime": "2025-12-17 10:30:00"
    }
  }
}
```

---

## 迭代二:交易与订单

### 2.1 地址管理

**功能描述**:
管理收货地址,支持新增、编辑、删除、设置默认地址。

**Mock数据结构**:

```json
{
  "addressList": [
    {
      "id": 1,
      "name": "张三",
      "mobile": "13800138000",
      "province": "广东省",
      "city": "深圳市",
      "district": "南山区",
      "detail": "科技园南区深南大道10000号",
      "postalCode": "518000",
      "isDefault": true,
      "label": "家"
    },
    {
      "id": 2,
      "name": "李四",
      "mobile": "13900139000",
      "province": "广东省",
      "city": "深圳市",
      "district": "福田区",
      "detail": "华强北路1000号",
      "postalCode": "518000",
      "isDefault": false,
      "label": "公司"
    }
  ]
}
```

### 2.2 订单确认

**功能描述**:
确认订单信息,选择地址、支付方式、优惠券等,提交订单。

**Mock数据结构**:

```json
{
  "orderConfirm": {
    "address": {
      "id": 1,
      "name": "张三",
      "mobile": "13800138000",
      "fullAddress": "广东省深圳市南山区科技园南区深南大道10000号"
    },
    "products": [
      {
        "id": 101,
        "name": "iPhone 15 Pro Max 256GB",
        "image": "https://picsum.photos/200/200?random=1301",
        "sku": "深空黑色 256GB 国行",
        "price": 9999,
        "quantity": 1
      }
    ],
    "freight": 0,
    "freightText": "包邮",
    "availableCoupons": [
      {
        "id": 1,
        "name": "满5000减200",
        "condition": 5000,
        "amount": 200
      }
    ],
    "selectedCoupon": null,
    "points": 2580,
    "usePoints": 0,
    "pointsRate": 100,
    "remark": "",
    "summary": {
      "productPrice": 9999,
      "freight": 0,
      "couponDiscount": 0,
      "pointsDiscount": 0,
      "totalPrice": 9999
    }
  }
}
```

### 2.3 订单列表

**功能描述**:
展示用户的所有订单,支持按状态筛选、搜索、取消、删除等操作。

**订单状态**:
- 待付款 (waitPay)
- 待发货 (waitDeliver)
- 待收货 (waitReceive)
- 已完成 (completed)
- 已取消 (cancelled)
- 售后中 (afterSale)

**Mock数据结构**:

```json
{
  "orderList": [
    {
      "id": "202512170001",
      "orderNo": "FZ202512170001234567",
      "status": "waitPay",
      "statusText": "待付款",
      "createTime": "2025-12-17 10:30:00",
      "payDeadline": "2025-12-17 10:45:00",
      "products": [
        {
          "id": 101,
          "name": "iPhone 15 Pro Max 256GB",
          "image": "https://picsum.photos/200/200?random=1401",
          "sku": "深空黑色 256GB 国行",
          "price": 9999,
          "quantity": 1
        }
      ],
      "totalAmount": 9999,
      "freight": 0,
      "actualAmount": 9799,
      "buttons": ["取消订单", "立即支付"]
    },
    {
      "id": "202512160002",
      "orderNo": "FZ202512160002234567",
      "status": "waitDeliver",
      "statusText": "待发货",
      "createTime": "2025-12-16 15:20:00",
      "payTime": "2025-12-16 15:22:00",
      "products": [
        {
          "id": 102,
          "name": "Nike Air Max 270 运动鞋",
          "image": "https://picsum.photos/200/200?random=1402",
          "sku": "黑白配色 42码",
          "price": 899,
          "quantity": 2
        }
      ],
      "totalAmount": 1798,
      "freight": 0,
      "actualAmount": 1798,
      "buttons": ["提醒发货", "申请退款"]
    },
    {
      "id": "202512150003",
      "orderNo": "FZ202512150003234567",
      "status": "waitReceive",
      "statusText": "待收货",
      "createTime": "2025-12-15 09:10:00",
      "deliverTime": "2025-12-15 14:30:00",
      "products": [
        {
          "id": 103,
          "name": "雅诗兰黛小棕瓶精华液50ml",
          "image": "https://picsum.photos/200/200?random=1403",
          "sku": "50ml 修护精华",
          "price": 680,
          "quantity": 1
        }
      ],
      "totalAmount": 680,
      "freight": 0,
      "actualAmount": 680,
      "logistics": {
        "company": "顺丰速运",
        "trackingNo": "SF1234567890",
        "status": "运输中",
        "latestInfo": "您的快件已到达【深圳南山中转场】"
      },
      "buttons": ["查看物流", "确认收货"]
    },
    {
      "id": "202512140004",
      "orderNo": "FZ202512140004234567",
      "status": "completed",
      "statusText": "已完成",
      "createTime": "2025-12-10 16:40:00",
      "completeTime": "2025-12-14 10:20:00",
      "products": [
        {
          "id": 104,
          "name": "三只松鼠坚果大礼包1358g",
          "image": "https://picsum.photos/200/200?random=1404",
          "sku": "每日坚果混合装",
          "price": 99.9,
          "quantity": 1
        }
      ],
      "totalAmount": 99.9,
      "freight": 0,
      "actualAmount": 99.9,
      "buttons": ["删除订单", "再次购买", "评价"]
    }
  ]
}
```

### 2.4 订单详情

**功能描述**:
展示订单的完整信息,包括商品、地址、物流、支付信息等。

**Mock数据结构**:

```json
{
  "orderDetail": {
    "id": "202512150003",
    "orderNo": "FZ202512150003234567",
    "status": "waitReceive",
    "statusText": "待收货",
    "createTime": "2025-12-15 09:10:00",
    "payTime": "2025-12-15 09:12:00",
    "deliverTime": "2025-12-15 14:30:00",
    "address": {
      "name": "张三",
      "mobile": "13800138000",
      "fullAddress": "广东省深圳市南山区科技园南区深南大道10000号"
    },
    "products": [
      {
        "id": 103,
        "name": "雅诗兰黛小棕瓶精华液50ml",
        "image": "https://picsum.photos/200/200?random=1501",
        "sku": "50ml 修护精华",
        "price": 680,
        "quantity": 1
      }
    ],
    "logistics": {
      "company": "顺丰速运",
      "trackingNo": "SF1234567890",
      "phone": "95338",
      "status": "运输中",
      "traces": [
        {
          "time": "2025-12-16 08:30:00",
          "content": "您的快件已到达【深圳南山中转场】"
        },
        {
          "time": "2025-12-15 22:15:00",
          "content": "您的快件已发车"
        },
        {
          "time": "2025-12-15 14:30:00",
          "content": "您的快件已打包完成"
        },
        {
          "time": "2025-12-15 14:00:00",
          "content": "卖家已发货"
        }
      ]
    },
    "payment": {
      "method": "微信支付",
      "transactionId": "4200002024121500123456789",
      "payTime": "2025-12-15 09:12:00"
    },
    "priceDetail": {
      "productPrice": 680,
      "freight": 0,
      "couponDiscount": 0,
      "pointsDiscount": 0,
      "totalPrice": 680,
      "actualAmount": 680
    },
    "timeline": [
      {
        "time": "2025-12-15 14:30:00",
        "title": "商品已发货",
        "desc": "您的订单已由卖家发货"
      },
      {
        "time": "2025-12-15 09:12:00",
        "title": "支付成功",
        "desc": "订单支付成功,等待卖家发货"
      },
      {
        "time": "2025-12-15 09:10:00",
        "title": "提交订单",
        "desc": "您已成功提交订单"
      }
    ]
  }
}
```

---

## 迭代三:营销与社交

### 3.1 优惠券系统

**Mock数据结构**:

```json
{
  "couponList": [
    {
      "id": 1,
      "name": "新人专享券",
      "type": "满减",
      "condition": 99,
      "amount": 20,
      "startTime": "2025-12-01 00:00:00",
      "endTime": "2025-12-31 23:59:59",
      "status": "未领取",
      "scope": "全场通用",
      "limitCount": 1
    },
    {
      "id": 2,
      "name": "满5000减200",
      "type": "满减",
      "condition": 5000,
      "amount": 200,
      "startTime": "2025-12-01 00:00:00",
      "endTime": "2025-12-31 23:59:59",
      "status": "已领取",
      "scope": "数码家电",
      "limitCount": 1
    },
    {
      "id": 3,
      "name": "8折优惠券",
      "type": "折扣",
      "condition": 0,
      "discount": 0.8,
      "startTime": "2025-12-15 00:00:00",
      "endTime": "2025-12-20 23:59:59",
      "status": "已使用",
      "scope": "服饰鞋包",
      "useTime": "2025-12-16 10:30:00"
    },
    {
      "id": 4,
      "name": "运费券",
      "type": "运费",
      "condition": 0,
      "amount": 15,
      "startTime": "2025-12-01 00:00:00",
      "endTime": "2025-12-31 23:59:59",
      "status": "已过期",
      "scope": "全场通用"
    }
  ]
}
```

### 3.2 限时秒杀

**Mock数据结构**:

```json
{
  "flashSaleList": [
    {
      "id": 1,
      "title": "10点场",
      "startTime": "2025-12-17 10:00:00",
      "endTime": "2025-12-17 11:59:59",
      "status": "已结束",
      "products": []
    },
    {
      "id": 2,
      "title": "14点场",
      "startTime": "2025-12-17 14:00:00",
      "endTime": "2025-12-17 15:59:59",
      "status": "进行中",
      "products": [
        {
          "id": 2001,
          "name": "小米13 Ultra 12GB+256GB",
          "image": "https://picsum.photos/300/300?random=2001",
          "originalPrice": 5999,
          "salePrice": 4999,
          "stock": 100,
          "sold": 67,
          "progress": 67,
          "limitBuy": 1
        },
        {
          "id": 2002,
          "name": "戴森V15吸尘器",
          "image": "https://picsum.photos/300/300?random=2002",
          "originalPrice": 4990,
          "salePrice": 3990,
          "stock": 50,
          "sold": 45,
          "progress": 90,
          "limitBuy": 1
        }
      ]
    },
    {
      "id": 3,
      "title": "20点场",
      "startTime": "2025-12-17 20:00:00",
      "endTime": "2025-12-17 21:59:59",
      "status": "即将开始",
      "products": [
        {
          "id": 2003,
          "name": "SK-II神仙水230ml",
          "image": "https://picsum.photos/300/300?random=2003",
          "originalPrice": 1690,
          "salePrice": 1190,
          "stock": 200,
          "sold": 0,
          "progress": 0,
          "limitBuy": 2
        }
      ]
    }
  ]
}
```

### 3.3 商品收藏

**Mock数据结构**:

```json
{
  "favoriteList": [
    {
      "id": 1,
      "productId": 101,
      "name": "iPhone 15 Pro Max 256GB",
      "image": "https://picsum.photos/300/300?random=2101",
      "price": 9999,
      "originalPrice": 10999,
      "sales": 1234,
      "stock": 156,
      "addTime": "2025-12-10 15:30:00",
      "priceChanged": true,
      "priceChangeType": "down",
      "priceChangeDiff": 200
    },
    {
      "id": 2,
      "productId": 105,
      "name": "无印良品纯棉四件套",
      "image": "https://picsum.photos/300/300?random=2102",
      "price": 399,
      "originalPrice": 599,
      "sales": 445,
      "stock": 0,
      "addTime": "2025-12-08 10:20:00",
      "priceChanged": false,
      "soldOut": true
    }
  ]
}
```

### 3.4 积分系统

**Mock数据结构**:

```json
{
  "pointsInfo": {
    "totalPoints": 2580,
    "usedPoints": 420,
    "availablePoints": 2580,
    "expiringSoon": 100,
    "expiryDate": "2025-12-31"
  },
  "pointsHistory": [
    {
      "id": 1,
      "type": "earn",
      "amount": 100,
      "reason": "购物返积分",
      "orderNo": "FZ202512140004234567",
      "createTime": "2025-12-14 10:20:00"
    },
    {
      "id": 2,
      "type": "use",
      "amount": -50,
      "reason": "积分抵扣",
      "orderNo": "FZ202512150003234567",
      "createTime": "2025-12-15 09:12:00"
    },
    {
      "id": 3,
      "type": "earn",
      "amount": 20,
      "reason": "签到奖励",
      "createTime": "2025-12-17 08:00:00"
    }
  ],
  "pointsProducts": [
    {
      "id": 3001,
      "name": "10元无门槛优惠券",
      "image": "https://picsum.photos/300/300?random=3001",
      "points": 100,
      "stock": 500,
      "type": "coupon"
    },
    {
      "id": 3002,
      "name": "飞猪定制帆布袋",
      "image": "https://picsum.photos/300/300?random=3002",
      "points": 500,
      "stock": 100,
      "type": "gift"
    }
  ]
}
```

---

## 迭代四:体验优化

### 4.1 搜索功能

**Mock数据结构**:

```json
{
  "searchHistory": [
    "iPhone 15",
    "Nike运动鞋",
    "雅诗兰黛",
    "坚果礼包"
  ],
  "hotSearch": [
    {
      "id": 1,
      "keyword": "年货节",
      "rank": 1,
      "hot": true
    },
    {
      "id": 2,
      "keyword": "iPhone 15 Pro Max",
      "rank": 2,
      "hot": true
    },
    {
      "id": 3,
      "keyword": "羽绒服",
      "rank": 3,
      "hot": false
    }
  ],
  "searchSuggest": [
    {
      "keyword": "iPhone 15 Pro Max",
      "type": "product"
    },
    {
      "keyword": "iPhone 15 手机壳",
      "type": "product"
    },
    {
      "keyword": "iPhone 充电器",
      "type": "product"
    }
  ],
  "searchResult": {
    "total": 156,
    "products": [
      {
        "id": 101,
        "name": "iPhone 15 Pro Max 256GB 深空黑色",
        "image": "https://picsum.photos/300/300?random=4001",
        "price": 9999,
        "sales": 1234,
        "tags": ["官方正品", "顺丰速运"]
      }
    ]
  }
}
```

### 4.2 商品评价

**Mock数据结构**:

```json
{
  "commentSummary": {
    "total": 567,
    "rating": 4.9,
    "ratingDistribution": {
      "5": 456,
      "4": 89,
      "3": 15,
      "2": 5,
      "1": 2
    },
    "tags": [
      {
        "name": "质量很好",
        "count": 234
      },
      {
        "name": "物流快",
        "count": 189
      },
      {
        "name": "包装完好",
        "count": 156
      },
      {
        "name": "性价比高",
        "count": 123
      }
    ]
  },
  "commentList": [
    {
      "id": 1,
      "userId": 1001,
      "userName": "张**",
      "avatar": "https://picsum.photos/100/100?random=4101",
      "rating": 5,
      "content": "手机非常好用,拍照效果惊艳,A17 Pro芯片性能强劲,玩游戏很流畅。钛金属边框质感一流,值得购买!",
      "images": [
        "https://picsum.photos/200/200?random=4201",
        "https://picsum.photos/200/200?random=4202",
        "https://picsum.photos/200/200?random=4203"
      ],
      "sku": "深空黑色 256GB 国行",
      "createTime": "2025-12-10 14:32:15",
      "likeCount": 128,
      "reply": {
        "content": "感谢您的好评,祝您使用愉快!",
        "createTime": "2025-12-10 16:20:00"
      }
    }
  ]
}
```

---

## 🎨 UI/UX 设计规范

### 设计原则
1. **简洁高效**: 减少用户操作步骤,提供快捷入口
2. **视觉一致**: 统一的颜色、字体、间距规范
3. **反馈及时**: 操作后即时反馈,loading和toast提示
4. **适配友好**: 兼容不同屏幕尺寸和设备

### 颜色规范

```css
/* 主题色 */
--primary-color: #ffd300;        /* 主色调-黄色 */
--primary-light: #fff4cc;        /* 浅黄色 */
--primary-dark: #e6be00;         /* 深黄色 */

/* 功能色 */
--success-color: #19be6b;        /* 成功-绿色 */
--warning-color: #ff9900;        /* 警告-橙色 */
--error-color: #fa3534;          /* 错误-红色 */
--info-color: #2979ff;           /* 信息-蓝色 */

/* 中性色 */
--text-primary: #303133;         /* 主要文字 */
--text-regular: #606266;         /* 常规文字 */
--text-secondary: #909399;       /* 次要文字 */
--text-placeholder: #c0c4cc;     /* 占位文字 */

/* 边框色 */
--border-base: #dcdfe6;
--border-light: #e4e7ed;
--border-lighter: #ebeef5;

/* 背景色 */
--bg-color: #f5f5f5;
--bg-white: #ffffff;
```

### 字体规范

```css
/* 字体大小 */
--font-size-xs: 20rpx;    /* 辅助文字 */
--font-size-sm: 24rpx;    /* 次要文字 */
--font-size-base: 28rpx;  /* 常规文字 */
--font-size-lg: 32rpx;    /* 标题文字 */
--font-size-xl: 36rpx;    /* 大标题 */

/* 字体粗细 */
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;
```

### 间距规范

```css
/* 内边距 */
--spacing-xs: 10rpx;
--spacing-sm: 20rpx;
--spacing-base: 30rpx;
--spacing-lg: 40rpx;
--spacing-xl: 60rpx;

/* 圆角 */
--radius-xs: 4rpx;
--radius-sm: 8rpx;
--radius-base: 12rpx;
--radius-lg: 16rpx;
--radius-circle: 50%;
```

### 组件使用规范

**uView UI 组件**:
- `u-button`: 按钮(支持多种type: primary, success, warning, error)
- `u-tag`: 标签
- `u-swiper`: 轮播图
- `u-grid`: 宫格布局
- `u-checkbox`: 复选框
- `u-radio`: 单选框
- `u-input`: 输入框
- `u-toast`: 轻提示
- `u-modal`: 模态框
- `u-loading`: 加载中
- `u-icon`: 图标

**Tailwind CSS 工具类** (如需集成):
```html
<!-- 卡片样式 -->
<view class="bg-white rounded-lg shadow-md p-4">
  <!-- 内容 -->
</view>

<!-- Flex布局 -->
<view class="flex items-center justify-between">
  <text>左侧</text>
  <text>右侧</text>
</view>

<!-- 间距 -->
<view class="mt-4 mb-2 px-4">
  <!-- margin-top: 16px, margin-bottom: 8px, padding-left/right: 16px -->
</view>
```

---

## 💾 数据存储规范

### 本地存储 (uni.setStorageSync)

```javascript
// Token存储
uni.setStorageSync('token', 'xxx')

// 用户信息存储
uni.setStorageSync('userInfo', {
  id: 10001,
  nickname: '飞猪用户',
  avatar: 'xxx'
})

// 购物车数据(未登录时)
uni.setStorageSync('cart', [])

// 搜索历史
uni.setStorageSync('searchHistory', ['iPhone', 'Nike'])

// 浏览历史
uni.setStorageSync('browseHistory', [101, 102, 103])
```

### Vuex状态管理

```javascript
// state结构建议
{
  user: {
    isLogin: false,
    token: '',
    userInfo: {}
  },
  cart: {
    list: [],
    count: 0
  },
  order: {
    currentOrder: null
  },
  app: {
    systemInfo: {},
    networkType: ''
  }
}
```

---

## 🔌 API接口规范

### 请求格式

```javascript
// GET请求
uni.$u.http.get('/api/products', {
  params: {
    page: 1,
    pageSize: 10,
    categoryId: 1
  }
})

// POST请求
uni.$u.http.post('/api/order/create', {
  addressId: 1,
  products: [{
    productId: 101,
    quantity: 1
  }]
}, {
  custom: {
    auth: true,  // 需要token
    toast: true  // 自动toast错误
  }
})
```

### 响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {},
  "timestamp": 1702800000000
}
```

**状态码说明**:
- `200`: 成功
- `400`: 参数错误
- `401`: 未登录/token过期
- `403`: 无权限
- `404`: 资源不存在
- `500`: 服务器错误

### API列表

```javascript
// 用户相关
POST   /api/auth/login          // 微信登录
POST   /api/auth/logout         // 退出登录
GET    /api/user/info           // 获取用户信息
PUT    /api/user/update         // 更新用户信息

// 商品相关
GET    /api/products            // 商品列表
GET    /api/products/:id        // 商品详情
GET    /api/categories          // 分类列表
GET    /api/search              // 搜索商品

// 购物车相关
GET    /api/cart                // 购物车列表
POST   /api/cart/add            // 加入购物车
PUT    /api/cart/update         // 更新数量
DELETE /api/cart/remove         // 删除商品

// 订单相关
POST   /api/order/create        // 创建订单
GET    /api/order/list          // 订单列表
GET    /api/order/:id           // 订单详情
POST   /api/order/cancel        // 取消订单
POST   /api/order/pay           // 支付订单

// 地址相关
GET    /api/address/list        // 地址列表
POST   /api/address/create      // 新增地址
PUT    /api/address/update      // 更新地址
DELETE /api/address/delete      // 删除地址

// 优惠券相关
GET    /api/coupon/list         // 优惠券列表
POST   /api/coupon/receive      // 领取优惠券

// 收藏相关
GET    /api/favorite/list       // 收藏列表
POST   /api/favorite/add        // 添加收藏
DELETE /api/favorite/remove     // 取消收藏
```

---

## 📊 数据埋点需求

### 关键指标

**页面访问**:
- PV (Page View): 页面浏览量
- UV (Unique Visitor): 独立访客数
- 停留时长: 用户在页面停留时间

**用户行为**:
- 商品浏览: 浏览商品详情次数
- 加购率: 加入购物车/浏览商品详情
- 下单转化率: 下单/加入购物车
- 支付转化率: 支付/下单

**业务指标**:
- GMV: 成交总额
- 客单价: GMV/订单数
- 复购率: 重复购买用户/总用户
- 活跃用户: DAU/MAU

### 埋点事件

```javascript
// 页面访问
{
  event: 'page_view',
  page_name: 'product_detail',
  product_id: 101,
  timestamp: 1702800000000
}

// 商品点击
{
  event: 'product_click',
  product_id: 101,
  position: 'home_recommend',
  timestamp: 1702800000000
}

// 加入购物车
{
  event: 'add_to_cart',
  product_id: 101,
  quantity: 1,
  price: 9999,
  timestamp: 1702800000000
}

// 下单
{
  event: 'create_order',
  order_no: 'FZ202512170001234567',
  product_ids: [101, 102],
  total_amount: 11797,
  timestamp: 1702800000000
}

// 支付成功
{
  event: 'pay_success',
  order_no: 'FZ202512170001234567',
  pay_amount: 11797,
  pay_method: 'wechat',
  timestamp: 1702800000000
}
```

---

## ✅ 验收标准

### 功能验收

**迭代一**:
- ✅ 首页可正常展示轮播、分类、商品
- ✅ 商品详情展示完整,SKU选择正常
- ✅ 购物车增删改查功能正常
- ✅ 微信授权登录流程完整
- ✅ 个人中心信息展示正常

**迭代二**:
- ✅ 地址增删改查功能正常
- ✅ 订单创建流程完整
- ✅ 订单列表和详情展示正常
- ✅ 订单状态流转正确
- ✅ 模拟支付功能正常

**迭代三**:
- ✅ 优惠券领取和使用正常
- ✅ 秒杀倒计时和库存展示正确
- ✅ 商品收藏功能正常
- ✅ 积分获取和使用正常

**迭代四**:
- ✅ 搜索功能正常,结果准确
- ✅ 筛选排序功能正常
- ✅ 商品评价展示和发表正常
- ✅ 页面加载性能优化

### 性能验收

- ✅ 首页首屏加载时间 < 2秒
- ✅ 页面切换流畅,无卡顿
- ✅ 图片懒加载,优化加载速度
- ✅ 列表滚动流畅,支持虚拟列表

### 兼容性验收

- ✅ 微信小程序正常运行
- ✅ H5端正常运行
- ✅ 适配iPhone和Android设备
- ✅ 适配不同屏幕尺寸

### 体验验收

- ✅ 交互反馈及时(loading、toast)
- ✅ 错误提示友好
- ✅ 空状态展示合理
- ✅ 无明显UI问题

---

## 📝 开发注意事项

1. **代码规范**:
   - 遵循 JSDoc3 注释规范,100%注释覆盖
   - 组件命名采用 PascalCase
   - 变量命名采用 camelCase
   - 常量命名采用 UPPER_CASE

2. **性能优化**:
   - 图片使用 webp 格式,压缩优化
   - 长列表使用虚拟滚动
   - 合理使用分页加载
   - 避免频繁setData

3. **安全性**:
   - Token存储在本地storage
   - 敏感操作需验证token
   - 防止XSS和CSRF攻击
   - 用户输入需验证和过滤

4. **用户体验**:
   - 所有异步操作显示loading
   - 网络请求失败给出友好提示
   - 关键操作需二次确认
   - 提供便捷的返回和导航

5. **Mock数据**:
   - 开发阶段使用本地JSON数据
   - 数据结构与真实API保持一致
   - 后续替换为真实API接口

---

## 📅 迭代时间规划

| 迭代 | 周期 | 开始日期 | 结束日期 | 交付内容 |
|-----|------|---------|---------|---------|
| 迭代一 | 2周 | 2025-12-18 | 2025-12-31 | MVP核心功能 |
| 迭代二 | 2周 | 2026-01-01 | 2026-01-14 | 交易与订单 |
| 迭代三 | 2周 | 2026-01-15 | 2026-01-28 | 营销与社交 |
| 迭代四 | 1周 | 2026-01-29 | 2026-02-04 | 体验优化 |
| **总计** | **7周** | **2025-12-18** | **2026-02-04** | **完整电商小程序** |

---

## 🎯 成功指标

### 上线3个月目标

| 指标 | 目标值 |
|-----|-------|
| DAU (日活) | 10,000+ |
| MAU (月活) | 50,000+ |
| GMV (成交额) | 300万+ |
| 订单量 | 5,000+ |
| 转化率 | 5%+ |
| 复购率 | 30%+ |
| 30天留存 | 40%+ |
| 客单价 | ¥600+ |

---

## 📮 联系方式

**产品经理**: AI Product Manager
**项目文档**: D:/Uniapp/Ailun/docs/PRD-电商小程序产品需求文档.md
**更新日期**: 2025-12-17

---

*本文档将随着项目进展持续更新,请关注最新版本。*
