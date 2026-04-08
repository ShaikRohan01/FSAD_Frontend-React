import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Book, Users, Award, MessageSquare, Download } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { toast } from 'sonner';

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  educatorId: number;
  educatorName: string;
}

interface CourseDetailModalProps {
  course: Course;
  onClose: () => void;
}

export function CourseDetailModal({ course, onClose }: CourseDetailModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const modules = [
    {
      id: 1,
      title: 'Introduction',
      lessons: [
        { id: 1, title: 'Course Introduction', duration: '10:00' },
        { id: 2, title: 'Getting Started', duration: '15:00' },
      ],
    },
    {
      id: 2,
      title: 'Core Concepts',
      lessons: [
        { id: 3, title: 'Main Concepts', duration: '20:00' },
        { id: 4, title: 'Practical Demo', duration: '25:00' },
      ],
    },
  ];

  const resources = [
    { id: 1, title: 'Course Notes', type: 'PDF', size: '1.2 MB' },
    { id: 2, title: 'Practice Files', type: 'ZIP', size: '3.4 MB' },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed inset-4 md:inset-8 lg:inset-16 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
      >
        <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>

          <div className="pr-12">
            <Badge className="mb-3 bg-white/20 text-white border-white/20">Course</Badge>
            <h2 className="text-3xl font-bold mb-2">{course.title}</h2>
            <p className="text-white/90">by {course.educatorName}</p>
          </div>
        </div>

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
                <TabsTrigger value="resources" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-indigo-600">
                  Resources
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="overview" className="mt-0 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Book className="w-6 h-6 mx-auto mb-2 text-indigo-600" />
                      <p className="text-sm text-gray-500">Course ID</p>
                      <p className="font-semibold">{course.id}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Users className="w-6 h-6 mx-auto mb-2 text-indigo-600" />
                      <p className="text-sm text-gray-500">Educator</p>
                      <p className="font-semibold">{course.educatorName}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Award className="w-6 h-6 mx-auto mb-2 text-amber-500" />
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="font-semibold">Rs. {course.price}</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-lg font-semibold">About this course</h3>
                    <p className="text-gray-600 leading-relaxed">{course.description}</p>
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
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <div>
                                <p className="font-medium">{lesson.title}</p>
                                <p className="text-sm text-gray-400">{lesson.duration}</p>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => toast.success(`Previewing: ${lesson.title}`)}
                              >
                                Preview
                              </Button>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              <TabsContent value="resources" className="mt-0 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-lg font-semibold">Resources</h3>
                </div>

                {resources.map((resource) => (
                  <Card key={resource.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{resource.title}</h4>
                          <p className="text-sm text-gray-500">
                            {resource.type} • {resource.size}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <div className="border-t border-gray-200 p-4 bg-gray-50 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Ready to start?</p>
            <p className="font-semibold">{course.title}</p>
          </div>
          <Button
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
            onClick={() => toast.success(`Opened ${course.title}`)}
          >
            Start Learning
          </Button>
        </div>
      </motion.div>
    </>
  );
}
