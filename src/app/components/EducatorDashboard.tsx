import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useDrag, useDrop } from 'react-dnd';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Badge } from './ui/badge';
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Users,
  FileText,
  GripVertical,
  BarChart3,
  TrendingUp,
} from 'lucide-react';
import { toast } from 'sonner';
import { QuizBuilder } from './QuizBuilder';
import { courseAPI, enrollmentAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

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

const DraggableCourse = ({
  course,
  index,
  moveCourse,
  onDelete,
}: {
  course: Course;
  index: number;
  moveCourse: (fromIndex: number, toIndex: number) => void;
  onDelete: (id: number) => void;
}) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'COURSE',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'COURSE',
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
      className="cursor-move"
    >
      <Card className="border-none shadow-lg hover:shadow-xl transition-all">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="cursor-grab active:cursor-grabbing">
              <GripVertical className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{course.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{course.description}</p>
                </div>
                <Badge className="bg-indigo-100 text-indigo-700">
                  Rs. {course.price}
                </Badge>
              </div>

              <p className="text-sm text-gray-500">Educator: {course.educatorName}</p>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" disabled>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1" disabled>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(course.id)}
                >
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

export function EducatorDashboard({
}: Record<string, never> = {}) {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [students, setStudents] = useState<Enrollment[]>([]);
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    price: '',
  });
  const [showQuizBuilder, setShowQuizBuilder] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchEducatorCourses = async () => {
    try {
      const response = await courseAPI.getMyCourses();
      setCourses(response.data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to load courses');
    }
  };

  const fetchEducatorStudents = async () => {
    try {
      const response = await enrollmentAPI.getEducatorStudents();
      setStudents(response.data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to load students');
    }
  };

  useEffect(() => {
    if (user?.role === 'EDUCATOR') {
      fetchEducatorCourses();
      fetchEducatorStudents();
    }
  }, [user]);

  const moveCourse = (fromIndex: number, toIndex: number) => {
    const updatedCourses = [...courses];
    const [movedCourse] = updatedCourses.splice(fromIndex, 1);
    updatedCourses.splice(toIndex, 0, movedCourse);
    setCourses(updatedCourses);
    toast.success('Course order updated locally');
  };

  const handleAddCourse = async () => {
    if (!newCourse.title || !newCourse.description || !newCourse.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await courseAPI.createCourse({
        title: newCourse.title,
        description: newCourse.description,
        price: Number(newCourse.price),
      });

      setNewCourse({
        title: '',
        description: '',
        price: '',
      });
      await fetchEducatorCourses();
      await fetchEducatorStudents();
      toast.success('Course created successfully');
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (id: number) => {
    try {
      await courseAPI.deleteCourse(id);
      await fetchEducatorCourses();
      toast.success('Course deleted successfully');
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Failed to delete course');
    }
  };

  const stats = [
    { label: 'My Courses', value: courses.length, change: '+1' },
    { label: 'Published', value: courses.length, change: 'Live' },
    { label: 'Role', value: user?.role || 'EDUCATOR', change: 'Active' },
    { label: 'Status', value: 'Ready', change: 'API' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="overflow-hidden border-none shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <Badge className="bg-green-100 text-green-700">{stat.change}</Badge>
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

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
          <div>
            <h2 className="text-2xl font-bold">Your Courses</h2>
            <p className="text-gray-500">Drag and drop to reorder locally</p>
          </div>

          <div className="space-y-4">
            {courses.map((course, index) => (
              <DraggableCourse
                key={course.id}
                course={course}
                index={index}
                moveCourse={moveCourse}
                onDelete={handleDeleteCourse}
              />
            ))}

            {courses.length === 0 && (
              <div className="text-gray-500">No courses created yet.</div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="create">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Create New Course</h2>
                <p className="text-gray-500">Use the real backend API</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Course Title *</label>
                <Input
                  placeholder="e.g., Spring Boot for Beginners"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Price *</label>
                <Input
                  type="number"
                  placeholder="e.g., 499"
                  value={newCourse.price}
                  onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Course Description *</label>
                <Textarea
                  placeholder="Describe what students will learn in this course..."
                  rows={5}
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                />
              </div>

              <div className="flex gap-4">
                <Button onClick={handleAddCourse} disabled={loading} className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  {loading ? 'Creating...' : 'Create Course'}
                </Button>
                <Button variant="outline" onClick={() => setShowQuizBuilder(true)}>
                  Create Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 text-gray-500">
              Assignment backend is not built yet.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="students">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 space-y-4">
              {students.length === 0 && (
                <div className="text-gray-500">No enrolled students yet.</div>
              )}

              {students.map((student) => (
                <div
                  key={student.enrollmentId}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200"
                >
                  <div>
                    <h4 className="font-semibold">{student.studentName}</h4>
                    <p className="text-sm text-gray-500">{student.studentEmail}</p>
                    <p className="text-xs text-gray-400 mt-1">{student.courseTitle}</p>
                  </div>
                  <Badge variant="outline">
                    {new Date(student.enrolledAt).toLocaleDateString()}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 text-gray-500">
              Analytics backend is not built yet.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {showQuizBuilder && <QuizBuilder onClose={() => setShowQuizBuilder(false)} />}
    </motion.div>
  );
}
