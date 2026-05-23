import { useMutation, useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { sessionApi } from "../api/sessions.js"

export const useActiveSessions = () => {
    const result = useQuery({
        queryKey: ["activeSessions"],
        queryFn: () => sessionApi.getActiveSessions(),
        onError: (error) => console.log('SOME ERROR OCCURED', error.response?.data?.message)
    })
    return result
}
export const useCreateSession = () => {
    const result = useMutation({
        mutationKey: ['createSession'],
        mutationFn: (data) => sessionApi.createSession(data),
        onSuccess: () => toast.success('Session created successfully'),
        onError: (error) => toast.error(error.response?.data?.message || "Failed to create session")
    })
    return result
}
export const useRecentSessions = () => {
    const result = useQuery({
        queryKey: ["recentSession"],
        queryFn: () => sessionApi.getMyRecentSessions()
    })
    return result
}
export const useSessionById = (id) => {
    const result = useQuery({
        queryKey: ["getSessionById", id],
        queryFn: () => sessionApi.getSessionById(id),
        enabled: !!id,
        refetchInterval: 5000
    })
    return result
}
export const useJoinById = () => {
    return useMutation({
        mutationKey: ['JoinById'],
        mutationFn: sessionApi.joinSession,
        onSuccess: () => toast.success("User Joined Successfully"),
        onError: (error) => toast.error(error.response?.data?.message || "Failed to join session")
    })
}
export const useEndSession = () => {
    return useMutation({
        mutationKey: ["endSessioById"],
        mutationFn: sessionApi.endSession,
        onSuccess: () => toast.success("Ended Session"),
        onError: (error) => toast.error(error.response?.data?.message || "Failed to end session")
    })
}