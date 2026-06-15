# 🌾 Krushi Uttapana Bazar Samiti — v3.0
## Professional Stock Broker ERP (Spring Boot + MySQL + HTML/CSS/JS)

---

## ✅ Prerequisites

| Tool | Version | Download |
|------|---------|---------|
| Java | 17+ | https://adoptium.net/ |
| Maven | 3.8+ | https://maven.apache.org/download.cgi |
| MySQL | 8.0+ | https://dev.mysql.com/downloads/mysql/ |

---

## 🚀 Setup Steps

### Step 1 — Create the Database
```sql
CREATE DATABASE krushi_bazar_db;
```

### Step 2 — Set Your MySQL Password
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=root   ← change to your MySQL password
```

### Step 3 — Start the Backend
```bash
cd backend
mvn spring-boot:run
```
Wait for `Started KrushiBazarApplication`. Backend runs at **http://localhost:8080**

Or just run `start-backend.bat` (Windows) / `./start-backend.sh` (Mac/Linux).

### Step 4 — Open the Frontend
Double-click `frontend/index.html` (Chrome recommended).

---

## 🆕 What's New in v3.0

### 1. Fixed Calculation Engine (Most Important)
- **Total Amount = Quantity × Rate Per Unit** — guaranteed correct for every unit:
  - 50 Kg × ₹25 = ₹1,250
  - 3 Quintal × ₹4,000 = ₹12,000
  - 10 Bag × ₹500 = ₹5,000
- Live "formula preview" shown under every total field
- Calculation is verified **both** in the browser (instant feedback) and on the server (`CalcUtil`, authoritative)
- Same engine reused across **Purchase, Sale, Labour** and **Stock**

### 2. Sale Module
- Product + variety selection, stock-aware
- **Stock validation** — cannot sell more than what's currently available (checked live and re-verified on save)
- Advance Paid / Pending Amount auto-calculated
- **Profit / Loss** per sale = Sale Total − (Avg. Purchase Rate × Qty)
- Sale history table with full financial columns

### 3. Expense Module
- Categories: Labour Expense, Administration Expense, Sundry Expense, Transport Expense, Other Expense
- Fields: Expense Name, Type, Amount, Date, Description, Payment Status (Paid/Pending/Partial), Paid To, Payment Mode, Reference No.
- Dashboard cards: Total Expense, This Month's Expense, Paid, Pending

### 4. Stock Management (New Module)
- Product-wise: Purchased, Sold, Remaining stock (normalized to Kg for fair comparison across units)
- Average purchase rate & estimated stock value
- Pending sale receivables per product
- "Out of Stock" / "In Stock" indicators

### 5. Validation Everywhere
- **Backend**: Jakarta Validation annotations on every model (`@NotBlank`, `@NotNull`, `@DecimalMin`, `@Pattern`) + global exception handler returns clean field-level errors
- **Frontend**: live regex validation with green/red hints for mobile, Aadhar, pincode, GST, PAN, IFSC, bank account, vehicle number
- Duplicate prevention: farmer mobile number, company name, transport vehicle number
- No negative values, no zero quantity/rate accepted

### 6. Professional UI
- Fixed sidebar navigation grouped by workflow (Overview / Purchase Side / Sales Side / Operations)
- Modern color system, card-based stats, smooth hover states
- Responsive — collapses to a hamburger menu on mobile/tablet
- Consistent badges, alerts, empty states, loading spinners

### 7. Performance
- HikariCP connection pool tuned in `application.properties`
- `@JsonIgnore` on back-references to avoid heavy/circular JSON payloads
- Response compression enabled
- Indexed/unique constraints on lookup columns (vehicle number, farmer code, company code)

### 8. Address Selection — Cascading Dropdowns (New)
- **Farmer Address**: State → District → Taluka → Village, fully cascading and searchable
  - Maharashtra has complete data: all 33 districts, all talukas, and villages for major talukas (Nagpur district fully detailed as requested, e.g. Hingna → Wanadongri, Gumgaon, Adegaon, etc.)
  - If a village isn't in the list, type it and pick "Use as custom village" — it's still tied to the selected Taluka
  - Selecting a new State/District/Taluka automatically clears and reloads the dependent dropdowns
- **Company Address**: State → District (2-level), since companies are usually city-based; City and Street Address remain free-text
- All 28 states + 8 union territories are available in the State dropdown; for states other than Maharashtra, pick the District from the list (Taluka/Village can be typed manually for now)
- Data lives in `frontend/data/locations.js` — extend the `LOCATION_DATA` object with more districts/talukas/villages anytime; the dropdowns pick it up automatically

---

## 🗄️ Database Tables (Auto-Created)
`farmers` · `purchases` · `companies` · `sales` · `transports` · `labour_expenses` · `expenses`

---

## 🌐 API Reference

| Module | Base URL | Notes |
|--------|----------|-------|
| Dashboard | `GET /api/dashboard` | Aggregated summary for the dashboard |
| Stock | `GET /api/stock` | Product-wise stock summary |
| Stock | `GET /api/stock/available/{product}` | Live available stock (Kg) for one product |
| Farmers | `/api/farmers` | Full CRUD + `/search?name=` |
| Purchases | `/api/purchases` | Full CRUD + `/farmer/{id}` |
| Companies | `/api/companies` | Full CRUD + `/search?name=` |
| Sales | `/api/sales` | Full CRUD + `/company/{id}` — validates stock & computes P/L |
| Transport | `/api/transports` | Full CRUD + `/vehicle/{number}` + `/upsert` + `/search?query=` |
| Labour | `/api/labour` | Full CRUD |
| Expenses | `/api/expenses` | Full CRUD + `/type/{type}` |

---

## ⚠️ Troubleshooting

- **Backend won't start** → check Java 17+, MySQL running, correct password in `application.properties`
- **"Cannot connect to backend"** → start backend first (`mvn spring-boot:run`), then open `index.html`
- **Port already in use** → change `server.port=8080` to another port (also update `API` constant at top of `index.html`'s `<script>`)
- **Validation errors on save** → check the red hints under each field; all formats are shown in tooltips/placeholders
