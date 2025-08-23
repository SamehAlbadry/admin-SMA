import React, { useState } from 'react';
import { CourseWithVideos, coursesWithContent } from '@/lib/coursesData';

// Legacy interface for backward compatibility with course pages
interface LegacyStudent {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'active' | 'inactive' | 'pending';
  courses: CourseWithVideos[];
  totalCourses: number;
  completedCourses: number;
  country: string;
}

// Legacy student data for backward compatibility
export const initialStudents: LegacyStudent[] = [
  {
    id: 1,
    name: "Emma Davis",
    email: "emma.davis@example.com",
    phone: "+1-555-0101",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    status: "active",
    courses: [coursesWithContent[0], coursesWithContent[1]],
    totalCourses: 2,
    completedCourses: 1,
    country: "USA"
  },
  {
    id: 2,
    name: "Ahmed Hassan",
    email: "ahmed.hassan@example.com",
    phone: "+20-100-123-4567",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    status: "active",
    courses: [coursesWithContent[2]],
    totalCourses: 1,
    completedCourses: 0,
    country: "Egypt"
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    email: "maria.rodriguez@example.com",
    phone: "+34-600-123-456",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    status: "active",
    courses: [coursesWithContent[1]],
    totalCourses: 1,
    completedCourses: 1,
    country: "Spain"
  },
  {
    id: 4,
    name: "Liu Wei",
    email: "liu.wei@example.com",
    phone: "+86-138-0013-8000",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    status: "active",
    courses: [coursesWithContent[0], coursesWithContent[2]],
    totalCourses: 2,
    completedCourses: 1,
    country: "China"
  }
];
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { 
  Search, 
  Users,
  Globe,
  BookOpen,
  TrendingUp,
  Eye,
  MessageCircle,
  Award
} from 'lucide-react';

interface Student {
  id: number;
  name: string;
  email: string;
  whatsappNumber: string;
  country: string;
  state: string;
  numberOfCoursesEnrolled: number;
  coursesEnrolled: string[];
  aftersaleRecommendationCourse: string;
}

const categories = ["Programming", "Data Science", "AI/ML", "Design", "Business", "Marketing"];

// Sample comprehensive student data
const studentsData: Student[] = [
  {
    id: 1,
    name: "Emma Davis",
    email: "emma.davis@example.com",
    whatsappNumber: "+1-555-0101",
    country: "USA",
    state: "California",
    numberOfCoursesEnrolled: 3,
    coursesEnrolled: ["React Development", "JavaScript Fundamentals", "UI/UX Design"],
    aftersaleRecommendationCourse: "Advanced React Patterns"
  },
  {
    id: 2,
    name: "Ahmed Hassan",
    email: "ahmed.hassan@example.com",
    whatsappNumber: "+20-100-123-4567",
    country: "Egypt",
    state: "Cairo",
    numberOfCoursesEnrolled: 2,
    coursesEnrolled: ["Python for Data Science", "Machine Learning Basics"],
    aftersaleRecommendationCourse: "Deep Learning Fundamentals"
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    email: "maria.rodriguez@example.com",
    whatsappNumber: "+34-600-123-456",
    country: "Spain",
    state: "Madrid",
    numberOfCoursesEnrolled: 1,
    coursesEnrolled: ["Digital Marketing"],
    aftersaleRecommendationCourse: "Social Media Strategy"
  },
  {
    id: 4,
    name: "Liu Wei",
    email: "liu.wei@example.com",
    whatsappNumber: "+86-138-0013-8000",
    country: "China",
    state: "Beijing",
    numberOfCoursesEnrolled: 4,
    coursesEnrolled: ["AI/ML Fundamentals", "Python Programming", "Data Visualization", "Statistics"],
    aftersaleRecommendationCourse: "Computer Vision"
  },
  {
    id: 5,
    name: "John Smith",
    email: "john.smith@example.com",
    whatsappNumber: "+1-555-0102",
    country: "USA",
    state: "New York",
    numberOfCoursesEnrolled: 2,
    coursesEnrolled: ["Business Analytics", "Project Management"],
    aftersaleRecommendationCourse: "Leadership Skills"
  },
  {
    id: 6,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    whatsappNumber: "+44-7700-900123",
    country: "UK",
    state: "London",
    numberOfCoursesEnrolled: 3,
    coursesEnrolled: ["Web Design", "Graphic Design", "Photography"],
    aftersaleRecommendationCourse: "Brand Identity Design"
  },
  {
    id: 7,
    name: "Raj Patel",
    email: "raj.patel@example.com",
    whatsappNumber: "+91-98765-43210",
    country: "India",
    state: "Mumbai",
    numberOfCoursesEnrolled: 5,
    coursesEnrolled: ["Full Stack Development", "Node.js", "React", "MongoDB", "AWS"],
    aftersaleRecommendationCourse: "DevOps Fundamentals"
  },
  {
    id: 8,
    name: "Ana Silva",
    email: "ana.silva@example.com",
    whatsappNumber: "+55-11-99999-8888",
    country: "Brazil",
    state: "São Paulo",
    numberOfCoursesEnrolled: 1,
    coursesEnrolled: ["Digital Marketing"],
    aftersaleRecommendationCourse: "E-commerce Strategy"
  },
  {
    id: 9,
    name: "Mohammed Al-Rashid",
    email: "mohammed.rashid@example.com",
    whatsappNumber: "+966-50-123-4567",
    country: "Saudi Arabia",
    state: "Riyadh",
    numberOfCoursesEnrolled: 2,
    coursesEnrolled: ["Cybersecurity Basics", "Network Administration"],
    aftersaleRecommendationCourse: "Ethical Hacking"
  },
  {
    id: 10,
    name: "Sophie Martin",
    email: "sophie.martin@example.com",
    whatsappNumber: "+33-6-12-34-56-78",
    country: "France",
    state: "Paris",
    numberOfCoursesEnrolled: 3,
    coursesEnrolled: ["Data Science", "Python", "Statistics"],
    aftersaleRecommendationCourse: "Machine Learning"
  }
];

