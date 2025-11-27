package com.learnhub.controller;

import com.learnhub.model.Quiz;
import com.learnhub.model.QuizResult;
import com.learnhub.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @PostMapping("/course/{courseId}")
    public ResponseEntity<Quiz> createQuiz(@PathVariable Long courseId, @RequestBody Quiz quiz) {
        return ResponseEntity.ok(quizService.createQuiz(courseId, quiz));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Quiz>> getQuizzesByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(quizService.getQuizzesByCourse(courseId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Quiz> getQuizById(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getQuizById(id));
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<QuizResult> submitQuiz(
            @PathVariable Long id,
            @RequestBody QuizResult resultRequest) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(
                quizService.submitQuizResult(id, email, resultRequest.getScore(), resultRequest.getTotalQuestions()));
    }

    @GetMapping("/{id}/result")
    public ResponseEntity<QuizResult> getQuizResult(@PathVariable Long id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return ResponseEntity.ok(quizService.getQuizResult(id, email));
    }

    @GetMapping("/{id}/results")
    public ResponseEntity<List<QuizResult>> getQuizResults(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getQuizResults(id));
    }
}
