import React, { useState } from "react";
import { motion } from "motion/react";
import { useDrag, useDrop } from "react-dnd";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { Badge } from "@/app/components/ui/badge";
import { Progress } from "@/app/components/ui/progress";
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Users,
  FileText,
  UploadCloud,
  GripVertical,
  BarChart3,
  TrendingUp,
  MessageSquare,
  Video,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { QuizBuilder } from "./QuizBuilder";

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

interface EducatorDashboardProps {
  courses: Course[];
  setCourses: (courses: Course[]) => void;
}

const DraggableCourse = ({ course, index, moveCourse }: any) => {
  const [{ isDragging }, drag] = useDrag({
    type: "COURSE",
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: "COURSE",
    hover: (item: { index: number }) => {
      if (item.index !== index) {
        moveCourse(item.index, index);
        item.index = index;
      }
    },
  });

  return (
    <motion.div
      ref={(node) => drag(drop(node))}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="cursor-move"
    >
      <Card className="border-none shadow-lg hover:shadow-xl transition-all">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="cursor-grab active:cursor-grabbing">
              <GripVertical className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{course.title}</h3>
                  <p className="text-sm text-gray-500">{course.category} • {course.level}</p>
                </div>
                <Badge className="bg-indigo-100 text-indigo-700">
                  {course.students} Students
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-gray-400" />
                  <span>{course.modules} modules</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{course.rating} rating</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Content
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export function EducatorDashboard({ courses, setCourses }: EducatorDashboardProps) {
  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "",
    level: "Beginner",
    duration: "",
  });
  const [showQuizBuilder, setShowQuizBuilder] = useState(false);

  const moveCourse = (fromIndex: number, toIndex: number) => {
    const updatedCourses = [...courses];
    const [movedCourse] = updatedCourses.splice(fromIndex, 1);
    updatedCourses.splice(toIndex, 0, movedCourse);
    setCourses(updatedCourses);
    toast.success("Course order updated");
  };

  const handleAddCourse = () => {
    if (!newCourse.title || !newCourse.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    const course: Course = {
      id: Date.now(),
      title: newCourse.title,
      category: newCourse.category,
      level: newCourse.level,
      duration: newCourse.duration || "8 weeks",
      progress: 0,
      instructor: "You",
      students: 0,
      rating: 5.0,
      modules: 10,
      thumbnail: `https://images.unsplash.com/photo-${Math.random() > 0.5 ? '1516321318423-f06f85e504b3' : '1488590528505-98d2b5aba04b'}?w=400`,
      nextLesson: "Introduction",
    };

    setCourses([...courses, course]);
    setNewCourse({ title: "", category: "", level: "Beginner", duration: "" });
    toast.success("Course created successfully!");
  };

  const stats = [
    { label: "Total Students", value: courses.reduce((sum, c) => sum + c.students, 0), change: "+12%", color: "from-blue-500 to-cyan-500" },
    { label: "Active Courses", value: courses.length, change: "+2", color: "from-purple-500 to-pink-500" },
    { label: "Avg. Rating", value: "4.8", change: "+0.2", color: "from-amber-500 to-orange-500" },
    { label: "Revenue", value: "$12.4k", change: "+18%", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <Badge className="bg-green-100 text-green-700">{stat.change}</Badge>
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="courses" className="space-y-6">
        <TabsList className="bg-white shadow-sm">
          <TabsTrigger value="courses" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Manage Courses
          </TabsTrigger>
          <TabsTrigger value="create" className="gap-2">
            <Plus className="w-4 h-4" />
            Create Course
          </TabsTrigger>
          <TabsTrigger value="assignments" className="gap-2">
            <FileText className="w-4 h-4" />
            Assignments
          </TabsTrigger>
          <TabsTrigger value="students" className="gap-2">
            <Users className="w-4 h-4" />
            Students
          </TabsTrigger>
          <TabsTrigger value="analytics" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">Your Courses</h2>
              <p className="text-gray-500">Drag and drop to reorder</p>
            </div>
          </div>

          <div className="space-y-4">
            {courses.map((course, index) => (
              <DraggableCourse
                key={course.id}
                course={course}
                index={index}
                moveCourse={moveCourse}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="create">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Create New Course</h2>
                <p className="text-gray-500">Fill in the details to create a new course</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Course Title *</label>
                  <Input
                    placeholder="e.g., Introduction to Web Development"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <Input
                    placeholder="e.g., Programming, Design"
                    value={newCourse.category}
                    onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Level</label>
                  <select
                    value={newCourse.level}
                    onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Duration</label>
                  <Input
                    placeholder="e.g., 8 weeks"
                    value={newCourse.duration}
                    onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Course Description</label>
                <Textarea
                  placeholder="Describe what students will learn in this course..."
                  rows={4}
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium">Course Thumbnail</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-400 transition-colors cursor-pointer">
                  <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleAddCourse}
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Course
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowQuizBuilder(true)}
                >
                  Create Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <FileText className="w-6 h-6 text-indigo-600" />
                    Create Assignment
                  </h2>
                  <p className="text-gray-500 mt-1">Create and publish assignments for your students</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Assignment Title</label>
                  <Input placeholder="e.g., Build a React Calculator" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Course</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Describe the assignment requirements..."
                    rows={6}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Due Date</label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Points</label>
                    <Input type="number" placeholder="100" />
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                  <UploadCloud className="w-4 h-4 mr-2" />
                  Publish Assignment
                </Button>
              </div>

              <div className="pt-6 border-t">
                <h3 className="font-semibold mb-4">Recent Assignments</h3>
                <div className="space-y-3">
                  {[
                    { title: "Build a Todo App", course: "React for Beginners", submissions: 42, total: 50, dueDate: "Feb 28" },
                    { title: "JavaScript ES6 Features", course: "Advanced JavaScript", submissions: 28, total: 35, dueDate: "Mar 2" },
                  ].map((assignment, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold">{assignment.title}</h4>
                        <p className="text-sm text-gray-500">{assignment.course}</p>
                      </div>
                      <div className="text-right mr-4">
                        <p className="text-sm font-medium">{assignment.submissions}/{assignment.total}</p>
                        <p className="text-xs text-gray-500">submissions</p>
                      </div>
                      <Badge variant="outline">Due {assignment.dueDate}</Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="students">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Users className="w-6 h-6 text-indigo-600" />
                  Student Progress
                </h2>
                <p className="text-gray-500 mt-1">Track your students' performance</p>
              </div>

              <div className="space-y-4">
                {[
                  { name: "John Doe", email: "john@example.com", course: "React for Beginners", progress: 80, grade: "A", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" },
                  { name: "Jane Smith", email: "jane@example.com", course: "Advanced JavaScript", progress: 65, grade: "B+", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
                  { name: "Mike Johnson", email: "mike@example.com", course: "UI/UX Design", progress: 92, grade: "A+", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
                  { name: "Sarah Williams", email: "sarah@example.com", course: "React for Beginners", progress: 50, grade: "C+", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" },
                ].map((student, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
                  >
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{student.name}</h4>
                      <p className="text-sm text-gray-500">{student.email}</p>
                      <p className="text-xs text-gray-400 mt-1">{student.course}</p>
                    </div>
                    <div className="w-48 space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Progress</span>
                        <span className="font-semibold">{student.progress}%</span>
                      </div>
                      <Progress value={student.progress} />
                    </div>
                    <Badge className={
                      student.grade.startsWith("A") ? "bg-green-100 text-green-700" :
                      student.grade.startsWith("B") ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-700"
                    }>
                      {student.grade}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  Enrollment Trends
                </h3>
                <div className="h-64 flex items-center justify-center text-gray-400">
                  <BarChart3 className="w-16 h-16" />
                </div>
                <p className="text-sm text-gray-500 text-center">Chart visualization would appear here</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  Student Engagement
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Active Students", value: 245, total: 300, percentage: 82 },
                    { label: "Completed Courses", value: 89, total: 300, percentage: 30 },
                    { label: "Avg. Progress", value: 65, total: 100, percentage: 65 },
                  ].map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{metric.label}</span>
                        <span className="font-semibold">{metric.value}/{metric.total}</span>
                      </div>
                      <Progress value={metric.percentage} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quiz Builder Modal */}
      {showQuizBuilder && (
        <QuizBuilder onClose={() => setShowQuizBuilder(false)} />
      )}
    </motion.div>
  );
}