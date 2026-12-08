# Production-Order-Dashboard
# Setup instructions
run the code need to using the terminal to prompt
npm install
npm run dev

# note
before run need to paste the SUPABASE_SERVICE_ROLE_KEY, because the secret and public key can't to commit to the github.
-open backend file
-supabaseLink.env and change the SUPABASE_SERVICE_ROLE_KEY

# Prerequisites
- **Node.js** (v18+ recommended)
- A **Supabase** project with a `production_orders` table

# Database setup
Run the following SQL in your Supabase **SQL Editor** to create the table and expose it to the Data API:

'CREATE TABLE production_orders (
  order_id TEXT PRIMARY KEY,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  status TEXT NOT NULL DEFAULT 'Pending',
  due_date DATE NOT NULL
);

ALTER TABLE production_orders DISABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE production_orders TO service_role;'

# Backend setup
Navigate to the backend directory and install dependencies
 cd backend
 npm install

Create a .env file in backend/ (you can copy from backend/.env.example) and add your Supabase credentials
  PORT=3000
  SUPABASE_URL=your_supabase_project_url
  SUPABASE_SERVICE_ROLE_KEY=your_supabase_secret_key

Start the Express server
  node server.js

# Frontend setup
Open a new terminal in the project root directory and install dependencies
  npm install
  npm run dev

# Technologi choice
Frontend — Vue 3 (Composition API) + TypeScript: Chosen for reactive UI updates, modular Single-File Components (OrderForm.vue, OrderList.vue), and compile-time type safety when modeling order payloads.

State Management — Pinia: Selected over Vuex for its lightweight API, native TypeScript inference, and centralized handling of async API calls (fetchOrders, addOrder, toggleOrderStatus) with optimistic UI state synchronization.

Backend — Node.js & Express: Acts as a secure REST API gateway between the browser and the database. Routing database requests through Express keeps the Supabase service_role secret key strictly on the server rather than exposing it in client-side bundles.

Database — Supabase (PostgreSQL): Chosen because production orders have structured, relational fields (order_id, product_name, quantity, status, due_date) that benefit from ACID compliance, strict column constraints, and managed cloud hosting.

# High-Level Architecture Overview
+-----------------------+       HTTP / JSON (REST)       +-------------------------+      Supabase JS SDK      +-----------------------+
|   Vue 3 + Pinia SPA   |  <-------------------------->  |  Node.js + Express API  |  <--------------------->  | Supabase (PostgreSQL) |
|   (localhost:5173)    |   GET / POST / PATCH /orders   |    (localhost:3000)     |      HTTPS / Data API     |  (production_orders)  |
+-----------------------+                                +-------------------------+                           +-----------------------+

Presentation Layer (Vue 3): Handles form validation (non-empty product name, quantity > 0, valid due date), auto-generates sequential order IDs, and renders status badges/actions.

State & API Layer (Pinia Store): Maps frontend TypeScript interfaces (Order_Id, Product_Name) to snake_case backend payloads (order_id, product_name) and keeps UI state synced with server responses.

Service & Data Layer (Express + Supabase): Validates incoming HTTP requests (GET /api/orders, POST /api/orders, PATCH /api/orders/:orderId/status) and persists records in PostgreSQL.
 
# scalability and potential improvements 
Pagination & Server-Side Filtering: Currently, GET /api/orders fetches all orders sorted by order_id. As order volume grows, implementing cursor/offset pagination (LIMIT/OFFSET) and query filters (?status=Pending) will keep response payloads small.

Caching Layer (Redis): Introducing Redis to cache GET /api/orders responses with automatic cache invalidation on POST/PATCH mutations would significantly reduce database read load under high concurrency.

Database-Level ID Generation & Concurrency: Moving sequential ID generation (OI001, OI002) from the client to a PostgreSQL SEQUENCE or trigger prevents race conditions if multiple operators create orders simultaneously.

Authentication & Role-Based Access Control (RBAC): Adding JWT authentication (e.g., Supabase Auth) so only authorized floor supervisors can toggle order statuses or modify records.

Horizontal Scaling: Because the Express backend is stateless, multiple instances can be deployed behind a reverse proxy or load balancer (e.g., Nginx / cloud load balancer) to handle increased traffic.

# assumptions made during development
Two-State Production Workflow: Order lifecycle transitions are scoped strictly to toggling between Pending and In Progress via a single action button, with all newly created orders defaulting to Pending.

Single-Tenant Internal Tool: The dashboard is assumed to run in an internal factory/operations environment without multi-user login isolation, so the backend authenticates to Supabase via a server-side service_role key.

Unique Sequential Order IDs: Order IDs follow a deterministic OI + 3-digit zero-padded format (OI001, OI002, ...) derived from existing order count, assuming single-session creation during evaluation.

Local Development Ports: Frontend and backend are assumed to run locally on standard ports (5173 and 3000) with CORS enabled on the Express server.

# Ai Usage Log
I using gemini only
I using ai to teach me the vue.js and node.js bacause before i using this two language I only know node.js for javascript, and using html+css for frontend. I never try using express to connect supabase before this i using another way so i need to learn again and i think i will do myself and using ai to increase efficiency。
