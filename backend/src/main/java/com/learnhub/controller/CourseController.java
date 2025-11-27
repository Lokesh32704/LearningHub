package com.learnhub.controller;

import com.learnhub.model.Course;
import com.learnhub.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/courses")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CourseController {

    private final CourseService courseService;

    @PostMapping
    public ResponseEntity<Course> createCourse(
            @RequestBody Course courseRequest) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(courseService.createCourse(courseRequest.getTitle(), courseRequest.getDescription(),
                courseRequest.getCategory(), email));
    }

    @PostMapping(value = "/{id}/lessons", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<com.learnhub.model.Lesson> addLesson(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("video") MultipartFile video) throws IOException {
        return ResponseEntity.ok(courseService.addLesson(id, title, video));
    }

    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseService.getAllCourses());
    }

    @GetMapping("/my-courses")
    public ResponseEntity<List<Course>> getMyCourses() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(courseService.getCoursesByInstructor(email));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        System.out.println("CourseController: Deleting course with ID: " + id);
        courseService.deleteCourse(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/total-enrollments")
    public ResponseEntity<Long> getTotalEnrollments() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(courseService.getTotalEnrollmentsForInstructor(email));
    }

    @GetMapping("/without-quiz")
    public ResponseEntity<List<Course>> getCoursesWithoutQuiz() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(courseService.getCoursesWithoutQuiz(email));
    }
}
