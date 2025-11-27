package com.learnhub.controller;

import com.learnhub.model.Enrollment;
import com.learnhub.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/enrollments")
@RequiredArgsConstructor
@CrossOrigin("*")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping("/{courseId}")
    public ResponseEntity<Enrollment> enroll(@PathVariable Long courseId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(enrollmentService.enrollUser(email, courseId));
    }

    @GetMapping("/my-enrollments")
    public ResponseEntity<List<Enrollment>> getMyEnrollments() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(enrollmentService.getUserEnrollments(email));
    }

    @PutMapping("/{enrollmentId}/complete")
    public ResponseEntity<Void> markAsCompleted(@PathVariable Long enrollmentId) {
        enrollmentService.markAsCompleted(enrollmentId);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{enrollmentId}/complete-lesson/{lessonId}")
    public ResponseEntity<Void> completeLesson(@PathVariable Long enrollmentId, @PathVariable Long lessonId) {
        enrollmentService.completeLesson(enrollmentId, lessonId);
        return ResponseEntity.ok().build();
    }
}
