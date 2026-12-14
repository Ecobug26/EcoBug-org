// app/webtool/plantbank/plantHelpers.ts

import type { Plant, PlantAttribute, PlantImage } from './types'

function cleanText(val: unknown): string | undefined {
  if (val === null || val === undefined) return undefined
  const str = String(val).trim()
  if (!str) return undefined
  const lower = str.toLowerCase()
  if (lower === 'null' || lower === 'nan' || lower === 'none') return undefined
  return str
}

function fromSource(
  sourceData: Record<string, unknown> | null | undefined,
  keys: string[]
): string | undefined {
  if (!sourceData) return undefined
  for (const key of keys) {
    const cleaned = cleanText(sourceData[key])
    if (cleaned) return cleaned
  }
  return undefined
}

function firstValue(...values: Array<unknown>): string | undefined {
  for (const v of values) {
    const cleaned = cleanText(v)
    if (cleaned) return cleaned
  }
  return undefined
}

export interface HydratedPlantData {
  scientificName: string
  subtitle: string
  commonNames: string
  iucnStatus: string
  uses: string
  attributes: PlantAttribute[]
  galleryImages: PlantImage[]
}

export function hydratePlant(plant: Plant): HydratedPlantData {
  const sd = plant.sourceData

  const scientificName =
    firstValue(plant.scientificName, fromSource(sd, ['Name', 'Scientific Name'])) ||
    'Unknown Plant'

  const subtitle =
    firstValue(
      plant.subtitle,
      plant.plantType,
      fromSource(sd, ['Plant type', 'Plant Type', 'Subtitle'])
    ) || ''

  const commonNames =
    firstValue(plant.commonNames, fromSource(sd, ['Common Name', 'Common Names'])) ||
    'Data Not Found'

  const family = fromSource(sd, ['Family', 'family'])

  const plantForm = firstValue(
    plant.plantForm,
    fromSource(sd, ['Plant Form', 'Plant form'])
  )

  const habitatSystem = firstValue(
    plant.habitatSystem,
    fromSource(sd, ['Habitat System', 'Habitat system'])
  )
  const habitatType = firstValue(
    plant.habitatType,
    fromSource(sd, ['Habitat Type', 'Habitat type'])
  )
  const naturalHabitat = firstValue(
    plant.naturalHabitat,
    fromSource(sd, ['Detail of Natural Habitat', 'Natural Habitat'])
  )

  const foliageColour = firstValue(
    plant.foliageColour,
    fromSource(sd, ['Foliage Colour', 'Foliage Color'])
  )
  const foliageHabitat = firstValue(
    plant.foliageHabitat,
    fromSource(sd, ['Foliage Habitat'])
  )

  const agroZone = firstValue(
    plant.agroClimaticZone,
    fromSource(sd, ['Agro Climatic Zone (India)', 'Agro Climatic Zone'])
  )
  const climateCond = firstValue(
    plant.climateCondition,
    fromSource(sd, ['Climate Condition', 'Climatic Condition'])
  )
  const zone = firstValue(plant.climaticZone, agroZone)

  const flowerColour = firstValue(
    plant.flowerColour,
    fromSource(sd, ['Flower/ Inflorescence colour', 'Flower Colour', 'Flower Color'])
  )
  const flowerSeason = firstValue(
    plant.floweringFruitSeason,
    fromSource(sd, ['Flowering/Fruit Season', 'Flowering Season'])
  )
  const flowerChar = firstValue(
    plant.flowerCharacteristic,
    fromSource(sd, ['Flower Characteristic'])
  )

  const leafDesc = firstValue(
    plant.leafDescription,
    fromSource(sd, ['Leaf Description', 'Leaf'])
  )

  const fruitPresent = firstValue(plant.fruit, fromSource(sd, ['Fruit']))
  const fruitDesc = firstValue(
    plant.fruitDescription,
    fromSource(sd, ['Fruit description', 'Fruit Description'])
  )
  const seedStruct = firstValue(
    plant.seedBearingStructure,
    fromSource(sd, ['Seed Bearing Structure'])
  )

  const soilType = firstValue(
    plant.soilType,
    fromSource(sd, ['Soil Type', 'Soil type'])
  )

  const growthHabit = firstValue(
    plant.growthHabit,
    fromSource(sd, ['Growth Habit'])
  )
  const growthHeight = firstValue(
    plant.growthHeight,
    fromSource(sd, ['Growth Height (m)', 'Growth Height'])
  )
  const canopySpread = firstValue(
    plant.canopySpread,
    fromSource(sd, ['Canopy Spread (m)', 'Canopy Spread'])
  )

  const iucnStatus =
    firstValue(
      plant.iucnStatus,
      fromSource(sd, ['IUCN\nConservation Status', 'IUCN Conservation Status'])
    ) || 'Data Not Found'

  const uses =
    firstValue(
      plant.uses,
      fromSource(sd, ['Purpose/ Uses', 'Uses', 'Purpose'])
    ) || 'Data Not Found'

  const builtAttributes: PlantAttribute[] = [
    {
      heading: 'Family',
      lines: family ? [family] : [],
      more: false,
    },
    {
      heading: 'Plant Form',
      lines: plantForm ? [plantForm] : [],
      more: false,
    },
    {
      heading: 'Habitat',
      lines: [
        ...(habitatSystem ? [`System: ${habitatSystem}`] : []),
        ...(habitatType ? [`Type: ${habitatType}`] : []),
        ...(naturalHabitat ? [`Natural Habitat: ${naturalHabitat}`] : []),
      ],
      more: Boolean(naturalHabitat || habitatType),
    },
    {
      heading: 'Foliage',
      lines: [
        ...(foliageColour ? [`Colour: ${foliageColour}`] : []),
        ...(foliageHabitat ? [`Habitat: ${foliageHabitat}`] : []),
      ],
      more: false,
    },
    {
      heading: 'Climate',
      lines: [
        ...(zone ? [`Zone: ${zone}`] : []),
        ...(climateCond ? [`Condition: ${climateCond}`] : []),
      ],
      more: false,
    },
    {
      heading: 'Flower',
      lines: [
        ...(flowerColour ? [`Colour: ${flowerColour}`] : []),
        ...(flowerSeason ? [`Season: ${flowerSeason}`] : []),
        ...(flowerChar ? [`Characteristic: ${flowerChar}`] : []),
      ],
      more: Boolean(flowerChar),
    },
    {
      heading: 'Leaf',
      lines: leafDesc ? [leafDesc] : [],
      more: Boolean(leafDesc),
    },
    {
      heading: 'Fruit',
      lines: [
        ...(fruitPresent ? [`Present: ${fruitPresent}`] : []),
        ...(fruitDesc ? [`Details: ${fruitDesc}`] : []),
        ...(seedStruct ? [`Seed Structure: ${seedStruct}`] : []),
      ],
      more: Boolean(fruitDesc || seedStruct),
    },
    {
      heading: 'Soil Type',
      lines: soilType ? [soilType] : [],
      more: Boolean(soilType),
    },
    {
      heading: 'Growth Habit',
      lines: growthHabit ? [growthHabit] : [],
      more: false,
    },
    {
      heading: 'Growth Height (m)',
      lines: growthHeight ? [growthHeight] : [],
      more: false,
    },
    {
      heading: 'Canopy Spread (m)',
      lines: canopySpread ? [canopySpread] : [],
      more: false,
    },
  ]

  // If backend already populated explicit attributes and none of our hydrated fields matched, keep backend attributes
  const hasAnyHydratedLine = builtAttributes.some((a) => a.lines.length > 0)
  const finalAttributes =
    !hasAnyHydratedLine && plant.attributes && plant.attributes.length > 0
      ? plant.attributes
      : builtAttributes

  const images: PlantImage[] = []
  const seenUrls = new Set<string>()

  for (const img of plant.images ?? []) {
    const url = cleanText(img?.imageUrl)
    if (url && !seenUrls.has(url)) {
      seenUrls.add(url)
      images.push({ ...img, imageUrl: url })
    }
  }

  const mainUrl = cleanText(plant.imageUrl)
  if (mainUrl && !seenUrls.has(mainUrl)) {
    seenUrls.add(mainUrl)
    images.push({ id: 'primary', imageUrl: mainUrl })
  }

  return {
    scientificName,
    subtitle,
    commonNames,
    iucnStatus,
    uses,
    attributes: finalAttributes,
    galleryImages: images,
  }
}