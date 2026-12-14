// app/webtool/plantbank/types.ts

export interface PlantAttribute {
  heading: string
  lines: string[]
  more?: boolean
}

export interface PlantImage {
  id: number | string
  imageUrl: string
  imageType?: string | null
  sourceRow?: number | null
  sourceColumn?: string | null
}

export interface Plant {
  id: string | number
  scientificName: string
  subtitle?: string | null
  commonNames?: string | null
  imageUrl?: string | null
  plantType?: string | null
  foliageColour?: string | null
  climaticZone?: string | null

  plantForm?: string | null
  habitatSystem?: string | null
  habitatType?: string | null
  naturalHabitat?: string | null
  foliageHabitat?: string | null
  flowerColour?: string | null
  flowerCharacteristic?: string | null
  floweringFruitSeason?: string | null
  fruit?: string | null
  seedBearingStructure?: string | null
  fruitDescription?: string | null
  climateCondition?: string | null
  agroClimaticZone?: string | null
  soilType?: string | null
  growthHabit?: string | null
  growthHeight?: string | null
  canopySpread?: string | null
  leafDescription?: string | null
  typicalLifespan?: string | null
  sourceUrls?: string | null
  sourceData?: Record<string, unknown> | null

  attributes?: PlantAttribute[] | null
  iucnStatus?: string | null
  uses?: string | null
  keywords?: string[] | null
  images?: PlantImage[] | null
}