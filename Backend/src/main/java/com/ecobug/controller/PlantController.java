package com.ecobug.controller;

import com.ecobug.dto.PlantAttributeDTO;
import com.ecobug.dto.PlantDTO;
import com.ecobug.dto.PlantImageDTO;
import com.ecobug.entity.Plant;
import com.ecobug.repository.PlantRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/plants")
@CrossOrigin(origins = "*")
public class PlantController {

    @Autowired
    private PlantRepository plantRepository;

    @GetMapping
    @Transactional(readOnly = true)
    public ResponseEntity<?> getAllPlants(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String colour,
            @RequestParam(required = false) String zone,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "24") int size) {

        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Pageable pageable = PageRequest.of(safePage, safeSize, Sort.by("scientificName").ascending());

        String normalizedSearch = (search != null && !search.trim().isEmpty()) ? search.trim() : null;
        String normalizedType = (type != null && !type.trim().isEmpty()) ? type.trim() : null;
        String normalizedColour = (colour != null && !colour.trim().isEmpty()) ? colour.trim() : null;
        String normalizedZone = (zone != null && !zone.trim().isEmpty()) ? zone.trim() : null;

        Page<Plant> plantPage;
        if (normalizedSearch != null) {
            plantPage = plantRepository.searchAndFilterPlants(
                    normalizedType, normalizedColour, normalizedZone, normalizedSearch, pageable);
        } else if (normalizedType != null || normalizedColour != null || normalizedZone != null) {
            plantPage = plantRepository.findPlantsWithFilters(
                    normalizedType, normalizedColour, normalizedZone, pageable);
        } else {
            plantPage = plantRepository.findAll(pageable);
        }

        List<PlantDTO> dtos = plantPage.getContent().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("plants", dtos);
        response.put("totalElements", plantPage.getTotalElements());
        response.put("totalPages", plantPage.getTotalPages());
        response.put("currentPage", plantPage.getNumber());
        response.put("pageSize", plantPage.getSize());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    @Transactional(readOnly = true)
    public ResponseEntity<PlantDTO> getPlantById(@PathVariable Long id) {
        Optional<Plant> plant = plantRepository.findById(id);

        return plant.map(p -> ResponseEntity.ok(toDTO(p)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/scientific-name/{scientificName}")
    @Transactional(readOnly = true)
    public ResponseEntity<PlantDTO> getPlantByScientificName(
            @PathVariable String scientificName) {

        Optional<Plant> plant =
                plantRepository.findByScientificNameIgnoreCase(scientificName);

        return plant.map(p -> ResponseEntity.ok(toDTO(p)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    private PlantDTO toDTO(Plant plant) {
        if (plant.getKeywords() != null) plant.getKeywords().size();
        if (plant.getAttributes() != null) plant.getAttributes().size();
        if (plant.getImages() != null) plant.getImages().size();

        List<PlantAttributeDTO> attrDTOs =
                plant.getAttributes() != null
                        ? plant.getAttributes().stream()
                                .map(a -> new PlantAttributeDTO(
                                        a.getHeading(),
                                        a.getLines(),
                                        a.getMore()))
                                .collect(Collectors.toList())
                        : List.of();

        List<PlantImageDTO> imageDTOs =
                plant.getImages() != null
                        ? plant.getImages().stream()
                                .map(img -> new PlantImageDTO(
                                        img.getId(),
                                        img.getImageUrl(),
                                        img.getImageType(),
                                        img.getSourceRow(),
                                        img.getSourceColumn()))
                                .collect(Collectors.toList())
                        : List.of();

        PlantDTO dto = new PlantDTO();
        dto.setId(plant.getId());
        dto.setScientificName(plant.getScientificName());
        dto.setSubtitle(plant.getSubtitle());
        dto.setCommonNames(plant.getCommonNames());
        dto.setImageUrl(plant.getImageUrl());
        dto.setPlantType(plant.getPlantType());
        dto.setFoliageColour(plant.getFoliageColour());
        dto.setClimaticZone(plant.getClimaticZone());
        dto.setKeywords(plant.getKeywords());
        dto.setIucnStatus(plant.getIucnStatus());
        dto.setUses(plant.getUses());

        dto.setPlantForm(plant.getPlantForm());
        dto.setHabitatSystem(plant.getHabitatSystem());
        dto.setHabitatType(plant.getHabitatType());
        dto.setNaturalHabitat(plant.getNaturalHabitat());
        dto.setFoliageHabitat(plant.getFoliageHabitat());
        dto.setFlowerColour(plant.getFlowerColour());
        dto.setFlowerCharacteristic(plant.getFlowerCharacteristic());
        dto.setFloweringFruitSeason(plant.getFloweringFruitSeason());
        dto.setFruit(plant.getFruit());
        dto.setSeedBearingStructure(plant.getSeedBearingStructure());
        dto.setFruitDescription(plant.getFruitDescription());
        dto.setClimateCondition(plant.getClimateCondition());
        dto.setAgroClimaticZone(plant.getAgroClimaticZone());
        dto.setSoilType(plant.getSoilType());
        dto.setGrowthHabit(plant.getGrowthHabit());
        dto.setGrowthHeight(plant.getGrowthHeight());
        dto.setCanopySpread(plant.getCanopySpread());
        dto.setLeafDescription(plant.getLeafDescription());
        dto.setTypicalLifespan(plant.getTypicalLifespan());
        dto.setSourceUrls(plant.getSourceUrls());
        dto.setSourceData(plant.getSourceData());

        dto.setAttributes(attrDTOs);
        dto.setImages(imageDTOs);
        return dto;
    }
}