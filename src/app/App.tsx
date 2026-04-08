import React, { useState } from "react";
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

interface Achievement {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

export default function OnlineCourseManagementSystem() {
  const [role, setRole] = useState("student");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLiveSession, setShowLiveSession] = useState(false);
  const [achievement, setAchievement] = useState<Achievement | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState([
    { 
      id: 1, 
      title: "React for Beginners", 
      progress: 60, 
      instructor: "Dr. Sarah Johnson",
      students: 245,
      rating: 4.8,
      modules: 12,
      duration: "8 weeks",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
      category: "Web Development",
      level: "Beginner",
      nextLesson: "Hooks Deep Dive"
    },
    { 
      id: 2, 
      title: "Advanced JavaScript", 
      progress: 30,
      instructor: "Prof. Michael Chen",
      students: 189,
      rating: 4.9,
      modules: 15,
      duration: "10 weeks",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400",
      category: "Programming",
      level: "Advanced",
      nextLesson: "Async Patterns"
    },
    { 
      id: 3, 
      title: "UI/UX Design Masterclass", 
      progress: 85,
      instructor: "Emma Williams",
      students: 312,
      rating: 4.7,
      modules: 10,
      duration: "6 weeks",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
      category: "Design",
      level: "Intermediate",
      nextLesson: "Final Project"
    },
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, type: "assignment", message: "New assignment in React for Beginners", time: "5 min ago", unread: true },
    { id: 2, type: "live", message: "Live session starts in 30 minutes", time: "20 min ago", unread: true },
    { id: 3, type: "grade", message: "Your JavaScript quiz has been graded", time: "1 hour ago", unread: false },
  ]);

  const [achievements, setAchievements] = useState([
    { id: 1, name: "First Steps", icon: "🎯", description: "Completed your first lesson", unlocked: true },
    { id: 2, name: "Speed Learner", icon: "⚡", description: "Completed 5 lessons in one day", unlocked: true },
    { id: 3, name: "Perfect Score", icon: "🏆", description: "Scored 100% on a quiz", unlocked: false },
    { id: 4, name: "Social Butterfly", icon: "💬", description: "Posted 10 discussion comments", unlocked: true },
  ]);

  const handleRoleSwitch = (newRole: string) => {
    setRole(newRole);
    toast.success(`Switched to ${newRole} view`);
  };

  const unreadCount = notifications.filter(n => n.unread).length;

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
                {/* Notifications */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Bell className="w-6 h-6 text-gray-600" />
                  {unreadCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold"
                    >
                      {unreadCount}
                    </motion.span>
                  )}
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

                {/* Role Switch */}
                <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleRoleSwitch("student")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      role === "student"
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Student
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleRoleSwitch("educator")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      role === "educator"
                        ? "bg-white text-purple-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Educator
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          <AnimatePresence mode="wait">
            {role === "student" ? (
              <StudentDashboard
                key="student"
                courses={courses}
                achievements={achievements}
                searchQuery={searchQuery}
                setAchievement={setAchievement}
              />
            ) : (
              <EducatorDashboard
                key="educator"
                courses={courses}
                setCourses={setCourses}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Notification Panel */}
        <AnimatePresence>
          {showNotifications && (
            <NotificationPanel
              notifications={notifications}
              setNotifications={setNotifications}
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
}
