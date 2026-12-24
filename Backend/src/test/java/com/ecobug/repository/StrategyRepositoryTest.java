package com.ecobug.repository;

import com.ecobug.entity.Strategy;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
class StrategyRepositoryTest {

    @Autowired
    private StrategyRepository strategyRepository;

    @Test
    void searchStrategies_matchesFullDescription() {
        Strategy s = new Strategy(
                "Bioswale",
                "FORESTRY",
                "Short summary",
                null,
                List.of("drainage"),
                "Captures runoff using native sedges and soil."
        );
        strategyRepository.save(s);

        Page<Strategy> result = strategyRepository.searchStrategies(
                "sedges",
                PageRequest.of(0, 12, Sort.by("title").ascending())
        );

        assertThat(result.getContent())
                .extracting(Strategy::getTitle)
                .containsExactly("Bioswale");
    }

    @Test
    void searchAndFilterStrategies_respectsCategoryAndFullDescription() {
        Strategy forestryMatch = new Strategy(
                "Bioswale",
                "FORESTRY",
                "Summary",
                null,
                List.of("drainage"),
                "Uses native sedges."
        );
        Strategy otherCategoryMatch = new Strategy(
                "Rain Garden",
                "CLIMATE BASED",
                "Summary",
                null,
                List.of("drainage"),
                "Also uses native sedges."
        );
        strategyRepository.saveAll(List.of(forestryMatch, otherCategoryMatch));

        Page<Strategy> result = strategyRepository.searchAndFilterStrategies(
                "FORESTRY",
                "sedges",
                PageRequest.of(0, 12, Sort.by("title").ascending())
        );

        assertThat(result.getContent())
                .extracting(Strategy::getTitle)
                .containsExactly("Bioswale");
    }
}