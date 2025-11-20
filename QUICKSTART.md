# 快速启动指南

## 第一步：安装依赖

```bash
npm install
```

## 第二步：设置 Supabase

### 1. 创建 Supabase 项目

- 访问 https://supabase.com
- 注册/登录账号
- 创建新项目（选择免费计划即可）

### 2. 创建数据库表

在 Supabase Dashboard 中：

1. 点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 复制 `SUPABASE_SETUP.md` 中的所有 SQL 语句
4. 依次执行：
   - 先执行创建表的 SQL（products, orders, order_items）
   - 再执行插入示例数据的 SQL

### 3. 获取 API 凭证

1. 在 Supabase Dashboard 中，点击 "Settings" → "API"
2. 复制 "Project URL" 和 "anon public" key
3. 在项目根目录创建 `.env` 文件，填入：

```
VITE_SUPABASE_URL=你的Project URL
VITE_SUPABASE_ANON_KEY=你的anon public key
```

## 第三步：启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 http://localhost:5173

## 第四步：测试功能

1. **首页** - 查看产品列表
2. **产品详情** - 点击任意产品查看详情
3. **购物车** - 添加商品到购物车并查看
4. **结账** - 填写配送信息并提交订单

## 部署到 Netlify

### 方法一：通过 Git 部署（推荐）

1. 将代码推送到 GitHub
2. 访问 https://netlify.com 并登录
3. 点击 "Add new site" → "Import an existing project"
4. 选择你的 GitHub 仓库
5. 设置构建配置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 在 "Environment variables" 中添加：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. 点击 "Deploy site"

### 方法二：手动部署

1. 运行 `npm run build`
2. 在 Netlify 中拖拽 `dist` 文件夹
3. 在项目设置中添加环境变量

## 常见问题

### 问题：无法获取产品数据

**解决方案：**
- 检查 `.env` 文件中的 Supabase 凭证是否正确
- 确认数据库表已创建
- 确认已插入示例数据
- 检查 Supabase 的 Row Level Security (RLS) 策略是否正确设置

### 问题：提交订单失败

**解决方案：**
- 检查 orders 和 order_items 表的 RLS 策略
- 确认表结构正确（参考 SUPABASE_SETUP.md）
- 查看浏览器控制台的错误信息

### 问题：图片不显示

**解决方案：**
- 示例数据使用的是 Unsplash 的图片链接
- 如果图片加载失败，会自动显示占位符
- 你可以替换为其他图片 URL 或上传到 Supabase Storage

## 下一步

- 自定义样式和颜色
- 添加更多产品
- 实现用户认证系统
- 添加订单历史查询功能
- 集成支付系统


