package com.learnhub.repository;

import com.learnhub.model.QuizResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface QuizResultRepository extends JpaRepository<QuizResult, Long> {
    Optional<QuizResult> findByUserIdAndQuizId(Long userId, Long quizId);

    java.util.List<QuizResult> findByQuizId(Long quizId);
}
