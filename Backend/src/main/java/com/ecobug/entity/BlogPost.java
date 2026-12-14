package com.ecobug.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.util.List;

@Entity
@Table(name = "blogs")
public class BlogPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "slug", nullable = false, unique = true)
    private String slug;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "category")
    private String category;

    @Column(name = "read_time")
    private String readTime;

    @Column(name = "read_time_minutes")
    private Integer readTimeMinutes;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "excerpt", columnDefinition = "TEXT")
    private String excerpt;

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "body", columnDefinition = "TEXT")
    private List<String> body;

    @Column(name = "content", columnDefinition = "TEXT")
    private String content;

    @Column(name = "published_date_label")
    private String publishedDateLabel;

    @Column(name = "published_at")
    private OffsetDateTime publishedAt;

    @Column(name = "is_pinned", nullable = false)
    private Boolean isPinned = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public BlogPost() {}

    public BlogPost(String slug, String title, String category, String readTime,
                    String imageUrl, String excerpt, List<String> body,
                    LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.slug = slug;
        this.title = title;
        this.category = category;
        this.readTime = readTime;
        this.imageUrl = imageUrl;
        this.excerpt = excerpt;
        this.body = body;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
        if (updatedAt == null) updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getReadTime() { return readTime; }
    public void setReadTime(String readTime) { this.readTime = readTime; }

    public Integer getReadTimeMinutes() { return readTimeMinutes; }
    public void setReadTimeMinutes(Integer readTimeMinutes) { this.readTimeMinutes = readTimeMinutes; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getExcerpt() { return excerpt; }
    public void setExcerpt(String excerpt) { this.excerpt = excerpt; }

    public List<String> getBody() { return body; }
    public void setBody(List<String> body) { this.body = body; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getPublishedDateLabel() { return publishedDateLabel; }
    public void setPublishedDateLabel(String publishedDateLabel) { this.publishedDateLabel = publishedDateLabel; }

    public OffsetDateTime getPublishedAt() { return publishedAt; }
    public void setPublishedAt(OffsetDateTime publishedAt) { this.publishedAt = publishedAt; }

    public Boolean getIsPinned() { return isPinned != null ? isPinned : false; }
    public void setIsPinned(Boolean isPinned) { this.isPinned = isPinned != null ? isPinned : false; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}