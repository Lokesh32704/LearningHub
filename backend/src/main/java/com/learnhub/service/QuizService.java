package com.learnhub.service;

import com.learnhub.model.*;

import com.learnhub.repository.CourseRepository;
import com.learnhub.repository.QuizRepository;
import com.learnhub.repository.QuizResultRepository;
import com.learnhub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final QuizResultRepository quizResultRepository;

    public Quiz createQuiz(Long courseId, Quiz quizRequest) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Quiz quiz = Quiz.builder()
                .title(quizRequest.getTitle())
                .course(course)
                .build();

        if (quizRequest.getQuestions() != null) {
            List<Question> questions = quizRequest.getQuestions().stream()
                    .map(q -> {
                        q.setQuiz(quiz);
                        return q;
                    })
                    .collect(Collectors.toList());
            quiz.setQuestions(questions);
        }

        return quizRepository.save(quiz);
    }

    public List<Quiz> getQuizzesByCourse(Long courseId) {
        return quizRepository.findByCourseId(courseId);
    }

    public Quiz getQuizById(Long id) {
        return quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));
    }

    public QuizResult submitQuizResult(Long quizId, String userEmail, int score, int totalQuestions) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check if already taken
        if (quizResultRepository.findByUserIdAndQuizId(user.getId(), quizId).isPresent()) {
            throw new RuntimeException("Quiz already taken");
        }

        QuizResult result = QuizResult.builder()
                .quiz(quiz)
                .user(user)
                .score(score)
                .totalQuestions(totalQuestions)
                .completed(true)
                .completedAt(LocalDateTime.now())
                .build();

        return quizResultRepository.save(result);
    }

    public QuizResult getQuizResult(Long quizId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return quizResultRepository.findByUserIdAndQuizId(user.getId(), quizId)
                .orElse(null);
    }

    public List<QuizResult> getQuizResults(Long quizId) {
        return quizResultRepository.findByQuizId(quizId);
    }
}
