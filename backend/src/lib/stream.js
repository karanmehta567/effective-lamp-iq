import { StreamChat } from 'stream-chat'
import { ENV } from './env.js'
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = ENV.STREAM_API_KEY
const apiSecretKey = ENV.STREAM_API_SECRET_KEY

if (!apiKey || !apiSecretKey) {
    throw new Error("Stream keys are missing!")
}
export const streamClient = new StreamClient(apiKey, apiSecretKey) // video-call
export const chatClient = StreamChat.getInstance(apiKey, apiSecretKey) //chat only

export const upsertUserStream = async (userData) => {
    try {
        await chatClient.upsertUser(userData)
        console.log("Added", userData)
    } catch (error) {
        console.log("Error inserting data", error)
    }
}
export const deleteUserStream = async (userId) => {
    try {
        await chatClient.deleteUser(userId)
        console.log("Deleted", userId)
    } catch (error) {
        console.log("Error occured while deleting", error)
    }
}