import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import { Toaster } from "@/components/ui/sonner";

// Lazy load pages (simulated for now with placeholders)
import Home from "@/pages/Home";
import About from "@/pages/About";
import Reports from "@/pages/Reports";
import Opportunities from "@/pages/Opportunities";
import News from "@/pages/News";
import Events from "@/pages/Events";
import Advice from "@/pages/Advice";
import Partners from "@/pages/Partners";
import AdminDashboard from "@/pages/AdminDashboard";
import UserManagement from "@/pages/UserManagement";
import Profile from "@/pages/Profile";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="flex">
          <div className="hidden lg:block">
            <Sidebar />
          </div>
          <main className="flex-1 lg:pl-64 min-h-[calc(100vh-64px)]">
            <div className="container mx-auto p-4 md:p-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/opportunities" element={<Opportunities />} />
                <Route path="/news" element={<News />} />
                <Route path="/events" element={<Events />} />
                <Route path="/advice" element={<Advice />} />
                <Route path="/partners" element={<Partners />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<UserManagement />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </div>
          </main>
        </div>
        <Toaster position="top-right" theme="dark" />
      </div>
    </Router>
  );
}
