# 花语花店 - 在线购买网站

一个使用 Supabase 和 Netlify 构建的现代化花店购买网站。

## 功能特性

- 🌸 精美的产品展示页面
- 🔍 产品详情查看
- 🛒 购物车功能
- 💳 订单提交和管理
- 📱 响应式设计，支持移动端

## 技术栈

- **前端框架**: React 18 + Vite
- **路由**: React Router
- **后端/数据库**: Supabase
- **部署**: Netlify

## 项目结构

```
├── src/
│   ├── components/     # 可复用组件
│   ├── pages/         # 页面组件
│   ├── lib/           # 工具库（Supabase客户端等）
│   ├── App.jsx        # 主应用组件
│   └── main.jsx       # 入口文件
├── public/            # 静态资源
├── index.html         # HTML模板
├── vite.config.js     # Vite配置
├── netlify.toml       # Netlify部署配置
└── package.json       # 项目依赖
```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Supabase

1. 按照 `SUPABASE_SETUP.md` 中的说明设置数据库表
2. 创建 `.env` 文件并填入 Supabase 凭证：

```
VITE_SUPABASE_URL=你的Supabase项目URL
VITE_SUPABASE_ANON_KEY=你的Supabase Anon Key
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 构建生产版本

```bash
npm run build
```

## 部署到 Netlify

1. 将代码推送到 GitHub
2. 在 Netlify 中连接你的 GitHub 仓库
3. 设置构建命令：`npm run build`
4. 设置发布目录：`dist`
5. 添加环境变量（在 Netlify 项目设置中）：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. 部署！

## 数据库表结构

项目使用 3 张主要数据表：

1. **products** - 产品信息表
2. **orders** - 订单表
3. **order_items** - 订单项表

详细设置请参考 `SUPABASE_SETUP.md`

## 页面说明

- **首页** (`/`) - 产品展示列表
- **产品详情页** (`/product/:id`) - 单个产品的详细信息
- **购物车页** (`/cart`) - 购物车和结账

## 许可证

MIT


