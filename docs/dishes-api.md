# Dishes.vue 页面接口文档

## 概述

本文档描述了 `Dishes.vue` 菜品管理页面所需的全部后端 API 接口。该页面包含以下核心功能模块：

- 店铺信息管理
- 每日推荐管理
- 菜品分类管理
- 辣度等级管理
- 口味管理
- 菜品 CRUD 操作
- 批量编辑/删除

> **重要说明**：本文档字段已与小程序前端（miniprogram/pages/menu）保持一致

---

## 接口列表

### 1. 店铺信息相关接口

#### 1.1 获取店铺信息

| 四大元素 | 描述 |
|---------|------|
| **URL** | `GET /api/shop/info` |
| **Method** | GET |
| **请求参数** | 无 |
| **响应结构** | `{ success: true, data: { name, address, logo, carouselImages } }` |

**响应示例：**
```json
{
  "success": true,
  "data": {
    "name": "美味餐厅",
    "address": "北京市朝阳区某某路123号",
    "logo": "https://example.com/logo.png",
    "carouselImages": [
      "https://example.com/carousel1.jpg",
      "https://example.com/carousel2.jpg"
    ]
  }
}
```

---

#### 1.2 更新店铺信息

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/shop/info` |
| **Method** | PUT |
| **请求参数** | `{ name, address, logo, carouselImages }` |
| **响应结构** | `{ success: true, data: { ...updatedShopInfo } }` |

**请求示例：**
```json
{
  "name": "美味餐厅",
  "address": "北京市朝阳区某某路123号",
  "logo": "https://example.com/logo.png",
  "carouselImages": [
    "https://example.com/carousel1.jpg",
    "https://example.com/carousel2.jpg"
  ]
}
```

---

### 2. 每日推荐相关接口

#### 2.1 获取每日推荐图片列表

| 四大元素 | 描述 |
|---------|------|
| **URL** | `GET /api/shop/daily-recommend` |
| **Method** | GET |
| **请求参数** | 无 |
| **响应结构** | `{ success: true, data: { images: [] } }` |

**响应示例：**
```json
{
  "success": true,
  "data": {
    "images": [
      "https://example.com/recommend1.jpg",
      "https://example.com/recommend2.jpg",
      "https://example.com/recommend3.jpg",
      "https://example.com/recommend4.jpg"
    ]
  }
}
```

---

#### 2.2 更新每日推荐图片

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/shop/daily-recommend` |
| **Method** | PUT |
| **请求参数** | `{ images: [] }` |
| **响应结构** | `{ success: true, data: { images: [] } }` |

---

### 3. 菜品分类管理接口

#### 3.1 获取所有分类

| 四大元素 | 描述 |
|---------|------|
| **URL** | `GET /api/categories` |
| **Method** | GET |
| **请求参数** | 无 |
| **响应结构** | `{ success: true, data: { list: [] } }` |

**响应示例（与小程序字段对齐）：**
```json
{
  "success": true,
  "data": {
    "list": [
      { "_id": "main", "id": "main", "name": "主食", "emoji": "🍚", "count": 5 },
      { "_id": "soup", "id": "soup", "name": "汤品", "emoji": "🍲", "count": 3 },
      { "_id": "side", "id": "side", "name": "小菜", "emoji": "🥬", "count": 4 },
      { "_id": "drink", "id": "drink", "name": "饮品", "emoji": "🧋", "count": 2 }
    ]
  }
}
```

**分类字段说明：**
| 字段 | 类型 | 必填 | 描述 |
|-----|------|-----|------|
| _id | string | 是 | MongoDB主键 |
| id | string | 是 | 分类唯一标识（与小程序categoryId对应） |
| name | string | 是 | 分类名称（小程序显示用） |
| emoji | string | 是 | 分类图标emoji（小程序显示用） |
| count | number | 否 | 该分类下菜品数量 |

---

