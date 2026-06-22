import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { useAuth } from "../AuthContext";
import { auth } from "../firebase";
import AdminDashboard from "../pages/AdminDashboard";

const AdminRoute = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper text-ink font-mono text-sm tracking-widest uppercase">
        Loading...
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-accent p-8 flex flex-col justify-between shrink-0">
        <div>
          <h2 className="font-serif text-2xl mb-2 font-light">Yaraazuree</h2>
          <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-12">
            Workspace
          </p>

          <nav className="flex flex-col gap-4 font-mono text-sm">
            <span className="text-ink cursor-default pointer-events-none">
              Dashboard
            </span>
            {/* We'll use tabs inside AdminDashboard, so Sidebar is minimal */}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/")}
            className="text-left font-mono text-xs text-ink-muted hover:text-ink transition-colors"
          >
            ← View Site
          </button>
          <button
            onClick={() => signOut(auth)}
            className="text-left font-mono text-xs text-red-400 hover:text-red-500 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 md:p-12">
        <AdminDashboard />
      </main>
    </div>
  );
};

export default AdminRoute;
