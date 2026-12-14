package com.ecobug.repository;

import com.ecobug.entity.BlogPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {

    Optional<BlogPost> findBySlug(String slug);

    @Query("SELECT b FROM BlogPost b ORDER BY b.isPinned DESC, COALESCE(b.publishedAt, b.createdAt) DESC, b.id DESC")
    List<BlogPost> findAllOrderedPinnedFirstLatestFirst();
}