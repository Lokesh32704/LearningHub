package com.learnhub.service;

import com.learnhub.model.Course;
import com.learnhub.model.Enrollment;
import com.learnhub.model.User;
import com.learnhub.repository.CourseRepository;
import com.learnhub.repository.EnrollmentRepository;
import com.learnhub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public Enrollment enrollUser(String email, Long courseId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (enrollmentRepository.existsByUserIdAndCourseId(user.getId(), courseId)) {
            throw new RuntimeException("User already enrolled in this course");
        }

        Enrollment enrollment = Enrollment.builder()
                .user(user)
                .course(course)
                .completed(false)
                .build();

        return enrollmentRepository.save(enrollment);
    }

    public List<Enrollment> getUserEnrollments(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return enrollmentRepository.findByUserId(user.getId());
    }

    public void markAsCompleted(Long enrollmentId) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));
        enrollment.setCompleted(true);
        enrollmentRepository.save(enrollment);
    }

    public void completeLesson(Long enrollmentId, Long lessonId) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

        enrollment.getCompletedLessonIds().add(lessonId);

        // Check if all lessons are completed
        int totalLessons = enrollment.getCourse().getLessons().size();
        int completedLessons = enrollment.getCompletedLessonIds().size();

        if (completedLessons >= totalLessons && totalLessons > 0) {
            enrollment.setCompleted(true);
        }

        enrollmentRepository.save(enrollment);
    }
}