#### 3.2 批量保存分类

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/categories/batch` |
| **Method** | PUT |
| **请求参数** | `{ categories: [{ id, name, emoji }] }` |
| **响应结构** | `{ success: true, data: { list: [] } }` |

**请求示例：**
```json
{
  "categories": [
    { "id": "main", "name": "主食", "emoji": "🍚" },
    { "id": "soup", "name": "汤品", "emoji": "🍲" }
  ]
}
```

---

### 4. 辣度等级管理接口

#### 4.1 获取所有辣度等级

| 四大元素 | 描述 |
|---------|------|
| **URL** | `GET /api/spice-levels` |
| **Method** | GET |
| **请求参数** | 无 |
| **响应结构** | `{ success: true, data: { list: [] } }` |

**响应示例：**
```json
{
  "success": true,
  "data": {
    "list": [
      { "_id": "1", "label": "不辣", "value": 0 },
      { "_id": "2", "label": "微辣", "value": 1 },
      { "_id": "3", "label": "中辣", "value": 2 },
      { "_id": "4", "label": "特辣", "value": 3 },
      { "_id": "5", "label": "变态辣", "value": 4 }
    ]
  }
}
```

---

#### 4.2 批量保存辣度等级

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/spice-levels/batch` |
| **Method** | PUT |
| **请求参数** | `{ spiceLevels: [{ label, value }] }` |
| **响应结构** | `{ success: true, data: { list: [] } }` |

---

### 5. 口味管理接口

#### 5.1 获取所有口味

| 四大元素 | 描述 |
|---------|------|
| **URL** | `GET /api/flavors` |
| **Method** | GET |
| **请求参数** | 无 |
| **响应结构** | `{ success: true, data: { list: [] } }` |

**响应示例：**
```json
{
  "success": true,
  "data": {
    "list": [
      { "_id": "1", "label": "麻辣", "value": "spicy" },
      { "_id": "2", "label": "酸甜", "value": "sweet-sour" },
      { "_id": "3", "label": "咸鲜", "value": "salty" },
      { "_id": "4", "label": "清淡", "value": "light" }
    ]
  }
}
```

---

