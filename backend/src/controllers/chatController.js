import { chatClient } from "../lib/stream.js";

export async function getStreamToken(req, res) {
    try {
        // clerkid usage only
        const token = chatClient.createToken(req.user.clerkId)
        res.status(200).json({
            token,
            userName: req.user.name,
            userId: req.user.clerkId,
            userImage: req.user.image
        })
    } catch (error) {
        res.status(500).json({ message: 'Internal error' })
        console.log('Error generating token', error)
    }
}