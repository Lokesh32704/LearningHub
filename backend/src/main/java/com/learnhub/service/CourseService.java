package com.learnhub.service;

import com.learnhub.model.Course;
import com.learnhub.model.Lesson;
import com.learnhub.model.User;
import com.learnhub.repository.CourseRepository;
import com.learnhub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final FileUploadService fileUploadService;
    private final com.learnhub.repository.EnrollmentRepository enrollmentRepository;
    private final com.learnhub.repository.QuizRepository quizRepository;

    public Course createCourse(String title, String description, String category, String instructorEmail) {
        User instructor = userRepository.findByEmail(instructorEmail)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));

        Course course = Course.builder()
                .title(title)
                .description(description)
                .category(category)
                .instructor(instructor)
                .build();

        return courseRepository.save(course);
    }

    public Lesson addLesson(Long courseId, String title, MultipartFile video) throws IOException {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        String videoUrl = fileUploadService.uploadVideo(video);

        Lesson lesson = Lesson.builder()
                .title(title)
                .videoUrl(videoUrl)
                .course(course)
                .build();

        if (course.getLessons() == null) {
            course.setLessons(new ArrayList<>());
        }
        course.getLessons().add(lesson);
        courseRepository.save(course); // Cascades to lesson

        return lesson;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public List<Course> getCoursesByInstructor(String email) {
        User instructor = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));
        return courseRepository.findByInstructor(instructor);
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }

    public long getTotalEnrollmentsForInstructor(String email) {
        User instructor = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));
        return enrollmentRepository.countByCourseInstructorId(instructor.getId());
    }

    public List<Course> getCoursesWithoutQuiz(String email) {
        User instructor = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));
        List<Course> allCourses = courseRepository.findByInstructor(instructor);
        List<Long> courseIdsWithQuiz = quizRepository.findCourseIdsWithQuizzes();

        return allCourses.stream()
                .filter(course -> !courseIdsWithQuiz.contains(course.getId()))
                .toList();
    }
}
