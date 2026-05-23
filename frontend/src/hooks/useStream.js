import { useState, useEffect } from "react";
import { StreamChat } from 'stream-chat'
import toast from "react-hot-toast";
import { initializeClient, disconnectClient } from "../lib/stream.js";
import { sessionApi } from "../api/sessions.js";

function useStreamClient(session, loadingSession, isHost, isParticipant) {
    const [streamClient, setStreamClient] = useState(null)
    const [call, setCall] = useState(null)
    const [chatClient, setChatClient] = useState(null)
    const [channel, setChannel] = useState(null)
    const [isInitializngCall, setInitialzingCall] = useState(true)

    useEffect(() => {
        let videoCall = null;
        let ChatInstance = null;
        const initCall = async () => {
            if (!session.callId) {
                return
            }
            if (!isHost && !isParticipant) {
                return;
            }
            try {
                const { token, userId, userName, userImage } = await sessionApi.getStreamToken()
                const client = await initializeClient({
                    id: userId,
                    name: userName,
                    image: userImage
                },
                    token)
                setStreamClient(client)
                videoCall = client.call("default", session.callId)
                await videoCall.join({ create: true })
                setCall(videoCall)
                const apiKey = import.meta.env.VITE_STREAM_API_KEY
                ChatInstance = StreamChat.getInstance(apiKey)
                await ChatInstance.connectUser({
                    id: userId,
                    name: userName,
                    image: userImage
                },
                    token)
                setChatClient(ChatInstance)
                const chatChannel = ChatInstance.channel("messaging", session.callId)
                await chatChannel.watch()
                setChannel(chatChannel)
            } catch (error) {
                toast.error('Failed to join video call')
                console.log("Error was", error)
            } finally {
                setInitialzingCall(false)
            }
        }
        if (session && !loadingSession) {
            initCall()
        }
        // cleanup
        return () => {
            (
                async () => {
                    try {
                        if (videoCall) await videoCall.leave()
                        if (ChatInstance) await ChatInstance.disconnectUser()
                        await disconnectClient()
                    } catch (error) {
                        console.log("Error cleaning-up", error)
                    }
                }
            )();
        }
    }, [session, loadingSession, isHost, isParticipant])
    return {
        streamClient,
        call,
        chatClient,
        channel,
        isInitializngCall
    }
}
export default useStreamClient