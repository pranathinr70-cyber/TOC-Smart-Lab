// server.js – Express backend for TOC Smart Lab
// Serves API routes and the production frontend build

import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import apiRouter from './routes.js'
import { getDb, closeDb } from './db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const PORT = process.env.PORT || 3001
const app = express()

// ── Middleware ──────────────────────────────────────────────────────────────

app.use(cors())
app.use(express.json({ limit: '2mb' }))

// Request logging (development)
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`)
  }
  next()
})

// ── API Routes ─────────────────────────────────────────────────────────────

app.use('/api', apiRouter)

// ── Serve production frontend build ────────────────────────────────────────

const distPath = join(__dirname, '..', 'dist')
app.use(express.static(distPath))

// SPA fallback — serve index.html for any non-API route
app.get('{*path}', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(join(distPath, 'index.html'))
  }
})

// ── Initialize database and start server ───────────────────────────────────

getDb() // Initialize database and create tables

const server = app.listen(PORT, () => {
  console.log('')
  console.log('  ┌─────────────────────────────────────────────┐')
  console.log('  │                                             │')
  console.log('  │   🧪 TOC Smart Lab — Backend Server         │')
  console.log('  │                                             │')
  console.log(`  │   Local:  http://localhost:${PORT}/             │`)
  console.log('  │   DB:     SQLite (server/toc_smartlab.db)   │')
  console.log('  │   API:    /api/health                       │')
  console.log('  │                                             │')
  console.log('  └─────────────────────────────────────────────┘')
  console.log('')
})

// ── Graceful shutdown ──────────────────────────────────────────────────────

const shutdown = () => {
  console.log('\n[Server] Shutting down...')
  closeDb()
  server.close(() => {
    console.log('[Server] Closed.')
    process.exit(0)
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