#### 5.2 批量保存口味

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/flavors/batch` |
| **Method** | PUT |
| **请求参数** | `{ flavors: [{ label, value }] }` |
| **响应结构** | `{ success: true, data: { list: [] } }` |

---

### 6. 菜品管理接口

#### 6.1 获取菜品列表（分页+筛选）

| 四大元素 | 描述 |
|---------|------|
| **URL** | `GET /api/dishes` |
| **Method** | GET |
| **请求参数** | `{ page, pageSize, name?, categoryId?, spiceLevel?, flavor? }` |
| **响应结构** | `{ success: true, data: { list: [], total: number } }` |

**请求参数说明：**
| 参数 | 类型 | 必填 | 描述 |
|-----|------|-----|------|
| page | number | 是 | 当前页码，从1开始 |
| pageSize | number | 是 | 每页条数 |
| name | string | 否 | 菜品名称（模糊搜索） |
| categoryId | string | 否 | 分类ID（对应小程序的categoryId） |
| spiceLevel | number | 否 | 辣度等级 |
| flavor | string | 否 | 口味值 |

**响应示例（与小程序字段完全对齐）：**
```json
{
  "success": true,
  "data": {
    "list": [
      {
        "_id": "dish1",
        "id": "dish1",
        "name": "麻婆豆腐",
        "description": "经典川菜，麻辣鲜香",
        "image": "https://example.com/dish1.jpg",
        "largeImage": "https://example.com/dish1_large.jpg",
        "price": 28,
        "categoryId": "main",
        "categoryName": "主食",
        "spiceLevel": 2,
        "flavor": "spicy",
        "flavorName": "麻辣",
        "tags": ["酸甜", "营养"],
        "cookTime": "15分钟",
        "difficultyLevel": 3,
        "difficultyStars": ["⭐", "⭐", "⭐"],
        "tasteTags": [
          { "tag": "麻辣", "bgColor": "#FFE4E1", "color": "#FF6B6B" },
          { "tag": "鲜香", "bgColor": "#E8F5E9", "color": "#4CAF50" }
        ],
        "ingredients": [
          { "icon": "🧈", "name": "豆腐", "amount": "300g" },
          { "icon": "🥩", "name": "猪肉末", "amount": "100g" }
        ],
        "steps": [
          "豆腐切块，用盐水焯烫",
          "炒香肉末，加入豆瓣酱",
          "放入豆腐，小火炖煮5分钟",
          "勾芡，撒上花椒粉出锅"
        ],
        "nutrition": [
          { "name": "蛋白质", "value": "12g", "percent": 60, "color": "#FF69B4" },
          { "name": "碳水", "value": "8g", "percent": 40, "color": "#87CEEB" }
        ],
        "isRecommended": true,
        "isFavorited": false,
        "monthlySales": 256,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-15T00:00:00.000Z"
      }
    ],
    "total": 50
  }
}
```

**菜品字段完整说明（与小程序对齐）：**

| 字段 | 类型 | 必填 | 描述 | 小程序使用位置 |
|-----|------|-----|------|--------------|
| _id | string | 是 | MongoDB主键 | - |
| id | string | 是 | 菜品唯一标识 | menu.wxml, dish-detail.js |
| name | string | 是 | 菜品名称 | menu.wxml 第52行 |
| description | string | 是 | 菜品描述 | menu.wxml 第53行 |
| image | string | 是 | 菜品图片URL | menu.wxml 第47行 |
| largeImage | string | 否 | 高清大图URL（用于预览） | dish-detail.js 第80行 |
| price | number | 是 | 价格（爱心数） | menu.wxml 第63行 |
| categoryId | string | 是 | 分类ID | menu.js 第370行 |
| categoryName | string | 是 | 分类名称 | 用于显示 |
| spiceLevel | number | 否 | 辣度等级 (0-4) | 管理后台筛选 |
| flavor | string | 否 | 口味值 | 管理后台筛选 |
| flavorName | string | 否 | 口味名称 | 用于显示 |
| tags | array | 否 | 标签列表（字符串数组） | menu.wxml 第55-60行 |
| cookTime | string | 否 | 制作时间 | dish-detail.wxml 第32行 |
| difficultyLevel | number | 否 | 难度等级 (1-5) | dish-detail.wxml |
| difficultyStars | array | 否 | 难度星级显示 | dish-detail.wxml 第37行 |
| tasteTags | array | 否 | 口味标签（带样式） | dish-detail.wxml 第46行 |
| ingredients | array | 否 | 食材列表 | dish-detail.wxml 第61行 |
| steps | array | 否 | 制作步骤 | dish-detail.wxml 第76行 |
| nutrition | array | 否 | 营养成分 | dish-detail.wxml 第91行 |
| isRecommended | boolean | 否 | 是否推荐 | 首页推荐展示 |
| isFavorited | boolean | 否 | 是否已收藏 | dish-detail.wxml 第105行 |
| monthlySales | number | 否 | 月销量 | 管理后台统计 |
| createdAt | string | 否 | 创建时间 | 管理后台 |
| updatedAt | string | 否 | 更新时间 | 管理后台 |

**嵌套对象字段说明：**

**tasteTags 口味标签对象：**
| 字段 | 类型 | 描述 |
|-----|------|------|
| tag | string | 标签名称 |
| bgColor | string | 背景颜色（十六进制） |
| color | string | 文字颜色（十六进制） |

**ingredients 食材对象：**
| 字段 | 类型 | 描述 |
|-----|------|------|
| icon | string | 食材emoji图标 |
| name | string | 食材名称 |
| amount | string | 用量描述 |

**nutrition 营养成分对象：**
| 字段 | 类型 | 描述 |
|-----|------|------|
| name | string | 营养素名称 |
| value | string | 含量描述 |
| percent | number | 百分比(0-100) |
| color | string | 显示颜色（十六进制） |

---

#### 6.2 新增菜品

| 四大元素 | 描述 |
|---------|------|
| **URL** | `POST /api/dishes` |
| **Method** | POST |
| **请求参数** | 见下方完整字段 |
| **响应结构** | `{ success: true, data: { ...newDish } }` |

**请求示例（完整字段）：**
```json
{
  "name": "麻婆豆腐",
  "description": "经典川菜，麻辣鲜香",
  "image": "https://example.com/dish.jpg",
  "largeImage": "https://example.com/dish_large.jpg",
  "price": 28,
  "categoryId": "main",
  "spiceLevel": 2,
  "flavor": "spicy",
  "tags": ["麻辣", "下饭"],
  "cookTime": "15分钟",
  "difficultyLevel": 3,
  "tasteTags": [
    { "tag": "麻辣", "bgColor": "#FFE4E1", "color": "#FF6B6B" }
  ],
  "ingredients": [
    { "icon": "🧈", "name": "豆腐", "amount": "300g" },
    { "icon": "🥩", "name": "猪肉末", "amount": "100g" }
  ],
  "steps": [
    "豆腐切块，用盐水焯烫",
    "炒香肉末，加入豆瓣酱",
    "放入豆腐，小火炖煮5分钟",
    "勾芡，撒上花椒粉出锅"
  ],
  "nutrition": [
    { "name": "蛋白质", "value": "12g", "percent": 60, "color": "#FF69B4" },
    { "name": "碳水", "value": "8g", "percent": 40, "color": "#87CEEB" }
  ],
  "isRecommended": false,
  "monthlySales": 0
}
```

---

#### 6.3 更新菜品

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/dishes/:id` |
| **Method** | PUT |
| **请求参数** | 同新增菜品字段（部分更新） |
| **响应结构** | `{ success: true, data: { ...updatedDish } }` |

