# PLP Bookstore Project - Week 1

## Project Overview
This project demonstrates MongoDB fundamentals including CRUD operations, aggregation, indexing, and performance testing.

**Database:** plp_bookstore  
**Collection:** books  

---

## Files in this project
- `insert_books.js` → Script to insert sample book documents.
- `queries.js` → Script with MongoDB queries, aggregation pipelines, and indexing examples.
- `README.md` → This file.

---

## How to Run

1. Insert sample books:

```powershell
node insert_books.js

Run queries (use mongosh):

powershell

mongosh --file queries.js
Indexing & Explain Performance
Step A: Without Index
db.books.dropIndex("idx_title")
db.books.find({ title: "Clean Code" }).explain("executionStats")


Expect stage = COLLSCAN, high totalDocsExamined, longer execution time.

Step B: With Index
db.books.createIndex({ title: 1 }, { name: "idx_title" })
db.books.find({ title: "Clean Code" }).explain("executionStats")


Expect stage = IXSCAN, fewer documents scanned, faster execution.