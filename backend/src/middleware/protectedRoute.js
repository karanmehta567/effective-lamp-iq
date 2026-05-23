import { getAuth } from "@clerk/express";
import User from "../model/User.js";

export const protectedRoute = async (req, res, next) => {
    try {
        const { userId } = getAuth(req);
        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const user = await User.findOne({
            clerkId: userId
        });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        req.user = user;

        next();
    } catch (error) {
        console.log("Error in protectedRoute middleware", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};