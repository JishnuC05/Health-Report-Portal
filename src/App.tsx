import { Authenticated, Unauthenticated } from "convex/react";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState } from "react";
import { UploadView } from "./views/UploadView";
import { DashboardView } from "./views/DashboardView";
import { ManageRecordsView } from "./views/ManageRecordsView";
import { AuthController } from "./controllers/AuthController";

type Page = "dashboard" | "upload" | "manage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-blue-600">Health Record Portal</h2>
          <Authenticated>
            <div className="flex items-center gap-4">
              <nav className="flex gap-2">
                <button
                  onClick={() => setCurrentPage("dashboard")}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    currentPage === "dashboard"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setCurrentPage("upload")}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    currentPage === "upload"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  Add Record
                </button>
                <button
                  onClick={() => setCurrentPage("manage")}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    currentPage === "manage"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  Manage Records
                </button>
              </nav>
              <SignOutButton />
            </div>
          </Authenticated>
        </div>
      </header>
      
      <main className="flex-1">
        <Content currentPage={currentPage} />
      </main>
      
      <Toaster />
    </div>
  );
}

function Content({ currentPage }: { currentPage: Page }) {
  const loggedInUser = AuthController.useLoggedInUser();

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Authenticated>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {loggedInUser?.email?.split("@")[0] ?? "User"}!
          </h1>
          <p className="text-gray-600">Manage your health records and track your progress</p>
        </div>
        
        {currentPage === "dashboard" && <DashboardView />}
        {currentPage === "upload" && <UploadView />}
        {currentPage === "manage" && <ManageRecordsView />}
      </Authenticated>

      <Unauthenticated>
        <div className="flex flex-col items-center justify-center min-h-[500px] gap-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Health Record Portal</h1>
            <p className="text-xl text-gray-600 mb-8">
              Track your health metrics, visualize progress, and manage your wellness journey
            </p>
          </div>
          <div className="w-full max-w-md">
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>
    </div>
  );
}
