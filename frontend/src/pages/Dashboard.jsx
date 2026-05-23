import { useUser } from "@clerk/react";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  useActiveSessions,
  useCreateSession,
  useRecentSessions,
} from "../hooks/useSession";
import Navbar from "../components/Navbar.jsx";
import StatsCard from "../components/StatsCard.jsx";
import ActiveSessions from "../components/ActiveSessions.jsx";
import RecentSession from "../components/RecentSession.jsx";
import CreateSessionModal from "../components/CreateSession.jsx";
import WelcomeSession from "../components/WelcomeSession.jsx";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [showCreateModal, setShowModal] = useState(false);
  const [roomConfig, setRoomConfig] = useState({ problem: "", difficulty: "" });

  const { data: activeSessionData, isLoading: loadingActiveSessiondata } =
    useActiveSessions();
  const { data: recentSessiondata, isLoading: loadingRecentSessionData } =
    useRecentSessions();

  console.log(activeSessionData);
  const createSessionTanStack = useCreateSession();
  const handleCreateRoom = () => {
    if (!roomConfig.problem || !roomConfig.difficulty) {
      return;
    }
    createSessionTanStack.mutate(
      {
        problem: roomConfig.problem,
        difficulty: roomConfig.difficulty.toLowerCase(),
      },
      {
        onSuccess: (data) => {
          setShowModal(false);
          navigate(`/session/${data.session._id}`);
        },
        onError: (error) => {
          console.log("the error is", error);
        },
      },
    );
  };
  const userInSessionChecker = (session) => {
    if (!user.id) {
      return false;
    }
    return (
      session.host?.clerkId === user.id ||
      session.participant?.clerkId === user.id
    );
  };
  const activeSessions = activeSessionData?.sessions || [];
  const recentSession = recentSessiondata?.sessions || [];
  return (
    <>
      <div className="min-h-screen bg-base-300">
        <Navbar />
        <WelcomeSession onCreateSession={() => setShowModal(true)} />
        {/* Grid Layout */}
        <div className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <StatsCard
              activeSessionCount={activeSessions.length}
              recentSessionCount={recentSession.length}
            />
            <ActiveSessions
              sessions={activeSessions}
              isLoading={loadingActiveSessiondata}
              isUserInSession={userInSessionChecker}
            />
          </div>
          {/* Recent Session */}
          <RecentSession
            sessions={recentSession}
            isLoading={loadingRecentSessionData}
          />
        </div>
      </div>
      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowModal(false)}
        roomConfig={roomConfig}
        setRoomConfig={setRoomConfig}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionTanStack.isPending}
      />
    </>
  );
};

export default Dashboard;
