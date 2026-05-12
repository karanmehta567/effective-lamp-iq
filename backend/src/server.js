import express from 'express'
import { ENV } from './lib/env.js';
import path from 'path'
import { Connect2DB } from './lib/db.js';

const app = express();
const __dirname = path.resolve()
app.get('/', (req, res) => {
    res.status(200).json({ message: "Success hogeya" })
})
// make app ready for production as well
if (ENV.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}
const startServer = async () => {
    try {
        await Connect2DB()
        app.listen(ENV.PORT, () => {
            console.log(`Server runing on port ${ENV.PORT}`)
        })
    } catch (error) {
        console.error("Error starting the server", error)
    }
}
startServer()