import mongoose from 'mongoose'
import { ENV } from './env.js'

export async function Connect2DB() {
    try {
        if (!ENV.DB_URL) {
            throw new Error("Could not found DB URL")
        }
        const result = await mongoose.connect(ENV.DB_URL)
        console.log("Connected with DB", result.connection.host)
    } catch (error) {
        // Don't hard-exit the process here. In local/dev environments the DB can
        // be temporarily unavailable; we still want the API to boot so clients
        // get a clear 5xx instead of "endpoint not found".
        console.log('Error occured while connecting', error)
        throw error
    }
}