# Nova Technologies & Trading — REST API Reference

## Public Endpoints (No Auth Required)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health/` | Service health check |
| `GET` | `/api/content/settings/` | Public website settings (hero, contact info, footer, social links) |
| `GET` | `/api/content/pages/?page_key=about` | Public page content sections |
| `GET` | `/api/catalogue/categories/` | Published product categories |
| `GET` | `/api/catalogue/brands/?category=<slug>` | Visible brands (optionally filtered by category) |
| `GET` | `/api/catalogue/products/?category=&brand=&search=` | Published/Approved products only |
| `GET` | `/api/catalogue/products/<slug>/` | Product detail + features, specs, datasheets, related products |
| `GET` | `/api/services/` | Published ELV services |
| `POST` | `/api/enquiries/submit/` | Submit enquiry (multipart/form-data or JSON), saves to DB, triggers WhatsApp |

## Admin Endpoints (Django Session Auth + `is_staff` Required)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/auth/csrf/` | Issue CSRF cookie |
| `POST` | `/api/auth/login/` | Admin session login |
| `POST` | `/api/auth/logout/` | Admin session logout |
| `GET` | `/api/auth/me/` | Current authenticated admin user |
| `CRUD` | `/api/admin/catalogue/products/` | Manage all products (`publish`, `archive`, `bulk-status` actions) |
| `CRUD` | `/api/admin/catalogue/categories/` | Manage categories |
| `CRUD` | `/api/admin/catalogue/brands/` | Manage brands |
| `CRUD` | `/api/admin/services/` | Manage services |
| `CRUD` | `/api/admin/enquiries/` | Manage enquiries, `add-note`, `retry-whatsapp`, `export-csv`, private attachment download |
| `GET/PATCH` | `/api/admin/content/settings/` | Edit homepage hero, contact details, footer |
| `CRUD` | `/api/admin/content/pages/` | Edit About page sections |
