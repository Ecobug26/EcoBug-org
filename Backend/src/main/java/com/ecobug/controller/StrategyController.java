package com.ecobug.controller;

import com.ecobug.dto.StrategyDTO;
import com.ecobug.dto.StrategyPaginationResponse;
import com.ecobug.entity.Strategy;
import com.ecobug.repository.StrategyRepository;
import com.ecobug.security.SubscriptionGuard;
import org.hibernate.Hibernate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/strategies")
@CrossOrigin(origins = "*")
public class StrategyController {

    @Autowired
    private StrategyRepository strategyRepository;

    @Autowired
    private SubscriptionGuard subscriptionGuard;

    @GetMapping
    @Transactional(readOnly = true)
    public ResponseEntity<StrategyPaginationResponse> getAllStrategies(
            Authentication authentication,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int limit) {

        subscriptionGuard.requireActiveSubscription(authentication);

        int safePage = Math.max(0, page - 1);
        int safeLimit = Math.min(Math.max(1, limit), 100);
        Pageable pageable = PageRequest.of(safePage, safeLimit, Sort.by("title").ascending());

        String normalizedCategory = (category != null && !category.trim().isEmpty() && !category.equalsIgnoreCase("All"))
                ? category.trim()
                : null;
        String normalizedSearch = (search != null && !search.trim().isEmpty())
                ? search.trim()
                : null;

        Page<Strategy> strategyPage;
        if (normalizedSearch != null && normalizedCategory != null) {
            strategyPage = strategyRepository.searchAndFilterStrategies(
                    normalizedCategory, normalizedSearch, pageable);
        } else if (normalizedSearch != null) {
            strategyPage = strategyRepository.searchStrategies(normalizedSearch, pageable);
        } else if (normalizedCategory != null) {
            strategyPage = strategyRepository.findByCategoryIgnoreCase(normalizedCategory, pageable);
        } else {
            strategyPage = strategyRepository.findAll(pageable);
        }

        List<StrategyDTO> dtos = strategyPage.getContent().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());

        boolean hasMore = strategyPage.hasNext();

        StrategyPaginationResponse response = new StrategyPaginationResponse(
                dtos,
                (int) strategyPage.getTotalElements(),
                strategyPage.getNumber() + 1,
                safeLimit,
                hasMore
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/categories")
    @Transactional(readOnly = true)
    public ResponseEntity<?> getAllCategories(Authentication authentication) {
        subscriptionGuard.requireActiveSubscription(authentication);
        return ResponseEntity.ok(strategyRepository.findAllDistinctCategories());
    }

    @GetMapping("/{id}")
    @Transactional(readOnly = true)
    public ResponseEntity<StrategyDTO> getStrategyById(
            Authentication authentication,
            @PathVariable Long id) {

        subscriptionGuard.requireActiveSubscription(authentication);

        Optional<Strategy> strategy = strategyRepository.findById(id);
        return strategy.map(s -> ResponseEntity.ok(toDTO(s)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    private StrategyDTO toDTO(Strategy strategy) {
        Hibernate.initialize(strategy.getKeywords());
        return new StrategyDTO(
                strategy.getId(),
                strategy.getTitle(),
                strategy.getCategory(),
                strategy.getSummary(),
                strategy.getImageUrl(),
                strategy.getKeywords(),
                strategy.getFullDescription(),
                strategy.getCreatedAt()
        );
    }
}