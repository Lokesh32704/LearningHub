package com.learnhub.repository;

import com.learnhub.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.Query;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByCourseId(Long courseId);

    @Query("SELECT q.course.id FROM Quiz q")
    List<Long> findCourseIdsWithQuizzes();
}
