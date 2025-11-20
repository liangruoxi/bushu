-- 创建一个数据库函数来更新产品库存
-- 这个函数会绕过 RLS 策略，允许匿名用户更新库存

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
