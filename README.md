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

### Database Schema & Seed Data
The complete PostgreSQL schema and sample seed data are provided in `schema.sql`.
Run the contents of `schema.sql` in the Supabase **SQL Editor** to create the `production_orders` table and populate initial sample records (`OI001`–`OI003`).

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

## 6. Unit Tests & Testing Strategy

### Testing Strategy
To ensure reliability across both client state transitions and backend persistence without requiring live database mutations during automated test runs, the testing strategy follows a **layered approach**:

1. **Unit Testing (Pinia Store & Business Logic):**
   - **Scope:** Tests `useOrderStore` actions (`fetchOrders`, `addOrder`, `toggleOrderStatus`) in isolation using **Vitest** with mocked `fetch` responses.
   - **Key Assertions:** Verifies snake_case-to-PascalCase field mapping (`order_id` $\rightarrow$ `Order_Id`), optimistic/synchronized state updates, and strict two-state transitions (`Pending` $\leftrightarrow$ `In Progress`).
2. **Form Input Validation Testing:**
   - **Scope:** Verifies `OrderForm.vue` boundary conditions—rejecting empty/whitespace product names, non-positive quantities ($\le 0$), and missing due dates before any network request is dispatched.
3. **API & Integration Smoke Testing:**
   - **Scope:** Validates Express REST endpoints (`GET /api/orders`, `POST /api/orders`, `PATCH /api/orders/:orderId/status`) against Supabase PostgreSQL constraints, ensuring proper HTTP status codes (`200`, `201`, `400`, `500`) and persistence across page reloads.

### Running the Unit Tests
Run the frontend unit test suite from the project root directory:
bash
npm test

# Ai Usage Log
Throughout this project, **Google Gemini** was used as a pair-programming and debugging assistant across key development milestones. Below is a structured log of the representative prompts, key outputs, and how they were adapted into the codebase.

I using the chatgpt to help me to do the readme

### 1. Supabase Data API & Backend Debugging
- **Prompt Provided:**
  > "My Express backend returns a 500 error / permission denied when querying the `production_orders` table in Supabase even when using the service role key. How do I expose the table and fix permissions?"
- **Relevant AI Output:**
  > Suggested checking Supabase **Integrations -> Data API -> Settings -> Exposed tables** to ensure `production_orders` is enabled, disabling Row Level Security (`ALTER TABLE production_orders DISABLE ROW LEVEL SECURITY;`) or granting explicit permissions (`GRANT ALL ON TABLE production_orders TO service_role;`), and isolating secrets via `.gitignore` and `.env.example`.
- **How It Was Incorporated / Modified:**
  - Enabled `production_orders` in the Supabase Data API settings and executed the `GRANT` SQL statements.
  - Added `.env` and `*.env` to `.gitignore` to prevent secret key revocation on GitHub pushes, and created `backend/.env.example` for safe repository submission.

### 2. Pinia Store Unit Testing (Vitest)
- **Prompt Provided:**
  > "Write Vitest unit tests for my Pinia store to test fetching orders and toggling order status between Pending and In Progress without hitting the live database."
- **Relevant AI Output:**
  > Provided a `vitest` test suite using `setActivePinia(createPinia())` and `vi.stubGlobal('fetch', ...)` to mock API responses and verify state updates.
- **How It Was Incorporated / Modified:**
  - Replaced the generic `useOrderStore` and `global.fetch` in the AI's boilerplate with the actual store name (`ProductOrderData`) and `vi.stubGlobal` to satisfy strict browser TypeScript checks.
  - Aligned mock payload keys (`order_ID` instead of `order_id`, lowercase `status` instead of `Status`) and added optional chaining (`store.orders[0]?.status`) to match `productOrder` interface definitions in `src/stores/productStores.ts`.

### 3. Database Schema & Engineering Documentation
- **Prompt Provided:**
  > "Help me structure a `schema.sql` file with seed data and draft documentation sections covering technical choices, architecture, scalability, and testing strategy."
- **Relevant AI Output:**
  > Generated a PostgreSQL `CREATE TABLE` + `INSERT` seed script and a structured markdown outline detailing the 3-tier Vue 3 / Express / Supabase architecture and scaling strategies (Redis caching, pagination, database sequences).
- **How It Was Incorporated / Modified:**
  - Saved the SQL definitions to `backend/schema.sql` and adjusted constraints/column definitions to match the exact fields used by the Express endpoints.
  - Reviewed and tailored the architecture diagram, development assumptions, and testing strategy in `README.md` to accurately reflect the final implementation.

url gemini : https://share.gemini.google/N8h9gxpcZQVO
url chatgpt: https://chatgpt.com/share/6b1827bb-34d4-83ec-a4fa-eb789dd6c500


## 6. Leadership and Ownership

Technical Decisions and Justifications

1. Framework Selection (Vue.js)

I chose Vue.js because I wanted to follow the technical requirements and expectations of this assessment. Although I am more familiar with HTML and could potentially achieve a more polished result using technologies I am comfortable with, I saw this as an opportunity to work with Vue.js and demonstrate my ability to adapt to the project's requirements.

2. Data Storage (Database)

I prefer using a database because it provides a more reliable and structured way to store and manage data. Compared to temporary storage, a database helps prevent data loss and allows information to remain available even after the application is closed or restarted.

3. Code Structure and Design

I decided to separate the CSS and Vue code into different files to keep the project clean and organized. This reduces unnecessary code in a single file and makes it easier for developers to focus on specific parts of the application. For example, when reviewing the Vue logic, developers can directly access the relevant code without having to go through large amounts of CSS.

I believe this approach improves readability, maintainability, and the overall development experience.

4. Future Scalability

If the number of users increases in the future, my priority would be to maintain the application's stability and reliability. I would evaluate whether the current database and hosting services can handle the increased workload. For example, I may consider upgrading to a paid Supabase plan or exploring alternative services that provide better performance, scalability, and reliability.

My decision would depend on the application's actual requirements, usage, and budget.

5. Problem-Solving and Debugging

When encountering bugs, I would first investigate the problem independently by reviewing the code and identifying the possible cause. If I am unable to resolve the issue on my own, I would use AI tools as an additional resource to help analyze the problem, understand possible solutions, and improve my debugging process.

However, I would still review and test the suggested solutions before implementing them to ensure that they are correct and suitable for the project.


## 7. Bonus – User Experience Improvement
Order Form and Order Table Toggle
As an additional feature, I implemented a toggle button that allows users to switch between the Order Form and Order Table views.

This provides a simpler and cleaner user experience by allowing users to focus on one section at a time instead of displaying everything on the screen simultaneously. Users can easily switch between creating new orders and viewing existing orders with a single click.

Although this is a small enhancement, I believe it improves the dashboard's usability, keeps the interface organized, and makes order management more convenient.