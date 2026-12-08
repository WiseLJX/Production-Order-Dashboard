CREATE TABLE IF NOT EXISTS production_orders (
  order_id TEXT PRIMARY KEY,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress')),
  due_date DATE NOT NULL
);

-- Disable RLS & grant access for backend service_role
ALTER TABLE production_orders DISABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE production_orders TO service_role;


INSERT INTO production_orders (order_id, product_name, quantity, status, due_date)
VALUES
  ('OI001', 'Industrial Servo Motor', 50, 'Pending', '2026-12-15'),
  ('OI002', 'CNC Aluminum Housing', 120, 'In Progress', '2026-12-18'),
  ('OI003', 'Hydraulic Valve Assembly', 30, 'Pending', '2026-12-22')
ON CONFLICT (order_id) DO NOTHING;