import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Badge } from './ui/badge';
import { BookOpen, Users, Calendar, BarChart3, Trophy } from 'lucide-react';
import { toast } from 'sonner';
import { CourseDetailModal } from './CourseDetailModal';
import { courseAPI, enrollmentAPI } from '../services/api';

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  educatorId: number;
  educatorName: string;
}

interface Enrollment {
  enrollmentId: number;
  courseId: number;
  courseTitle: string;
  studentName: string;
  studentEmail: string;
  enrolledAt: string;
}

interface Achievement {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

interface StudentDashboardProps {
  searchQuery: string;
  setAchievement: (achievement: Achievement | null) => void;
}

export function StudentDashboard({ searchQuery }: StudentDashboardProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [tab, setTab] = useState('available');
  const [loading, setLoading] = useState(true);
  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);
  const [myEnrollments, setMyEnrollments] = useState<Enrollment[]>([]);

  const loadData = async () => {
    try {
      setLoading(true);

      const [coursesResponse, enrollmentsResponse] = await Promise.all([
        courseAPI.getAllCourses(),
        enrollmentAPI.getMyEnrollments(),
      ]);

      setAvailableCourses(coursesResponse.data);
      setMyEnrollments(enrollmentsResponse.data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const enrolledCourseIds = useMemo(
    () => new Set(myEnrollments.map((item) => item.courseId)),
    [myEnrollments]
  );

  const filteredAvailableCourses = useMemo(() => {
    return availableCourses.filter((course) => {
      const q = searchQuery.toLowerCase();
      return (
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.educatorName.toLowerCase().includes(q)
      );
    });
  }, [availableCourses, searchQuery]);

  const filteredMyCourses = useMemo(() => {
    return myEnrollments.filter((item) => {
      const q = searchQuery.toLowerCase();
      return (
        item.courseTitle.toLowerCase().includes(q) ||
        item.studentName.toLowerCase().includes(q)
      );
    });
  }, [myEnrollments, searchQuery]);

  const handleEnroll = async (courseId: number) => {
    try {
      await enrollmentAPI.enroll(courseId);
      toast.success('Successfully enrolled in course');
      await loadData();
      setSelectedCourse(null);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to enroll in course');
    }
  };

  const stats = [
    { label: 'Available Courses', value: availableCourses.length, icon: BookOpen },
    { label: 'My Courses', value: myEnrollments.length, icon: Trophy },
    { label: 'Enrolled', value: enrolledCourseIds.size, icon: Users },
  ];

  if (loading) {
    return <div className="p-6 text-gray-500">Loading dashboard...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-lg">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <stat.icon className="w-7 h-7 text-indigo-600" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={tab} onValueChange={setTab} className="space-y-6">
        <TabsList className="bg-white shadow-sm">
          <TabsTrigger value="available" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Available Courses
          </TabsTrigger>
          <TabsTrigger value="my-courses" className="gap-2">
            <BarChart3 className="w-4 h-4" />
            My Courses
          </TabsTrigger>
          <TabsTrigger value="calendar" className="gap-2">
            <Calendar className="w-4 h-4" />
            Calendar
          </TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAvailableCourses.map((course) => {
              const alreadyEnrolled = enrolledCourseIds.has(course.id);

              return (
                <Card key={course.id} className="border-none shadow-lg hover:shadow-xl transition-all">
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold">{course.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3">{course.description}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Educator: {course.educatorName}</span>
                      <Badge>{`Rs. ${course.price}`}</Badge>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="w-full" onClick={() => setSelectedCourse(course)}>
                        View Details
                      </Button>
                      <Button
                        className="w-full"
                        onClick={() => handleEnroll(course.id)}
                        disabled={alreadyEnrolled}
                      >
                        {alreadyEnrolled ? 'Enrolled' : 'Enroll'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredAvailableCourses.length === 0 && (
            <div className="text-gray-500">No available courses found.</div>
          )}
        </TabsContent>

        <TabsContent value="my-courses" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMyCourses.map((item) => (
              <Card key={item.enrollmentId} className="border-none shadow-lg">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-lg font-semibold">{item.courseTitle}</h3>
                  <p className="text-sm text-gray-500">Student: {item.studentName}</p>
                  <p className="text-sm text-gray-500">
                    Enrolled At: {new Date(item.enrolledAt).toLocaleString()}
                  </p>
                  <Badge variant="outline">Active</Badge>
                </CardContent>
              </Card>
            ))}

            {filteredMyCourses.length === 0 && (
              <div className="text-gray-500">No enrolled courses found.</div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="calendar">
          <Card className="border-none shadow-lg">
            <CardContent className="p-6 text-gray-500">
              Calendar can stay mock for now.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {selectedCourse && (
        <CourseDetailModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </motion.div>
  );
}
