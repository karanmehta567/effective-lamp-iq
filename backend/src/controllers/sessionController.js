import { chatClient, streamClient } from "../lib/stream.js"
import { Session } from "../model/Session.js"
export async function createSession(req, res) {
    try {
        const { problem, difficulty } = req.body
        const userId = req.user._id //mongo db id of user
        const clerkId = req.user.clerkId

        if (!problem || !difficulty) {
            return res.status(400).json({ message: 'Problem and difficulty are required' })
        }
        // sampark(call-id)
        const callId = `session-${Date.now()}_${Math.random().toString(36).substring(7)}`

        // create session
        const session = await Session.create(
            {
                problem,
                difficulty,
                host: userId,
                callId: callId
            }
        )

        // create video call feature
        await streamClient.video.call('default', callId).getOrCreate({
            data: {
                created_by: {
                    id: clerkId
                },
                custom: { problem, difficulty, sessionId: session._id.toString() }
            }
        })
        // chat messaging client
        const channel = chatClient.channel("messaging", callId, {
            name: `${problem}-Session`,
            created_by_id: clerkId,
            members: [clerkId]
        })
        await channel.create()
        return res.status(201).json({ session })
    } catch (error) {
        console.log("Error creating channel", error.message)
        res.status(500).json({ message: 'Something unexpected occured while creating channel' })
    }
}
export async function getActiveSessions(_, res) {
    try {
        const sessions = await Session.find({ status: 'active' })
            .populate("host", "name profileImage email clerkId")
            .populate("participant", "name profileImage email clerkId")
            .sort({ createdAt: -1 })
            .limit(20)
        return res.status(200).json({ sessions })
    } catch (error) {
        console.log("Error in getting active sessions", error.message)
        return res.status(500).json({ message: 'Invalid Servor error in active sessions field' })
    }
}
export async function getMyRecentSessions(req, res) {
    try {
        const userId = req.user._id
        //get sessions in which I am user ya host
        const sessions = await Session.find({
            status: 'finished',
            $or: [{ host: userId }, { participant: userId }]
        }).sort({ createdAt: -1 }).limit(20)
        return res.status(200).json({ sessions })
    } catch (error) {
        console.log("Error in getting recent sessions", error.message)
        return res.status(500).json({ message: 'Invalid Servor error in recent sessions field' })
    }
}
export async function getSessionThroughId(req, res) {
    try {
        const { id } = req.params
        const sessions = await Session.findById(id)
            .populate('host', "name email profileImage clerkId")
            .populate('participant', "name email profileImage clerkId")

        if (!sessions) {
            return res.status(400).json({ message: 'Session not found' })
        }
        return res.status(200).json({ sessions })
    } catch (error) {
        console.log("Error in session through id", error.message)
        return res.status(500).json({ message: 'Invalid Servor error in session id field' })
    }
}
export async function joinSession(req, res) {
    try {
        const { id } = req.params
        const userId = req.user._id
        const clerkId = req.user.clerkId
        const session = await Session.findById(id)
        if (!session) {
            return res.status(400).json({ message: 'Session not found' })
        }
        if (session.status !== 'active') {
            return res.status(400).json({ message: 'Cannot join completed session' })
        }
        if (session.host.toString() === userId.toString()) {
            return res.status(400).json({ message: 'Host cannot join their own meeting as participant' })
        }
        if (session.participant) {
            return res.status(409).json({ message: "Session is full" })
        }
        session.participant = userId
        await session.save()

        const channel = chatClient.channel('messaging', session.callId)
        await channel.addMembers([clerkId])
        return res.status(200).json({ session })
    } catch (error) {
        console.log("Error in joining session", error.message)
        return res.status(500).json({ message: 'Error entering session' })
    }
}
export async function endSession(req, res) {
    try {
        const { id } = req.params
        const userId = req.user._id

        const session = await Session.findById(id)
        if (!session) {
            return res.status(404).json({ message: 'Session not found' })
        }
        // only host can end the session
        if (session.host.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Only Host can end the session,YOU are not Host!' })
        }
        // check if session is already finished
        if (session.status === 'finished') {
            return res.status(403).json({ message: 'Session already finished' })
        }
        // delete stream video call too
        const call = streamClient.video.call('default', session.callId)
        await call.delete({ hard: true })

        // delete chat channel too
        const channel = chatClient.channel('messaging', session.callId)
        await channel.delete()
        session.status = 'finished'
        await session.save()
        res.status(200).json({ session, message: 'Ended succesfully!' })
    } catch (error) {
        console.log("Error in ending session", error.message)
        return res.status(500).json({ message: 'Error ending session' })
    }
}
