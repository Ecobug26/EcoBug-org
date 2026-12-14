package com.ecobug.controller;

import com.ecobug.dto.BlogPostDTO;
import com.ecobug.entity.BlogPost;
import com.ecobug.repository.BlogPostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/blogs")
@CrossOrigin(origins = "*")
public class BlogController {

    @Autowired
    private BlogPostRepository blogPostRepository;

    @GetMapping
    public ResponseEntity<List<BlogPostDTO>> getAllBlogs() {
        List<BlogPost> posts = blogPostRepository.findAllOrderedPinnedFirstLatestFirst();
        List<BlogPostDTO> dtos = posts.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{slug}")
    public ResponseEntity<BlogPostDTO> getBlogBySlug(@PathVariable String slug) {
        Optional<BlogPost> post = blogPostRepository.findBySlug(slug);
        return post.map(p -> ResponseEntity.ok(toDTO(p)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    private BlogPostDTO toDTO(BlogPost post) {
        List<String> resolvedBody = post.getBody();
        if ((resolvedBody == null || resolvedBody.isEmpty()) && post.getContent() != null && !post.getContent().isBlank()) {
            resolvedBody = Arrays.stream(post.getContent().split("\\r?\\n+"))
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .collect(Collectors.toList());
        }

        String resolvedReadTime = post.getReadTime();
        if ((resolvedReadTime == null || resolvedReadTime.isBlank()) && post.getReadTimeMinutes() != null) {
            resolvedReadTime = post.getReadTimeMinutes() + " min";
        }
        if (resolvedReadTime == null || resolvedReadTime.isBlank()) {
            resolvedReadTime = "4 min";
        }

        String resolvedExcerpt = post.getExcerpt();
        if ((resolvedExcerpt == null || resolvedExcerpt.isBlank()) && resolvedBody != null && !resolvedBody.isEmpty()) {
            String first = resolvedBody.get(0);
            resolvedExcerpt = first.length() > 180 ? first.substring(0, 177) + "..." : first;
        }

        return new BlogPostDTO(
                post.getId(),
                post.getSlug(),
                post.getTitle(),
                post.getCategory() != null && !post.getCategory().isBlank() ? post.getCategory() : "Landscaping",
                resolvedReadTime,
                post.getImageUrl(),
                resolvedExcerpt,
                resolvedBody,
                post.getCreatedAt(),
                post.getUpdatedAt()
        );
    }
}