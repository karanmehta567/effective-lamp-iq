import { Navigate, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Problems from "./pages/Problems";
import { Toaster } from "react-hot-toast";
import { useUser } from "@clerk/react";
import LoadingPage from "./pages/LoadingPage";
import Dashboard from "./pages/Dashboard";
import ProblemPage from "./pages/ProblemPage";
import SessionPage from "./pages/SessionPage";

function App() {
  const { isSignedIn, isLoaded } = useUser();
  // todo better loading
  if (!isLoaded) {
    return (
      <>
        <LoadingPage />
      </>
    );
  }
  return (
    <>
      <Toaster toastOptions={{ duration: 2000 }} />
      <Routes>
        <Route
          path="/"
          element={!isSignedIn ? <Home /> : <Navigate to={"/dashboard"} />}
        />
        <Route
          path="/dashboard"
          element={isSignedIn ? <Dashboard /> : <Navigate to={"/"} />}
        />
        <Route
          path="/problems"
          element={isSignedIn ? <Problems /> : <Navigate to={"/"} />}
        />
        <Route
          path="/problem/:id"
          element={isSignedIn ? <ProblemPage /> : <Navigate to={"/"} />}
        />
        <Route
          path="/session/:id"
          element={isSignedIn ? <SessionPage /> : <Navigate to={"/"} />}
        />
      </Routes>
    </>
  );
}

export default App;
