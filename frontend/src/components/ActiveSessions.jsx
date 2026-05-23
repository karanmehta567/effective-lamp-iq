import {
  ArrowRightIcon,
  Code2Icon,
  CrownIcon,
  SparklesIcon,
  ZapIcon,
  LoaderIcon,
  Users2Icon,
} from "lucide-react";
import { Link } from "react-router";
import { difficultyUtil } from "../lib/problem-diff";

function ActiveSessions({ sessions, isLoading, isUserInSession }) {
  return (
    <div className="lg:col-span-2 card bg-base-100 border-2 border-primary/20 hover:border-primary/40 h-full">
      <div className="card-body">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-linear-to-r from-primary to-secondary rounded-xl">
              <ZapIcon />
            </div>
            <h2 className="text-2xl font-black">Live Sessions</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-success"></div>
            <h2 className="text-sm font-bold text-success">
              {sessions.length} active
            </h2>
          </div>
        </div>
        <div className="space-y-3 overflow-y-auto max-h-[400px] pr-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <LoaderIcon className="animate-spin text-primary size-10" />
            </div>
          ) : sessions.length > 0 ? (
            sessions.map((session) => (
              <div
                className="card bg-base-200 border-2 border-base-300 hover:border-primary/50 transition-colors"
                key={session._id}
              >
                <div className="flex items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="relative size-14 rounded-xl bg-linear-to-br from-primary to-secondary flex items-center justify-center shrink-0">
                      <Code2Icon className="size-7 text-white" />
                      <div className="absolute -top-1 -right-1 size-4 bg-success rounded-full border-2 border-base-100" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg truncate">
                          {session.problem}
                        </h3>
                        <span
                          className={`badge badge-sm ${difficultyUtil(session.difficulty)}`}
                        >
                          {session.difficulty?.charAt(0).toUpperCase() +
                            session.difficulty?.slice(1)}
                        </span>
                      </div>
                      <div className="text-sm opacity-70 flex items-center gap-1 truncate">
                        <div className="flex items-center gap-2">
                          <CrownIcon className="size-4 shrink-0" />
                          {session.host?.name ?? "Unknown host"}
                          <Users2Icon className="size-4" />
                          <span className="text-xs">
                            {session.participant ? "2/2" : "1/2"}
                          </span>
                          <br />
                          <br />
                          {session.participant && !isUserInSession(session) ? (
                            <span className="badge badge-error badge-sm">
                              FULL
                            </span>
                          ) : (
                            <span className="badge badge-success badge-sm">
                              OPEN
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Rejoin Setup */}
                  <div>
                    {session.participant && !isUserInSession(session) ? (
                      <button className="btn btn-disabled btn-sm">Full</button>
                    ) : (
                      <Link
                        to={`/session/${session._id}`}
                        className="btn btn-primary btn-sm gap-2"
                      >
                        {isUserInSession(session) ? "Rejoin" : "Join"}
                        <ArrowRightIcon className="size-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 opacity-60">
              <SparklesIcon className="size-12 mx-auto mb-4 text-primary" />
              <p className="font-medium">No live sessions right now</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ActiveSessions;
