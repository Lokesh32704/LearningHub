import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import CreateCourse from './pages/CreateCourse';
import StudentDashboard from './pages/StudentDashboard';
import CourseDetails from './pages/CourseDetails';
import LearningPage from './pages/LearningPage';
import CreateQuiz from './pages/CreateQuiz';
import TakeQuiz from './pages/TakeQuiz';
import ManageCourse from './pages/ManageCourse';

import QuizResults from './pages/QuizResults';
import Courses from './pages/Courses';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route
              path="/courses/:id"
              element={
                <ProtectedRoute>
                  <CourseDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['ADMIN', 'INSTRUCTOR']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-course"
              element={
                <ProtectedRoute roles={['ADMIN', 'INSTRUCTOR']}>
                  <CreateCourse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-course/:courseId"
              element={
                <ProtectedRoute roles={['ADMIN', 'INSTRUCTOR']}>
                  <ManageCourse />
                </ProtectedRoute>
              }
            />

            <Route
              path="/quiz-results/:courseId"
              element={
                <ProtectedRoute roles={['ADMIN', 'INSTRUCTOR']}>
                  <QuizResults />
                </ProtectedRoute>
              }
            />

            <Route
              path="/create-quiz"
              element={
                <ProtectedRoute roles={['ADMIN', 'INSTRUCTOR']}>
                  <CreateQuiz />
                </ProtectedRoute>
              }
            />

            <Route
              path="/quiz/:quizId"
              element={
                <ProtectedRoute roles={['STUDENT']}>
                  <TakeQuiz />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-courses"
              element={
                <ProtectedRoute roles={['STUDENT']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learn/:enrollmentId"
              element={
                <ProtectedRoute roles={['STUDENT']}>
                  <LearningPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
