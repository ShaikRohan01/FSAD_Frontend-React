import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Users,
  FileText,
  UploadCloud,
  Trophy,
  Calendar,
  MessageSquare,
  Video,
  Bell,
  Search,
  Filter,
  Plus,
  Star,
  TrendingUp,
  Clock,
  Award,
  Zap,
  Target
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { StudentDashboard } from "./components/StudentDashboard";
import { EducatorDashboard } from "./components/EducatorDashboard";
import { NotificationPanel } from "./components/NotificationPanel";
import { LiveSessionModal } from "./components/LiveSessionModal";
import { AchievementPopup } from "./components/AchievementPopup";
import Login from "./components/Login";
import Register from "./components/Register";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

interface Achievement {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

const AppContent: React.FC = () => {
  const { isAuthenticated, user, loading } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLiveSession, setShowLiveSession] = useState(false);
  const [achievement, setAchievement] = useState<Achievement | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Toaster position="top-right" richColors />

        {/* Header */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm"
        >
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    EduManage Pro
                  </h1>
                  <p className="text-xs text-gray-500">Interactive Learning Platform</p>
                </div>
              </motion.div>

              {/* Search Bar */}
              <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search courses, instructors, topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Filter className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                {/* User Info */}
                <div className="text-right">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user?.role.toLowerCase()}</p>
                </div>

                {/* Notifications */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Bell className="w-6 h-6 text-gray-600" />
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold"
                  >
                    3
                  </motion.span>
                </motion.button>

                {/* Live Session */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowLiveSession(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <Video className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm font-medium">Live Now</span>
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </motion.button>

                {/* Logout */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors text-sm font-medium"
                >
                  Logout
                </motion.button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {user?.role === 'STUDENT' ? (
              <StudentDashboard
                key="student"
                searchQuery={searchQuery}
                setAchievement={setAchievement}
              />
            ) : (
              <EducatorDashboard
                key="educator"
              />
            )}
          </AnimatePresence>
        </main>

        {/* Notification Panel */}
        <AnimatePresence>
          {showNotifications && (
            <NotificationPanel
              onClose={() => setShowNotifications(false)}
            />
          )}
        </AnimatePresence>

        {/* Live Session Modal */}
        <AnimatePresence>
          {showLiveSession && (
            <LiveSessionModal onClose={() => setShowLiveSession(false)} />
          )}
        </AnimatePresence>

        {/* Achievement Popup */}
        <AnimatePresence>
          {achievement && (
            <AchievementPopup
              achievement={achievement}
              onClose={() => setAchievement(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </DndProvider>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
