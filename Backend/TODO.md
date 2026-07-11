# Backend build checklist

- [ ] Create `Backend/.env.example`
- [x] Implement `Backend/config/db.js` (mysql2 pool)
- [x] Implement `Backend/server.js` (Express on :5000, CORS, JSON, routes, uploads serving)

- [x] Implement JWT auth middleware
- [x] Implement auth routes/controllers (register, login)

- [x] Implement users routes/controllers (me/profile update)
- [x] Implement posts routes/controllers (CRUD + image upload)
- [x] Implement comments routes/controllers (CRUD)
- [x] Implement likes routes/controllers (toggle + counts)
- [x] Implement bookmarks routes/controllers (CRUD)

- [x] Implement SQL schema `Backend/sql/journaler.sql`

- [x] Implement shared response format helpers (optional)

- [ ] Ensure all endpoints are mounted under `/api`
- [x] Ensure uploaded images are served via `/uploads` using `app.use('/uploads', express.static('uploads'))`

- [ ] Provide Postman/ThunderClient collections guidance (endpoint list)
- [ ] Sanity test: run backend + hit all routes once

