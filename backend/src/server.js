import express from 'express'
import { ENV } from './lib/env.js';
import path from 'path'
import cors from 'cors'
import { serve } from 'inngest/express'
import { Connect2DB } from './lib/db.js';
import { clerkMiddleware } from '@clerk/express'
import { inngest, functions } from './lib/inngest.js';
import chatRoutes from './routes/chatRoutes.js'
import sessionRoutes from './routes/sessionRoutes.js'

const app = express();
const __dirname = path.resolve()

// Middlewares
app.use(express.json())
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }))
app.use(clerkMiddleware())
app.use('/api/inngest', serve({ client: inngest, functions }))
app.use('/api/chat', chatRoutes)
app.use('/api/sessions', sessionRoutes)

// make app ready for production as well
if (ENV.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}
const startServer = async () => {
    try {
        const port = ENV.PORT || 3000

        // Start HTTP server even if DB is temporarily down.
        app.listen(port, () => {
            console.log(`Server runing on port : ${port}`)
        })

        // Connect DB in background; if it fails, keep API up.
        Connect2DB().catch((error) => {
            console.error("DB connection failed; API is running without DB.", error?.message || error)
        })
    } catch (error) {
        console.error("Error starting the server", error)
    }
}
startServer()