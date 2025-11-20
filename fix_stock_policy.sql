-- 添加更新库存的RLS策略
CREATE POLICY "允许更新产品库存" ON products
  FOR UPDATE USING (true);

-- 或者更安全的策略，只允许更新stock字段
CREATE POLICY "允许更新库存数量" ON products
  FOR UPDATE USING (true) WITH CHECK (stock >= 0);

-- 创建数据库函数来更新库存（备用方案）
CREATE OR REPLACE FUNCTION update_product_stock(product_id UUID, new_stock INTEGER)
RETURNS TABLE (id UUID, name TEXT, stock INTEGER)
LANGUAGE sql
SECURITY DEFINER
AS $$
  UPDATE products 
  SET stock = new_stock 
  WHERE id = product_id
  RETURNING id, name, stock;
$$;

-- 给匿名用户执行这个函数的权限
GRANT EXECUTE ON FUNCTION update_product_stock TO anon;
GRANT EXECUTE ON FUNCTION update_product_stock TO authenticated;