---

#### 6.4 删除单个菜品

| 四大元素 | 描述 |
|---------|------|
| **URL** | `DELETE /api/dishes/:id` |
| **Method** | DELETE |
| **请求参数** | URL 中的 `id` |
| **响应结构** | `{ success: true, data: null }` |

---

#### 6.5 批量编辑菜品

| 四大元素 | 描述 |
|---------|------|
| **URL** | `PUT /api/dishes/batch-update` |
| **Method** | PUT |
| **请求参数** | `{ ids: [], updateData: { categoryId?, spiceLevel?, flavor?, priceType?, priceValue? } }` |
| **响应结构** | `{ success: true, data: { updatedCount: number } }` |

**请求示例：**
```json
{
  "ids": ["dish1", "dish2", "dish3"],
  "updateData": {
    "categoryId": "main",
    "spiceLevel": 2,
    "flavor": "spicy",
    "priceType": "increase",
    "priceValue": 5
  }
}
```

**priceType 可选值：**
- `none` - 不修改价格
- `set` - 设置固定价格
- `increase` - 增加金额
- `decrease` - 减少金额

---

#### 6.6 批量删除菜品

| 四大元素 | 描述 |
|---------|------|
| **URL** | `DELETE /api/dishes/batch` |
| **Method** | DELETE |
| **请求参数** | `{ ids: [] }` |
| **响应结构** | `{ success: true, data: { deletedCount: number } }` |

**请求示例：**
```json
{
  "ids": ["dish1", "dish2", "dish3"]
}
```

---

## 接口数量汇总

| 模块 | 接口数量 |
|-----|---------|
| 店铺信息 | 2 |
| 每日推荐 | 2 |
| 菜品分类 | 2 |
| 辣度等级 | 2 |
| 口味 | 2 |
| 菜品管理 | 6 |
| **总计** | **16 个接口** |

---

## 通用响应格式

所有接口统一返回格式：

```json
{
  "success": true,
  "data": { ... }
}
```

错误响应格式：
```json
{
  "success": false,
  "message": "错误信息描述"
}
```

---

## 字段对照表（管理端 vs 小程序）

| 管理端字段 | 小程序字段 | 说明 |
|-----------|-----------|------|
| _id | - | MongoDB主键 |
| id | id | 菜品唯一标识 |
| name | name | 菜品名称 |
| description | description | 菜品描述 |
| image | image | 菜品图片 |
| largeImage | largeImage | 高清大图 |
| price | price | 价格 |
| categoryId | categoryId | 分类ID |
| categoryName | categoryName | 分类名称 |
| tags | tags | 标签数组 |
| cookTime | cookTime | 制作时间 |
| difficultyLevel | difficultyLevel | 难度等级 |
| difficultyStars | difficultyStars | 难度星级 |
| tasteTags | tasteTags | 口味标签 |
| ingredients | ingredients | 食材列表 |
| steps | steps | 制作步骤 |
| nutrition | nutrition | 营养成分 |
| isRecommended | isRecommended | 是否推荐 |
| isFavorited | isFavorited | 是否收藏 |

---

## 注意事项

1. **双层嵌套结构**：前端访问数据时需注意 `response.data.data.xxx` 的双层嵌套
2. **分页参数**：页码从 1 开始
3. **批量操作**：批量编辑/删除接口需要传递菜品 ID 数组
4. **价格调整**：批量编辑时支持设置固定价格、增加、减少三种模式
5. **字段一致性**：管理端新增/编辑菜品时，需确保所有字段与小程序前端一致
6. **分类ID统一**：使用 `categoryId` 而非 `category`，与小程序保持一致
7. **图片字段**：同时支持 `image`（普通图）和 `largeImage`（高清大图）

---

## 更新日志

| 日期 | 版本 | 更新内容 |
|-----|------|---------|
| 2025-12-12 | v2.0 | 优化字段与小程序前端对齐，新增 description、tags、cookTime、difficultyLevel、tasteTags、ingredients、steps、nutrition、largeImage、isFavorited 等字段 |
| 2024-12-09 | v1.0 | 初始版本 |
