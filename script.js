const speciesData = [
    {
        id: 1,
        name: "Jaguar",
        scientificName: "Panthera onca",
        type: "Mammal",
        status: "Vulnerable",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c006ae4f?w=600&h=400&fit=crop",
        biology: {
            length: "1.7-2.3 m",
            weight: "50-100 kg",
            diet: "Carnivore (peccary, capybara, fish, caimans)",
            lifespan: "12-15 years in wild",
            reproduction: "Solitary, gestation 93-105 days, 1-4 cubs"
        },
        ecosystemRole: [
            "Apex predator maintaining herbivore populations",
            "Controls prey species distribution",
            "Indicator of healthy rainforest ecosystem",
            "Maintains food web balance"
        ],
        habitatAmazon: "Throughout Amazon basin, prefers wetlands and forests near water sources",
        causesOfDecline: [
            "Habitat loss from deforestation and cattle ranching",
            "Illegal poaching and hunting",
            "Human-wildlife conflict",
            "Fragmentation of territory reducing genetic diversity",
            "Climate change affecting prey availability"
        ],
        conservationEfforts: [
            "Jaguar Corridor Initiative connecting protected areas",
            "Wildlife protection laws in Brazil, Peru, Bolivia",
            "Community education programs",
            "Protected reserves: Manu, Tambopata, Pantanal",
            "Radio collar tracking and population monitoring"
        ],
        scientificSources: [
            "IUCN Red List Assessment 2023",
            "Panthera Foundation Research",
            "WWF Amazon Conservation Report"
        ]
    },
    {
        id: 2,
        name: "Amazon River Dolphin",
        scientificName: "Inia geoffrensis",
        type: "Marine Mammal",
        status: "Endangered",
        image: "https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=600&h=400&fit=crop",
        biology: {
            length: "2.2-2.8 m",
            weight: "90-190 kg",
            diet: "Carnivore (fish, freshwater crustaceans)",
            lifespan: "20-30 years",
            reproduction: "Gestation 9.8 months, 1 calf every 2-3 years"
        },
        ecosystemRole: [
            "Indicator of river ecosystem health",
            "Predator of small fish species",
            "Acoustic communication research value",
            "Tourist attraction supporting conservation funding"
        ],
        habitatAmazon: "Amazon and Orinoco river basins, particularly in flooded forests during rainy season",
        causesOfDecline: [
            "River pollution and mercury contamination from mining",
            "Accidental capture in fishing nets",
            "Dam construction fragmenting populations",
            "Boat traffic and propeller injuries",
            "Habitat degradation from deforestation"
        ],
        conservationEfforts: [
            "Protected areas along Amazon River",
            "Fishing net regulations and monitoring",
            "Community ecotourism programs",
            "Water quality monitoring initiatives",
            "International Amazon River Treaty (1975)"
        ],
        scientificSources: [
            "IUCN Marine Mammal Specialist Group",
            "Aquatic Mammal Research Institute",
            "Amazon Dolphin Conservation Project"
        ]
    },
    {
        id: 3,
        name: "Giant Otter",
        scientificName: "Pteronura brasiliensis",
        type: "Mammal",
        status: "Endangered",
        image: "https://images.unsplash.com/photo-1488921033380-8682f5466601?w=600&h=400&fit=crop",
        biology: {
            length: "1.5-1.8 m",
            weight: "26-34 kg",
            diet: "Carnivore (fish, crabs, anacondas)",
            lifespan: "10-13 years",
            reproduction: "Gestation 64-72 days, 1-6 pups per litter"
        },
        ecosystemRole: [
            "Top freshwater predator controlling fish populations",
            "Keystone species for river ecosystem stability",
            "Disperses fish genetic diversity",
            "Social behavior indicates habitat quality"
        ],
        habitatAmazon: "Rivers, creeks, and oxbow lakes throughout Amazon Basin",
        causesOfDecline: [
            "Habitat destruction and river pollution",
            "Illegal poaching for fur trade",
            "Pesticide bioaccumulation",
            "Fish depletion from overfishing",
            "Wetland drainage for agriculture"
        ],
        conservationEfforts: [
            "Manu National Park protection program",
            "Anti-poaching patrols and enforcement",
            "Captive breeding programs",
            "Local community protection initiatives",
            "International trade regulation (CITES Appendix I)"
        ],
        scientificsources: [
            "IUCN Red List 2023",
            "International Otter Survival Fund",
            "Peruvian Amazon Research Institute"
        ]
    },
    {
        id: 4,
        name: "Harpy Eagle",
        scientificName: "Harpia harpyja",
        type: "Bird",
        status: "Vulnerable",
        image: "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&h=400&fit=crop",
        biology: {
            length: "0.86-1.07 m",
            weight: "4.8-9 kg",
            diet: "Carnivore (tree-dwelling mammals, especially sloths and monkeys)",
            lifespan: "25-35 years",
            reproduction: "Gestation 50 days, 1 chick every 2-3 years"
        },
        ecosystemRole: [
            "Apex aerial predator of canopy",
            "Controls arboreal mammal populations",
            "Indicates old-growth forest health",
            "Umbrella species protecting rainforest structure"
        ],
        habitatAmazon: "Emergent forest canopy, prefers primary and old-growth tropical forests",
        causesOfDecline: [
            "Habitat loss from deforestation",
            "Low reproductive rate makes recovery slow",
            "Hunting by humans viewing as livestock threat",
            "Electrocution from power lines in cleared areas",
            "Climate change affecting prey populations"
        ],
        conservationEfforts: [
            "Protected area designation in Amazon countries",
            "Captive breeding research programs",
            "Education reducing persecution",
            "Jaguar Corridor integrating harpy habitat",
            "Amazon canopy preservation initiatives"
        ],
        scientificSources: [
            "IUCN Raptors Specialist Group",
            "Peregrine Fund Research",
            "Amazon Canopy Research Network"
        ]
    },
    {
        id: 5,
        name: "Black Caiman",
        scientificName: "Melanosuchus niger",
        type: "Reptile",
        status: "Vulnerable",
        image: "https://images.unsplash.com/photo-1598235236222-b6702281c8d6?w=600&h=400&fit=crop",
        biology: {
            length: "4.5-5.2 m (some up to 6.5 m)",
            weight: "400-1000 kg",
            diet: "Carnivore (fish, reptiles, mammals, birds)",
            lifespan: "40-60 years",
            reproduction: "Gestation 27-32 days, 15-60 eggs per clutch"
        },
        ecosystemRole: [
            "Apex predator of aquatic ecosystems",
            "Controls fish and turtle populations",
            "Nutrient cycling between water and land",
            "Creates habitat for other species during nesting"
        ],
        habitatAmazon: "Large rivers, oxbow lakes, and flooded forests throughout Amazon",
        causesOfDecline: [
            "Illegal hunting for skin trade",
            "Habitat loss from damming and pollution",
            "Egg collection for commercial purposes",
            "River pollution affecting reproduction",
            "Climate change altering water levels"
        ],
        conservationEfforts: [
            "CITES Appendix I protection from international trade",
            "Habitat protected in national parks",
            "Community-based monitoring programs",
            "Research and population surveys",
            "Sustainable tourism initiatives"
        ],
        scientificSources: [
            "IUCN Red List 2023",
            "Crocodile Specialist Group",
            "Amazon Reptile Research Institute"
        ]
    },
    {
        id: 6,
        name: "White-bellied Spider Monkey",
        scientificName: "Ateles belzebuth",
        type: "Mammal",
        status: "Critically Endangered",
        image: "https://images.unsplash.com/photo-1542544581-a86f71e0fffd?w=600&h=400&fit=crop",
        biology: {
            length: "0.4-0.6 m (body), tail 0.75-0.85 m",
            weight: "15-20 kg",
            diet: "Frugivore (ripe fruits, seeds, young leaves)",
            lifespan: "20-27 years",
            reproduction: "Gestation 226-232 days, 1 infant every 3-4 years"
        },
        ecosystemRole: [
            "Primary seed disperser for canopy trees",
            "Maintains forest structure and composition",
            "Prey species for jaguars and harpy eagles",
            "Genetic diversity indicator for forest health"
        ],
        habitatAmazon: "Canopy of primary and mature secondary forests, northwestern Amazon",
        causesOfDecline: [
            "Habitat loss from logging and clearing",
            "Hunting for bushmeat and pet trade",
            "Extremely low population numbers",
            "Limited reproductive capacity",
            "Habitat fragmentation preventing genetic flow"
        ],
        conservationEfforts: [
            "Protected habitat in Yasuni National Park",
            "International trade prohibition",
            "Reintroduction research programs",
            "Community education initiatives",
            "Corridor development between protected areas"
        ],
        scientificSources: [
            "IUCN Primate Specialist Group",
            "International Primate Protection League",
            "Neotropical Primate Research Foundation"
        ]
    },
    {
        id: 7,
        name: "South American Tapir",
        scientificName: "Tapirus terrestris",
        type: "Mammal",
        status: "Vulnerable",
        image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=600&h=400&fit=crop",
        biology: {
            length: "1.8-2.5 m",
            weight: "250-540 kg",
            diet: "Herbivore (fruits, leaves, aquatic plants, fungi)",
            lifespan: "25-30 years",
            reproduction: "Gestation 13 months, 1 calf per year"
        },
        ecosystemRole: [
            "Major seed disperser of forest fruits",
            "Maintains trail networks used by other species",
            "Nutrient cycling through vegetation consumption",
            "Indicates intact forest ecosystem"
        ],
        habitatAmazon: "Rainforests and wetlands near water sources, prefers river valleys",
        causesOfDecline: [
            "Deforestation reducing habitat",
            "Hunting for bushmeat and hide",
            "Road mortality from vehicle strikes",
            "Limited breeding capacity",
            "Habitat fragmentation isolating populations"
        ],
        conservationEfforts: [
            "Protected areas across Amazon countries",
            "Anti-poaching enforcement",
            "Road safety initiatives in development areas",
            "Community compensation programs",
            "International wildlife protection agreements"
        ],
        scientificSources: [
            "IUCN Large Mammal Specialist Group",
            "Tapir Conservation Initiative",
            "Wildlife Conservation Society Research"
        ]
    },
    {
        id: 8,
        name: "Giant Armadillo",
        scientificName: "Priodontes maximus",
        type: "Mammal",
        status: "Vulnerable",
        image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&h=400&fit=crop",
        biology: {
            length: "0.75-1.6 m",
            weight: "22.2-59 kg",
            diet: "Insectivore (termites, ants, larvae)",
            lifespan: "12-15 years",
            reproduction: "Gestation 5 months, 1 infant per year"
        },
        ecosystemRole: [
            "Controls termite and ant populations",
            "Excavation activities create habitat for other species",
            "Pest control in forest ecosystem",
            "Nutrient cycling through soil disturbance"
        ],
        habitatAmazon: "Rainforests, wetlands, and grasslands near forest edges",
        causesOfDecline: [
            "Deforestation destroying burrow habitats",
            "Hunting for food and leather trade",
            "Road mortality",
            "Low reproductive rate",
            "Disturbance from mining activities"
        ],
        conservationEfforts: [
            "Protected in national parks and reserves",
            "Anti-poaching patrols",
            "Habitat corridor establishment",
            "Research on burrow site characteristics",
            "Community education programs"
        ],
        scientificSources: [
            "IUCN Red List 2023",
            "Wildlife Conservation Society Research",
            "Amazon Conservation Association Studies"
        ]
    },
    {
        id: 9,
        name: "Red Uakari Monkey",
        scientificName: "Cacajao calvus",
        type: "Mammal",
        status: "Vulnerable",
        image: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=600&h=400&fit=crop",
        biology: {
            length: "0.4-0.53 m (body), tail 0.35-0.45 m",
            weight: "2.7-3.8 kg",
            diet: "Frugivore (seeds, fruits, insects)",
            lifespan: "20-27 years",
            reproduction: "Gestation 165 days, 1 infant per year"
        },
        ecosystemRole: [
            "Seed disperser of rainforest fruits",
            "Prey species for jaguars and harpy eagles",
            "Maintains canopy tree diversity",
            "Indicator species for flooded forest health"
        ],
        habitatAmazon: "Flooded forests (várzea), particularly in western Amazon",
        causesOfDecline: [
            "Habitat loss from logging of flooded forests",
            "Hunting and pet trade",
            "River pollution from mining",
            "Habitat fragmentation",
            "Climate change affecting water levels"
        ],
        conservationEfforts: [
            "Protected in Manu National Park",
            "Captive breeding research programs",
            "Forest reserve establishment",
            "Community protection initiatives",
            "International primate protection laws"
        ],
        scientificSources: [
            "IUCN Primate Specialist Group",
            "Smithsonian Institute Primate Research",
            "Peruvian Amazon Research Center"
        ]
    },
    {
        id: 10,
        name: "Golden Lion Tamarin",
        scientificName: "Leontopithecus rosalia",
        type: "Mammal",
        status: "Endangered",
        image: "https://images.unsplash.com/photo-1551970568-6e0963d6ead0?w=600&h=400&fit=crop",
        biology: {
            length: "0.2-0.28 m (body), tail 0.25-0.35 m",
            weight: "0.5-0.75 kg",
            diet: "Omnivore (fruits, insects, small vertebrates)",
            lifespan: "15-20 years",
            reproduction: "Gestation 126 days, usually 2 twins per year"
        },
        ecosystemRole: [
            "Seed disperser for understory plants",
            "Insect population control",
            "Prey for snakes and raptors",
            "Indicator of lowland forest health"
        ],
        habitatAmazon: "Atlantic Forest fragments in southeastern Brazil, near Amazon transition",
        causesOfDecline: [
            "Extreme habitat loss and fragmentation (>90% cleared)",
            "Pet trade capturing wild individuals",
            "Disease transmission from captive animals",
            "Low genetic diversity in wild populations",
            "Climate change threatening remaining habitat"
        ],
        conservationEfforts: [
            "Reintroduction program (largest of its kind)",
            "Habitat restoration in Atlantic Forest",
            "CITES protection from trade",
            "International captive breeding consortium",
            "Community conservation areas"
        ],
        scientificSources: [
            "IUCN Primate Specialist Group",
            "Golden Lion Tamarin Association",
            "Zoo Research and Conservation Programs"
        ]
    }
];