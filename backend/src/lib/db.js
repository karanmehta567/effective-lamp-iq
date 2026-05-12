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
        console.log('Error occured while connecting', error)
        process.exit(1);
    }
}