// Chart data for analytics
const countryDistribution = [
  { name: 'USA', value: 2, color: '#8884d8' },
  { name: 'Egypt', value: 1, color: '#82ca9d' },
  { name: 'Spain', value: 1, color: '#ffc658' },
  { name: 'China', value: 1, color: '#ff7300' },
  { name: 'UK', value: 1, color: '#00ff00' },
  { name: 'India', value: 1, color: '#0088fe' },
  { name: 'Brazil', value: 1, color: '#00c49f' },
  { name: 'Saudi Arabia', value: 1, color: '#ffbb28' },
  { name: 'France', value: 1, color: '#ff8042' }
];

const enrollmentTrends = [
  { month: 'Jan', students: 45 },
  { month: 'Feb', students: 52 },
  { month: 'Mar', students: 48 },
  { month: 'Apr', students: 61 },
  { month: 'May', students: 55 },
  { month: 'Jun', students: 67 },
  { month: 'Jul', students: 72 },
  { month: 'Aug', students: 68 },
  { month: 'Sep', students: 75 },
  { month: 'Oct', students: 82 },
  { month: 'Nov', students: 78 },
  { month: 'Dec', students: 85 }
];

const courseEnrollmentData = [
  { category: 'Programming', count: 15 },
  { category: 'Data Science', count: 8 },
  { category: 'AI/ML', count: 6 },
  { category: 'Design', count: 5 },
  { category: 'Business', count: 4 },
  { category: 'Marketing', count: 3 }
];

export default function Students() {
  const [students] = useState<Student[]>(studentsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");

  // Get unique countries for filter
  const countries = Array.from(new Set(students.map(s => s.country))).sort();

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || 
                           student.coursesEnrolled.some(course => 
                             course.toLowerCase().includes(categoryFilter.toLowerCase()) ||
                             (categoryFilter === "Programming" && (course.includes("React") || course.includes("JavaScript") || course.includes("Python") || course.includes("Node.js") || course.includes("Full Stack"))) ||
                             (categoryFilter === "Data Science" && (course.includes("Data") || course.includes("Statistics") || course.includes("Analytics"))) ||
                             (categoryFilter === "AI/ML" && (course.includes("AI") || course.includes("ML") || course.includes("Machine Learning") || course.includes("Computer Vision"))) ||
                             (categoryFilter === "Design" && (course.includes("Design") || course.includes("UI/UX"))) ||
                             (categoryFilter === "Business" && (course.includes("Business") || course.includes("Project Management") || course.includes("Leadership"))) ||
                             (categoryFilter === "Marketing" && (course.includes("Marketing") || course.includes("Social Media")))
                           );

    const matchesCountry = countryFilter === "all" || student.country === countryFilter;
    
    return matchesSearch && matchesCategory && matchesCountry;
  });

  const totalStudents = students.length;
  const averageCourses = (students.reduce((sum, s) => sum + s.numberOfCoursesEnrolled, 0) / totalStudents).toFixed(1);
  const topCountry = countries.reduce((a, b) => 
    students.filter(s => s.country === a).length > students.filter(s => s.country === b).length ? a : b
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive student analytics and management</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-sm">
            {totalStudents} Total Students
          </Badge>
          <Badge variant="outline" className="text-sm">
            {averageCourses} Avg Courses
          </Badge>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Courses/Student</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageCourses}</div>
            <p className="text-xs text-muted-foreground">+0.3 from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Country</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{topCountry}</div>
            <p className="text-xs text-muted-foreground">{students.filter(s => s.country === topCountry).length} students</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Countries</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{countries.length}</div>
            <p className="text-xs text-muted-foreground">Global reach</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrollment Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Student Enrollment Trends</CardTitle>
            <CardDescription>Monthly student enrollment over the year</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={enrollmentTrends}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                  <YAxis className="text-muted-foreground" fontSize={12} />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Country Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Student Distribution</CardTitle>
            <CardDescription>By country</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={countryDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {countryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course Category Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Course Category Popularity</CardTitle>
          <CardDescription>Number of enrollments by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courseEnrollmentData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="category" className="text-muted-foreground" fontSize={12} />
                <YAxis className="text-muted-foreground" fontSize={12} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search & Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search students by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Course Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={countryFilter} onValueChange={setCountryFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>{country}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Students Data</CardTitle>
          <CardDescription>
            Showing {filteredStudents.length} of {totalStudents} students
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>WhatsApp</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead className="text-center">Courses Count</TableHead>
                  <TableHead>Enrolled Courses</TableHead>
                  <TableHead>Recommended Course</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell className="text-muted-foreground">{student.email}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3 text-green-600" />
                        <span className="text-sm">{student.whatsappNumber}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Globe className="w-3 h-3 text-muted-foreground" />
                        <span>{student.country}</span>
                      </div>
                    </TableCell>
                    <TableCell>{student.state}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{student.numberOfCoursesEnrolled}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {student.coursesEnrolled.map((course, index) => (
                          <Badge key={index} variant="outline" className="text-xs mr-1 mb-1">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Award className="w-3 h-3 text-yellow-600" />
                        <span className="text-sm">{student.aftersaleRecommendationCourse}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredStudents.length === 0 && (
            <div className="text-center py-16">
              <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No students found</h3>
              <p className="text-muted-foreground">Try adjusting your search filters.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
