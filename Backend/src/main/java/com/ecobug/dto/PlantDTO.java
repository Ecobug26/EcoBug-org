package com.ecobug.dto;

import java.util.List;
import java.util.Map;

public class PlantDTO {

    private Long id;
    private String scientificName;
    private String subtitle;
    private String commonNames;
    private String imageUrl;
    private String plantType;
    private String foliageColour;
    private String climaticZone;
    private List<String> keywords;
    private String iucnStatus;
    private String uses;

    private String plantForm;
    private String habitatSystem;
    private String habitatType;
    private String naturalHabitat;
    private String foliageHabitat;
    private String flowerColour;
    private String flowerCharacteristic;
    private String floweringFruitSeason;
    private String fruit;
    private String seedBearingStructure;
    private String fruitDescription;
    private String climateCondition;
    private String agroClimaticZone;
    private String soilType;
    private String growthHabit;
    private String growthHeight;
    private String canopySpread;
    private String leafDescription;
    private String typicalLifespan;
    private String sourceUrls;
    private Map<String, Object> sourceData;

    private List<PlantAttributeDTO> attributes;
    private List<PlantImageDTO> images;

    public PlantDTO() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getScientificName() { return scientificName; }
    public void setScientificName(String scientificName) { this.scientificName = scientificName; }

    public String getSubtitle() { return subtitle; }
    public void setSubtitle(String subtitle) { this.subtitle = subtitle; }

    public String getCommonNames() { return commonNames; }
    public void setCommonNames(String commonNames) { this.commonNames = commonNames; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getPlantType() { return plantType; }
    public void setPlantType(String plantType) { this.plantType = plantType; }

    public String getFoliageColour() { return foliageColour; }
    public void setFoliageColour(String foliageColour) { this.foliageColour = foliageColour; }

    public String getClimaticZone() { return climaticZone; }
    public void setClimaticZone(String climaticZone) { this.climaticZone = climaticZone; }

    public List<String> getKeywords() { return keywords; }
    public void setKeywords(List<String> keywords) { this.keywords = keywords; }

    public String getIucnStatus() { return iucnStatus; }
    public void setIucnStatus(String iucnStatus) { this.iucnStatus = iucnStatus; }

    public String getUses() { return uses; }
    public void setUses(String uses) { this.uses = uses; }

    public String getPlantForm() { return plantForm; }
    public void setPlantForm(String plantForm) { this.plantForm = plantForm; }

    public String getHabitatSystem() { return habitatSystem; }
    public void setHabitatSystem(String habitatSystem) { this.habitatSystem = habitatSystem; }

    public String getHabitatType() { return habitatType; }
    public void setHabitatType(String habitatType) { this.habitatType = habitatType; }

    public String getNaturalHabitat() { return naturalHabitat; }
    public void setNaturalHabitat(String naturalHabitat) { this.naturalHabitat = naturalHabitat; }

    public String getFoliageHabitat() { return foliageHabitat; }
    public void setFoliageHabitat(String foliageHabitat) { this.foliageHabitat = foliageHabitat; }

    public String getFlowerColour() { return flowerColour; }
    public void setFlowerColour(String flowerColour) { this.flowerColour = flowerColour; }

    public String getFlowerCharacteristic() { return flowerCharacteristic; }
    public void setFlowerCharacteristic(String flowerCharacteristic) { this.flowerCharacteristic = flowerCharacteristic; }

    public String getFloweringFruitSeason() { return floweringFruitSeason; }
    public void setFloweringFruitSeason(String floweringFruitSeason) { this.floweringFruitSeason = floweringFruitSeason; }

    public String getFruit() { return fruit; }
    public void setFruit(String fruit) { this.fruit = fruit; }

    public String getSeedBearingStructure() { return seedBearingStructure; }
    public void setSeedBearingStructure(String seedBearingStructure) { this.seedBearingStructure = seedBearingStructure; }

    public String getFruitDescription() { return fruitDescription; }
    public void setFruitDescription(String fruitDescription) { this.fruitDescription = fruitDescription; }

    public String getClimateCondition() { return climateCondition; }
    public void setClimateCondition(String climateCondition) { this.climateCondition = climateCondition; }

    public String getAgroClimaticZone() { return agroClimaticZone; }
    public void setAgroClimaticZone(String agroClimaticZone) { this.agroClimaticZone = agroClimaticZone; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public String getGrowthHabit() { return growthHabit; }
    public void setGrowthHabit(String growthHabit) { this.growthHabit = growthHabit; }

    public String getGrowthHeight() { return growthHeight; }
    public void setGrowthHeight(String growthHeight) { this.growthHeight = growthHeight; }

    public String getCanopySpread() { return canopySpread; }
    public void setCanopySpread(String canopySpread) { this.canopySpread = canopySpread; }

    public String getLeafDescription() { return leafDescription; }
    public void setLeafDescription(String leafDescription) { this.leafDescription = leafDescription; }

    public String getTypicalLifespan() { return typicalLifespan; }
    public void setTypicalLifespan(String typicalLifespan) { this.typicalLifespan = typicalLifespan; }

    public String getSourceUrls() { return sourceUrls; }
    public void setSourceUrls(String sourceUrls) { this.sourceUrls = sourceUrls; }

    public Map<String, Object> getSourceData() { return sourceData; }
    public void setSourceData(Map<String, Object> sourceData) { this.sourceData = sourceData; }

    public List<PlantAttributeDTO> getAttributes() { return attributes; }
    public void setAttributes(List<PlantAttributeDTO> attributes) { this.attributes = attributes; }

    public List<PlantImageDTO> getImages() { return images; }
    public void setImages(List<PlantImageDTO> images) { this.images = images != null ? images : List.of(); }
}