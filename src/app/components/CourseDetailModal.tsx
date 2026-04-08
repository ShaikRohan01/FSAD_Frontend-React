import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Play, Book, CheckCircle, Clock, Award, MessageSquare, Download } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/app/components/ui/accordion";
import { toast } from "sonner";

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

interface CourseDetailModalProps {
  course: Course;
  onClose: () => void;
}

export function CourseDetailModal({ course, onClose }: CourseDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const modules = [
    {
      id: 1,
      title: "Introduction to React",
      lessons: [
        { id: 1, title: "What is React?", duration: "12:30", completed: true, type: "video" },
        { id: 2, title: "Setting up your environment", duration: "8:45", completed: true, type: "video" },
        { id: 3, title: "Your first component", duration: "15:20", completed: false, type: "video" },
      ],
    },
    {
      id: 2,
      title: "React Hooks",
      lessons: [
        { id: 4, title: "Understanding useState", duration: "18:30", completed: false, type: "video" },
        { id: 5, title: "useEffect in depth", duration: "22:15", completed: false, type: "video" },
        { id: 6, title: "Custom Hooks", duration: "16:40", completed: false, type: "video" },
      ],
    },
    {
      id: 3,
      title: "Advanced Concepts",
      lessons: [
        { id: 7, title: "Context API", duration: "20:10", completed: false, type: "video" },
        { id: 8, title: "Performance Optimization", duration: "25:30", completed: false, type: "video" },
        { id: 9, title: "Final Project", duration: "45:00", completed: false, type: "assignment" },
      ],
    },
  ];

  const discussions = [
    {
      id: 1,
      user: "Alex Thompson",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      question: "How do I handle async operations in useEffect?",
      replies: 12,
      likes: 24,
      time: "2 hours ago",
    },
    {
      id: 2,
      user: "Maria Garcia",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      question: "Best practices for state management?",
      replies: 8,
      likes: 15,
      time: "5 hours ago",
    },
  ];

  const resources = [
    { id: 1, title: "React Documentation", type: "PDF", size: "2.4 MB" },
    { id: 2, title: "Hooks Cheat Sheet", type: "PDF", size: "1.1 MB" },
    { id: 3, title: "Project Starter Code", type: "ZIP", size: "5.8 MB" },
  ];

  const handleStartLesson = (lesson: any) => {
    toast.success(`Starting: ${lesson.title}`);
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed inset-4 md:inset-8 lg:inset-16 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
      >
        {/* Header with Hero Image */}
        <div className="relative h-64">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </Button>

          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                {course.category}
              </Badge>
              <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                {course.level}
              </Badge>
            </div>
            <h2 className="text-3xl font-bold mb-2">{course.title}</h2>
            <p className="text-white/90">by {course.instructor}</p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
              <TabsList className="w-full justify-start h-auto p-0 bg-transparent rounded-none">
                <TabsTrigger value="overview" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-indigo-600">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="curriculum" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-indigo-600">
                  Curriculum
                </TabsTrigger>
                <TabsTrigger value="discussions" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-indigo-600">
                  Discussions
                </TabsTrigger>
                <TabsTrigger value="resources" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-indigo-600">
                  Resources
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="overview" className="mt-0 space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Clock className="w-6 h-6 mx-auto mb-2 text-indigo-600" />
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="font-semibold">{course.duration}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Book className="w-6 h-6 mx-auto mb-2 text-indigo-600" />
                      <p className="text-sm text-gray-500">Modules</p>
                      <p className="font-semibold">{course.modules}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Award className="w-6 h-6 mx-auto mb-2 text-amber-500" />
                      <p className="text-sm text-gray-500">Rating</p>
                      <p className="font-semibold">{course.rating} ⭐</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <CheckCircle className="w-6 h-6 mx-auto mb-2 text-green-600" />
                      <p className="text-sm text-gray-500">Progress</p>
                      <p className="font-semibold">{course.progress}%</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Progress Section */}
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Your Progress</h3>
                      <span className="text-2xl font-bold text-indigo-600">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-3" />
                    <p className="text-sm text-gray-500">Keep going! You're doing great.</p>
                  </CardContent>
                </Card>

                {/* Description */}
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-lg font-semibold">About this course</h3>
                    <p className="text-gray-600 leading-relaxed">
                      This comprehensive course will take you from React beginner to expert. Learn the fundamentals,
                      master hooks, and build real-world applications. Perfect for developers who want to level up their
                      React skills and create modern web applications with confidence.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">What you'll learn:</h4>
                      <ul className="space-y-2">
                        {[
                          "Understand React fundamentals and component architecture",
                          "Master React Hooks including useState, useEffect, and custom hooks",
                          "Build scalable applications with best practices",
                          "Implement state management and API integration",
                          "Deploy production-ready React applications",
                        ].map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-600">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="curriculum" className="mt-0">
                <Accordion type="single" collapsible className="space-y-3">
                  {modules.map((module, moduleIndex) => (
                    <AccordionItem key={module.id} value={`module-${module.id}`} className="border rounded-lg">
                      <AccordionTrigger className="px-4 hover:no-underline">
                        <div className="flex items-center gap-3 text-left">
                          <Badge className="bg-indigo-100 text-indigo-700">
                            Module {moduleIndex + 1}
                          </Badge>
                          <div>
                            <h4 className="font-semibold">{module.title}</h4>
                            <p className="text-sm text-gray-500">{module.lessons.length} lessons</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4">
                        <div className="space-y-2">
                          {module.lessons.map((lesson, lessonIndex) => (
                            <motion.div
                              key={lesson.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: lessonIndex * 0.05 }}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                            >
                              <div className="flex items-center gap-3 flex-1">
                                {lesson.completed ? (
                                  <CheckCircle className="w-5 h-5 text-green-600" />
                                ) : (
                                  <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                                )}
                                <div className="flex-1">
                                  <p className={`text-sm ${lesson.completed ? 'text-gray-500' : 'font-medium'}`}>
                                    {lesson.title}
                                  </p>
                                  <p className="text-xs text-gray-400">{lesson.duration}</p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant={lesson.completed ? "outline" : "default"}
                                onClick={() => handleStartLesson(lesson)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Play className="w-4 h-4 mr-1" />
                                {lesson.completed ? "Rewatch" : "Start"}
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              <TabsContent value="discussions" className="mt-0 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Course Discussions</h3>
                  <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    New Discussion
                  </Button>
                </div>

                {discussions.map((discussion, index) => (
                  <motion.div
                    key={discussion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <img
                            src={discussion.avatar}
                            alt={discussion.user}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{discussion.user}</h4>
                              <span className="text-xs text-gray-500">{discussion.time}</span>
                            </div>
                            <p className="text-gray-700 mb-3">{discussion.question}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>{discussion.replies} replies</span>
                              <span>•</span>
                              <span>{discussion.likes} likes</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>

              <TabsContent value="resources" className="mt-0 space-y-4">
                <h3 className="text-lg font-semibold mb-4">Course Resources</h3>
                {resources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                              <Download className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">{resource.title}</h4>
                              <p className="text-sm text-gray-500">
                                {resource.type} • {resource.size}
                              </p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Next up:</p>
            <p className="font-semibold">{course.nextLesson}</p>
          </div>
          <Button
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
            onClick={() => toast.success(`Starting: ${course.nextLesson}`)}
          >
            <Play className="w-4 h-4 mr-2" />
            Continue Learning
          </Button>
        </div>
      </motion.div>
    </>
  );
}