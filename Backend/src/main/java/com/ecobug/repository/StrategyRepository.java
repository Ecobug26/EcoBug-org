package com.ecobug.repository;

import com.ecobug.entity.Strategy;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StrategyRepository extends JpaRepository<Strategy, Long> {

    Optional<Strategy> findById(Long id);

    List<Strategy> findByCategoryIgnoreCase(String category);

    Page<Strategy> findAll(Pageable pageable);

    Page<Strategy> findByCategoryIgnoreCase(String category, Pageable pageable);

    @Query("SELECT DISTINCT s.category FROM Strategy s WHERE s.category IS NOT NULL ORDER BY s.category ASC")
    List<String> findAllDistinctCategories();

    // Search WITHOUT category filter (ALL)
    @Query(
        value = "SELECT s FROM Strategy s " +
                "WHERE (" +
                "  LOWER(COALESCE(s.title, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.category, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.summary, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.fullDescription, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  EXISTS (SELECT 1 FROM s.keywords k WHERE LOWER(k) LIKE LOWER(CONCAT('%', :search, '%')))" +
                ")",
        countQuery = "SELECT COUNT(s) FROM Strategy s " +
                "WHERE (" +
                "  LOWER(COALESCE(s.title, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.category, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.summary, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.fullDescription, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  EXISTS (SELECT 1 FROM s.keywords k WHERE LOWER(k) LIKE LOWER(CONCAT('%', :search, '%')))" +
                ")"
    )
    Page<Strategy> searchStrategies(@Param("search") String search, Pageable pageable);

    // Search WITH category filter
    @Query(
        value = "SELECT s FROM Strategy s " +
                "WHERE LOWER(s.category) = LOWER(:category) " +
                "AND (" +
                "  LOWER(COALESCE(s.title, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.category, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.summary, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.fullDescription, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  EXISTS (SELECT 1 FROM s.keywords k WHERE LOWER(k) LIKE LOWER(CONCAT('%', :search, '%')))" +
                ")",
        countQuery = "SELECT COUNT(s) FROM Strategy s " +
                "WHERE LOWER(s.category) = LOWER(:category) " +
                "AND (" +
                "  LOWER(COALESCE(s.title, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.category, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.summary, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  LOWER(COALESCE(s.fullDescription, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
                "  EXISTS (SELECT 1 FROM s.keywords k WHERE LOWER(k) LIKE LOWER(CONCAT('%', :search, '%')))" +
                ")"
    )
    Page<Strategy> searchAndFilterStrategies(
            @Param("category") String category,
            @Param("search") String search,
            Pageable pageable);
}