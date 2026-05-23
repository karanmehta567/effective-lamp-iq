import express from 'express'
import { createSession, endSession, getActiveSessions, getMyRecentSessions, getSessionThroughId, joinSession } from '../controllers/sessionController.js';
import { protectedRoute } from '../middleware/protectedRoute.js';

const router = express.Router()
router.post('/', protectedRoute, createSession)
router.get('/active', protectedRoute, getActiveSessions)
router.get('/my-active', protectedRoute, getMyRecentSessions)
router.get('/:id', protectedRoute, getSessionThroughId)
router.post('/:id/join', protectedRoute, joinSession)
router.post('/:id/end', protectedRoute, endSession)

export default router;