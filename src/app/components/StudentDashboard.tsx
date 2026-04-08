import React, { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { Badge } from "@/app/components/ui/badge";
import {
  BookOpen,
  Clock,
  Star,
  Users,
  TrendingUp,
  Trophy,
  Target,
  Zap,
  PlayCircle,
  CheckCircle,
  Award,
  Calendar,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import { CourseDetailModal } from "./CourseDetailModal";

interface Course {
  id: number;
  title: string;
  progress: number;
  instructor: string;
  students: number;
  rating: number;
  modules: number;
  duration: string;
  thumbnail: string;
  category: string;
  level: string;
  nextLesson: string;
}

interface Achievement {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

interface StudentDashboardProps {
  courses: Course[];
  achievements: Achievement[];
  searchQuery: string;
  setAchievement: (achievement: Achievement | null) => void;
}

export function StudentDashboard({ courses, achievements, searchQuery, setAchievement }: StudentDashboardProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [filter, setFilter] = useState("all");

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter =
      filter === "all" ||
      (filter === "in-progress" && course.progress > 0 && course.progress < 100) ||
      (filter === "completed" && course.progress === 100) ||
      (filter === "not-started" && course.progress === 0);

    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: "Courses Enrolled", value: courses.length, icon: BookOpen, color: "from-blue-500 to-cyan-500" },
    { label: "Hours Learned", value: "47.5", icon: Clock, color: "from-purple-500 to-pink-500" },
    { label: "Achievements", value: achievements.filter(a => a.unlocked).length, icon: Trophy, color: "from-amber-500 to-orange-500" },
    { label: "Streak Days", value: "12", icon: Zap, color: "from-green-500 to-emerald-500" },
  ];

  const handleContinueLearning = (course: Course) => {
    toast.success(`Continuing ${course.title}`, {
      description: `Next lesson: ${course.nextLesson}`,
    });
    
    // Simulate achievement unlock
    if (course.progress === 60 && Math.random() > 0.5) {
      const newAchievement = achievements.find(a => !a.unlocked);
      if (newAchievement) {
        setAchievement(newAchievement);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="overflow-hidden border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-xl`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="courses" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="bg-white shadow-sm">
            <TabsTrigger value="courses" className="gap-2">
              <BookOpen className="w-4 h-4" />
              My Courses
            </TabsTrigger>
            <TabsTrigger value="achievements" className="gap-2">
              <Trophy className="w-4 h-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="progress" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="calendar" className="gap-2">
              <Calendar className="w-4 h-4" />
              Calendar
            </TabsTrigger>
          </TabsList>

          {/* Filter Buttons */}
          <div className="flex gap-2">
            {["all", "in-progress", "completed", "not-started"].map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f)}
                className="capitalize"
              >
                {f.replace("-", " ")}
              </Button>
            ))}
          </div>
        </div>

        <TabsContent value="courses" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all cursor-pointer group">
                  <div 
                    className="relative h-48 overflow-hidden"
                    onClick={() => setSelectedCourse(course)}
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-gray-900 backdrop-blur-sm">
                      {course.category}
                    </Badge>
                    <Badge className="absolute top-4 right-4 bg-indigo-500 text-white">
                      {course.level}
                    </Badge>
                    
                    {course.progress > 0 && (
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2 text-white text-sm mb-2">
                          <PlayCircle className="w-4 h-4" />
                          <span>Next: {course.nextLesson}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2 line-clamp-1">{course.title}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {course.instructor}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        {course.rating}
                      </span>
                      <span>{course.students} students</span>
                      <span>{course.modules} modules</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Progress</span>
                        <span className="font-semibold text-indigo-600">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <Button
                      onClick={() => handleContinueLearning(course)}
                      className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                    >
                      {course.progress === 0 ? "Start Learning" : "Continue Learning"}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </TabsContent>

        <TabsContent value="achievements">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className={`border-2 transition-all ${
                  achievement.unlocked
                    ? "border-amber-400 shadow-lg shadow-amber-100"
                    : "border-gray-200 opacity-60 grayscale"
                }`}>
                  <CardContent className="p-6 text-center space-y-3">
                    <div className="text-5xl">{achievement.icon}</div>
                    <div>
                      <h3 className="font-semibold">{achievement.name}</h3>
                      <p className="text-sm text-gray-500">{achievement.description}</p>
                    </div>
                    {achievement.unlocked ? (
                      <Badge className="bg-amber-500">Unlocked</Badge>
                    ) : (
                      <Badge variant="outline">Locked</Badge>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="progress">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
                Learning Progress Overview
              </h2>
              
              <div className="space-y-6">
                {courses.map((course) => (
                  <div key={course.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{course.title}</h3>
                        <p className="text-sm text-gray-500">{course.modules} modules • {course.duration}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-indigo-600">{course.progress}%</p>
                        <p className="text-sm text-gray-500">completed</p>
                      </div>
                    </div>
                    <Progress value={course.progress} className="h-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-indigo-600" />
                Upcoming Schedule
              </h2>
              
              <div className="space-y-4">
                {[
                  { date: "Today, 2:00 PM", title: "React Hooks Live Session", type: "live", course: "React for Beginners" },
                  { date: "Tomorrow, 10:00 AM", title: "JavaScript Assignment Due", type: "assignment", course: "Advanced JavaScript" },
                  { date: "Feb 27, 3:00 PM", title: "UI/UX Design Workshop", type: "workshop", course: "UI/UX Design Masterclass" },
                  { date: "Feb 28, 11:00 AM", title: "Quiz: React Components", type: "quiz", course: "React for Beginners" },
                ].map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
                  >
                    <div className={`p-2 rounded-lg ${
                      event.type === "live" ? "bg-red-100" :
                      event.type === "assignment" ? "bg-blue-100" :
                      event.type === "workshop" ? "bg-purple-100" :
                      "bg-green-100"
                    }`}>
                      {event.type === "live" && <PlayCircle className="w-5 h-5 text-red-600" />}
                      {event.type === "assignment" && <CheckCircle className="w-5 h-5 text-blue-600" />}
                      {event.type === "workshop" && <Users className="w-5 h-5 text-purple-600" />}
                      {event.type === "quiz" && <Target className="w-5 h-5 text-green-600" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-gray-500">{event.course}</p>
                      <p className="text-sm text-gray-400 mt-1">{event.date}</p>
                    </div>
                    <Badge variant="outline" className="capitalize">{event.type}</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <CourseDetailModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </motion.div>
  );
}