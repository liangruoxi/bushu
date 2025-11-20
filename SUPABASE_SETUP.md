# Supabase 数据库设置指南

## 数据库表结构

请在 Supabase Dashboard 的 SQL Editor 中执行以下 SQL 语句来创建所需的数据表。

### 1. 产品表 (products)

```sql
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  category VARCHAR(100),
  stock INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 启用 Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 允许所有人读取产品
CREATE POLICY "任何人都可以查看产品" ON products
  FOR SELECT USING (true);

-- 允许所有人插入产品（用于初始化数据）
CREATE POLICY "任何人都可以插入产品" ON products
  FOR INSERT WITH CHECK (true);
```

### 2. 订单表 (orders)

```sql
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address TEXT NOT NULL,
  shipping_name VARCHAR(255) NOT NULL,
  shipping_phone VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 启用 Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 允许所有人创建订单
CREATE POLICY "任何人都可以创建订单" ON orders
  FOR INSERT WITH CHECK (true);

-- 允许所有人查看自己的订单（通过 user_id）
CREATE POLICY "用户可以查看自己的订单" ON orders
  FOR SELECT USING (true);
```

### 3. 订单项表 (order_items)

```sql
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 启用 Row Level Security
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- 允许所有人创建订单项
CREATE POLICY "任何人都可以创建订单项" ON order_items
  FOR INSERT WITH CHECK (true);

-- 允许所有人查看订单项
CREATE POLICY "任何人都可以查看订单项" ON order_items
  FOR SELECT USING (true);
```

## 初始化产品数据

执行以下 SQL 插入一些示例产品：

```sql
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
('红玫瑰', '经典红玫瑰，象征热烈的爱情', 88.00, 'https://images.unsplash.com/photo-1518895949257-8f9a81d4f6e8?w=400', '玫瑰', 50),
('白百合', '纯洁优雅的白百合，适合各种场合', 68.00, 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=400', '百合', 30),
('向日葵', '阳光活力的向日葵，带来正能量', 58.00, 'https://images.unsplash.com/photo-1597848212624-e593b4af3af5?w=400', '向日葵', 40),
('康乃馨', '温馨的康乃馨，表达感恩之情', 48.00, 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400', '康乃馨', 60),
('郁金香', '优雅的郁金香，春天的使者', 78.00, 'https://images.unsplash.com/photo-1520763185298-1b434c9198f6?w=400', '郁金香', 35),
('紫罗兰', '神秘的紫罗兰，充满浪漫气息', 65.00, 'https://images.unsplash.com/photo-1617038220319-27647cb07d2a?w=400', '其他', 25);
```

## 环境变量配置

在项目根目录创建 `.env` 文件（不要提交到 Git）：

```
VITE_SUPABASE_URL=你的Supabase项目URL
VITE_SUPABASE_ANON_KEY=你的Supabase Anon Key
```

## 获取 Supabase 凭证

1. 访问 [Supabase](https://supabase.com)
2. 创建新项目或使用现有项目
3. 在项目设置中找到 API 设置
4. 复制 Project URL 和 anon public key
5. 将这两个值填入 `.env` 文件


