import React from "react";
import Navbar from "../components/Navbar";
import { PROBLEMS } from "../data/problems";
import { Link } from "react-router";
import { ChevronRightIcon, Code2Icon } from "lucide-react";
import { difficultyUtil } from "../lib/problem-diff";
import { useActiveSessions } from "../hooks/useSession";
import { useUser } from "@clerk/react";

function Problems() {
  const { isLoaded } = useUser()
  const problems = Object.values(PROBLEMS);
  const easyProblemCount = problems.filter(
    (problem) => problem.difficulty === "Easy",
  ).length;
  const medProblemCount = problems.filter(
    (problem) => problem.difficulty === "Medium",
  ).length;
  const hardProblemCount = problems.filter(
    (problem) => problem.difficulty === "Hard",
  ).length;
  // Only fetch active sessions after user is loaded (synced)
  const { data: activeSession, error } = useActiveSessions(isLoaded);
  console.log('Active Sessions:', activeSession);
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Practice Problems</h1>
          <p className="text-base-content/70">
            Sharpen your coding skills with these curated problems
          </p>
        </div>

        {/* Problems */}
        <div className="space-y-4">
          {problems.map((problem) => (
            <Link
              key={problem.id}
              to={`/problem/${problem.id}`}
              className="card bg-base-100 hover:scale-[1.01] transition-transform"
            >
              <div className="card-body">
                <div className="flex items-center justify-between gap-4">
                  {/* Left */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Code2Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h2 className="text-lg font-bold">{problem.title}</h2>
                          <span
                            className={`badge ${difficultyUtil(problem.difficulty)}`}
                          >
                            {problem.difficulty}
                          </span>
                        </div>
                        <p className="text-sm text-base-content/60">
                          {problem.category}
                        </p>
                      </div>
                    </div>
                    <p className="text-base-content/80 mb-3">
                      {problem.description.text}
                    </p>
                  </div>
                  {/* Right */}
                  <div className="flex items-center gap-2 text-primary">
                    <span className="font-medium">Solve</span>
                    <ChevronRightIcon className="size-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {/* Stats */}
        <div className="space-y-4"></div>
        {/* Footer */}
        <div className="mt-12 card bg-base-100 shadow-lg">
          <div className="card-body">
            <div className="stats stats-vertical lg:stats-horizontal">
              <div className="stat">
                <div className="stat-title">Total Problems</div>
                <div className="stat-value text-primary">{problems.length}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Easy Problems</div>
                <div className="stat-value text-blue-400">
                  {easyProblemCount}
                </div>
              </div>
              <div className="stat">
                <div className="stat-title">Medium Problems</div>
                <div className="stat-value text-warning">{medProblemCount}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Hard Problems</div>
                <div className="stat-value text-error">{hardProblemCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Problems;
