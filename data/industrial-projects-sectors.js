import { INDUSTRIAL_IMAGES } from './industrial-projects-shared';

export const HUB_PAGE = {
  slug: '',
  kind: 'hub',
  urlPath: '/industrial-projects',
  indexable: true,
  statusBadge: 'Tamil Nadu Industrial Capability Hub',
  locationTarget: 'Tamil Nadu',
  seoTitle: 'Industrial Construction & EPC Infrastructure in Tamil Nadu | AARAA Infrastructure',
  metaDescription:
    'Turnkey civil, structural, PEB, interior and MEP contracting for manufacturing plants, logistics parks, R&D centres and renewable infrastructure across Tamil Nadu.',
  h1: 'Industrial Construction & EPC Execution Across Tamil Nadu',
  heroEyebrow: 'TAMIL NADU INDUSTRIAL CORRIDORS',
  heroLead:
    'AARAA Infrastructure supports industrial owners, consultants and EPC project teams with coordinated civil construction, pre-engineered steel structures, heavy-duty industrial flooring, utility buildings, interiors and building MEP execution across Tamil Nadu.',
  heroImage: INDUSTRIAL_IMAGES.hubHero,
  supportingImage: INDUSTRIAL_IMAGES.detailPeb,
  overviewTitle: 'Sector-Focused Industrial Civil, PEB & MEP Execution',
  overviewParagraphs: [
    'Industrial investments across Tamil Nadu span distinct engineering profiles—from high-load automotive press and curing bays to hygienic food-processing enclosures, wide-span logistics hubs, controlled-environment R&D laboratories, and utility-scale renewable balance-of-plant works.',
    'Founded in Chennai in 2012, AARAA Infrastructure executes defined civil, structural, interior, MEP fit-out, and brownfield expansion packages grounded in approved drawings, clear BOQ scope boundaries, and disciplined site safety.',
  ],
  workPackages: [
    {
      title: 'Civil & Heavy Structural Works',
      items: [
        'Geotechnical-aligned isolated, pile-cap and equipment foundations',
        'RCC superstructures, crane-beam supports, plinth beams and industrial masonry',
        'Laser-screeded, fibre-reinforced and abrasion-resistant industrial floor slabs',
      ],
    },
    {
      title: 'Pre-Engineered Buildings (PEB) & Sheds',
      items: [
        'Wide-span production halls, assembly bays and high-bay warehousing shells',
        'Insulated roof/wall cladding, ridge ventilators, skylights and dock canopies',
        'Mezzanine decks, pipe-rack supports and ancillary utility enclosures',
      ],
    },
    {
      title: 'Site Infrastructure & External Utilities',
      items: [
        'Heavy-duty concrete/asphalt internal roads, truck aprons and turning yards',
        'Stormwater drainage, rainwater harvesting pits and retaining boundary walls',
        'Substation plinths, transformer yards, underground sumps and security blocks',
      ],
    },
    {
      title: 'Industrial Interiors & Building MEP',
      items: [
        'Administration offices, control rooms, QA laboratories and staff welfare blocks',
        'LV/MV electrical distribution, earthing, lighting and cable-trench networks',
        'HVAC ducting, ventilation, plumbing and fire-hydrant/sprinkler coordination',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which industrial sectors does AARAA Infrastructure support in Tamil Nadu?',
      a: 'AARAA executes civil, structural, PEB, interior and building MEP packages across automotive & EV manufacturing, food & agro-processing, warehousing & logistics parks, textiles & spinning mills, electronics & precision engineering, renewable balance-of-plant, aerospace R&D buildings, and utility blocks for process industries.',
    },
    {
      q: 'Does AARAA handle both greenfield factory builds and brownfield plant expansions?',
      a: 'Yes. Depending on approved drawings and site conditions, AARAA delivers greenfield civil and building packages as well as phased brownfield renovations, utility upgrades and expansion bays designed around active plant operations.',
    },
    {
      q: 'How are early-stage industrial project announcements treated on these pages?',
      a: 'Publicly reported investments and industrial proposals are strictly qualified by stage. They do not imply open tenders, statutory clearance completion, or contractor appointment. Package suitability is assessed directly with project owners and consultants.',
    },
    {
      q: 'What documents are needed for AARAA to prepare a preliminary construction estimate?',
      a: 'A preliminary review typically requires the project location, site layout, architectural/structural drawings, BOQ or quantity schedule, technical specifications, geotechnical report, and target construction timeline.',
    },
  ],
};

export const SECTOR_PAGES = [
  {
    slug: 'automotive',
    kind: 'sector',
    urlPath: '/industrial-projects/automotive',
    indexable: true,
    statusBadge: 'Sector Hub · Automotive & EV Manufacturing',
    locationTarget: 'Tamil Nadu (Chennai, Oragadam, Cheyyar, Ranipet, Hosur)',
    seoTitle: 'Automotive, EV & Tyre Factory Construction in Tamil Nadu | AARAA Infrastructure',
    metaDescription:
      'Industrial civil, structural, PEB, equipment foundation and MEP contracting for automotive assembly plants, EV motor factories, tyre plants and R&D centres in Tamil Nadu.',
    h1: 'Automotive, EV & Component Manufacturing Construction in Tamil Nadu',
    heroEyebrow: 'AUTOMOTIVE & MOBILITY INFRASTRUCTURE',
    heroLead:
      'Turnkey civil, structural, industrial flooring and MEP coordination for OEM assembly halls, component lines, curing bays, EV powertrain facilities and automotive testing campuses across Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.automotiveHero,
    supportingImage: INDUSTRIAL_IMAGES.detailFlooring,
    relatedLocationSlugs: [
      'chennai-automotive-rd-campus',
      'dharmapuri-ev-motor-factory',
      'cheyyar-automotive-safety',
      'ranipet-tyre-manufacturing',
    ],
    consolidatedSummary:
      'Consolidates statewide automotive systems, two-wheeler/motorcycle engineering, automotive interiors/components, and expansion briefs into a single authoritative Tamil Nadu automotive construction guide.',
    overviewTitle: 'Engineering Requirements for Automotive & EV Plants',
    overviewParagraphs: [
      'Automotive, two-wheeler, safety-component, EV drive, and tyre manufacturing facilities demand tightly specified civil tolerances—particularly heavy machine and press pit foundations, high-point-load slabs for automated material handling, overhead crane clearances, and reliable power/compressed-air utility routing.',
      'Across active R&D expansions and proposed greenfield automotive corridors in Chennai, Cheyyar, Ranipet and Dharmapuri, AARAA aligns civil and building MEP execution with OEM quality standards, strict EHS protocols, and phased shutdown-free brownfield tie-ins.',
    ],
    workPackages: [
      {
        title: 'Heavy Equipment & Press Foundations',
        items: [
          'Vibration-isolated machine bases, curing-press pits and dynamometer test beds',
          'High-tolerance anchor-bolt templates and heavy reinforcement detailing',
          'Oil-resistant trenches, service pits and underground utility ducts',
        ],
      },
      {
        title: 'Assembly Halls & High-Bay PEB Shells',
        items: [
          'Clear-span steel assembly and paint-shop structural frames with crane brackets',
          'Fibre-reinforced, super-flat industrial concrete floors with armoured joints',
          'Dock levellers, dispatch canopies and weather-tight insulated wall cladding',
        ],
      },
      {
        title: 'R&D Labs, Offices & Staff Welfare Blocks',
        items: [
          'Acoustic testing bays, metrology rooms and climate-controlled calibration labs',
          'Administrative blocks, canteens, locker rooms and training centres',
          'Clean epoxy/PU floor finishes and modular partition systems',
        ],
      },
      {
        title: 'Plant Utilities & External Works',
        items: [
          'Substation buildings, DG yards, compressor rooms and cooling-tower civil basins',
          'Internal concrete haul roads, marshalling yards and perimeter security gates',
          'Fire-pump houses, underground water storage tanks and stormwater networks',
        ],
      },
    ],
    faqs: [
      {
        q: 'What civil tolerances matter most in automotive and EV manufacturing plants?',
        a: 'Floor flatness and levelness for AGVs and high-bay racking, vibration isolation for test rigs and presses, accurate anchor-bolt positioning, and crack-free joint detailing are critical to long-term line performance.',
      },
      {
        q: 'Can AARAA work inside operating automotive plants during Phase-II expansions?',
        a: 'Yes. Our execution teams plan dust barriers, night/weekend utility tie-ins, isolated haul routes, and strict permit-to-work safety controls so ongoing production remains uninterrupted.',
      },
      {
        q: 'Does AARAA supply process machinery or robotic assembly equipment?',
        a: 'No. Process tooling, robotics, and specialised curing/testing equipment remain with the client’s appointed OEM vendors; AARAA executes the civil, structural, PEB, interior and building MEP infrastructure supporting them.',
      },
    ],
  },
  {
    slug: 'textile',
    kind: 'sector',
    urlPath: '/industrial-projects/textile',
    indexable: true,
    statusBadge: 'Sector Hub · Textile, Spinning & Apparel',
    locationTarget: 'Tamil Nadu (Coimbatore, Tiruppur, Salem, Madurai Belt)',
    seoTitle: 'Textile Mill, Spinning & Garment Factory Construction in Tamil Nadu | AARAA',
    metaDescription:
      'Industrial construction for spinning mills, weaving sheds, technical textile plants, garment factories and utility infrastructure across Tamil Nadu.',
    h1: 'Textile Mill, Spinning & Garment Facility Construction in Tamil Nadu',
    heroEyebrow: 'TEXTILE & APPAREL INFRASTRUCTURE',
    heroLead:
      'Long-span mill buildings, humidification return-air trenches, vibration-controlled ring-frame floors and effluent utility civil works for Tamil Nadu’s textile and garment corridors.',
    heroImage: INDUSTRIAL_IMAGES.textileHero,
    supportingImage: INDUSTRIAL_IMAGES.detailPeb,
    relatedLocationSlugs: ['salem-textile-mill-expansion'],
    consolidatedSummary:
      'Consolidates statewide textile expansion, spinning mill, integrated textile mill, technical fabric, garment manufacturing and fashion production briefs into one focused sector hub.',
    overviewTitle: 'Built for Continuous Spinning, Processing & Garment Operations',
    overviewParagraphs: [
      'Textile spinning mills, weaving sheds, and integrated garment campuses require specialised architectural and civil coordination—including under-floor return-air and waste-collection trenches, column-free bays for blow-room and carding layouts, high thermal roof insulation, and humidity-resistant finishes.',
      'Whether supporting brownfield capacity additions or new garment assembly halls across western and central Tamil Nadu, AARAA coordinates civil structures, humidification-plant civil rooms, boiler/utility houses, and treated-water reuse civil structures.',
    ],
    workPackages: [
      {
        title: 'Spinning & Weaving Hall Civil Works',
        items: [
          'RCC under-floor return-air trenches, blow-room ducts and lint-collection tunnels',
          'Vibration-resistant machine plinths and smooth dust-free epoxy/densified floors',
          'Column-free PEB or RCC-truss production halls with thermal roof insulation',
        ],
      },
      {
        title: 'Humidification & Utility Civil Infrastructure',
        items: [
          'Air-washer civil chambers, underground return-water sumps and fan rooms',
          'Boiler house civil frames, chimney foundations and raw-cotton godowns',
          'Separate civil works for ETP/ZLD tanks and treated-water storage basins',
        ],
      },
      {
        title: 'Garment Production & Quality Areas',
        items: [
          'Multi-level cutting, sewing, finishing and packing halls with high daylighting',
          'QA testing labs, sample rooms, administrative offices and worker hostels/canteens',
          'Raised loading docks for containerised finished-goods dispatch',
        ],
      },
      {
        title: 'Electrical, Fire & Environmental MEP',
        items: [
          'High-load transformer yards, bus-duct routing and emergency lighting',
          'Automatic sprinkler/hydrant piping coordination for high-combustibility storage',
          'Stormwater drains, rainwater harvesting and boundary infrastructure',
        ],
      },
    ],
    faqs: [
      {
        q: 'How are humidification trenches handled in spinning mill civil construction?',
        a: 'Under-floor return-air trenches require waterproof concrete mixes, smooth internal plastering/coatings to prevent lint accumulation, accurate slope gradients, and pre-sleeved damper openings aligned with the HVAC vendor drawings.',
      },
      {
        q: 'Can AARAA construct separate wastewater-treatment and ZLD civil structures?',
        a: 'Yes. While specialist process vendors supply treatment equipment and membranes, AARAA constructs the chemical-resistant RCC aeration tanks, clarifiers, sumps, pump rooms and piping supports per structural designs.',
      },
      {
        q: 'Can mill roof upgrades or bay extensions be built over an operating line?',
        a: 'Yes, through phased isolation canopies, controlled dust containment, and staged structural erection scheduled around mill maintenance windows.',
      },
    ],
  },
  {
    slug: 'renewable-energy',
    kind: 'sector',
    urlPath: '/industrial-projects/renewable-energy',
    indexable: true,
    statusBadge: 'Sector Hub · Solar, Wind, BESS & Bio-CNG',
    locationTarget: 'Tamil Nadu (Southern, Central & Western Renewable Corridors)',
    seoTitle: 'Renewable Energy, BESS & Bio-CNG Civil EPC Contractors in Tamil Nadu | AARAA',
    metaDescription:
      'Proven solar balance-of-plant civil works, inverter/control buildings, BESS pads, cable trenches and biogas plant civil infrastructure across Tamil Nadu.',
    h1: 'Renewable Energy, Battery Storage & Bio-CNG Civil Infrastructure in Tamil Nadu',
    heroEyebrow: 'RENEWABLE ENERGY & STORAGE BOP',
    heroLead:
      'Balance-of-plant civil engineering, MMS piling foundations, inverter rooms, battery energy storage pads and compressed biogas civil structures across Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.renewableHero,
    supportingImage: INDUSTRIAL_IMAGES.detailMep,
    relatedLocationSlugs: [],
    consolidatedSummary:
      'Consolidates multi-district solar/wind/BESS (Villupuram, Cuddalore, Ramanathapuram, Vellore, Karur, Theni) and renewable compressed biogas (Coimbatore, Madurai, Salem) sector programmes, strictly qualified pending site-level validation.',
    overviewTitle: 'Proven Solar & Hybrid Civil Execution Across South India',
    overviewParagraphs: [
      'Utility-scale solar, wind-solar hybrid, battery energy storage systems (BESS), and municipal-waste Bio-CNG facilities depend on fast-track, geographically distributed civil works across varied soils—from coastal clays to rocky southern plains.',
      'Drawing on AARAA Infrastructure’s verified project delivery across utility solar parks in Tamil Nadu (including Thoothukudi) and Karnataka (Kudligi, Toravi, Hulikunte), our teams execute MMS drilling/concreting, ITC foundation pads, main control room (MCR) buildings, switchyard civil yards, cable trenches and site roads.',
    ],
    workPackages: [
      {
        title: 'Solar & Hybrid Balance-of-Plant Civil',
        items: [
          'Geotechnical testing, augered MMS pile drilling, concreting and alignment',
          'Inverter Transformer Yard (ITY / ITC) RCC pads, oil-soak pits and fire walls',
          'Main Control Room (MCR) & SCADA buildings with raised flooring and HVAC',
        ],
      },
      {
        title: 'Battery Storage (BESS) & Substation Civil',
        items: [
          'High-load reinforced concrete foundations for containerised BESS skids',
          '33kV/110kV/220kV switchyard tower foundations, cable trenches and gravel spreads',
          'Earthing grids, lightning protection masts and perimeter security fencing',
        ],
      },
      {
        title: 'Compressed Biogas (Bio-CNG) Civil Support',
        items: [
          'Feedstock reception aprons, digester ring-wall foundations and bunded slabs',
          'Compressor/purifier shed civil works and cascade cylinder loading bays',
          'Site stormwater drainage, weighbridge pits and internal heavy-vehicle roads',
        ],
      },
      {
        title: 'Note on Early-Stage District Programmes',
        items: [
          'Multi-district renewable and Bio-CNG investment programmes reported across Tamil Nadu remain subject to land parcel confirmation and package tendering',
          'Specialist PV modules, wind turbines, battery cells and gas-upgrading skids remain with OEM suppliers',
        ],
      },
    ],
    faqs: [
      {
        q: 'What renewable civil packages has AARAA already executed?',
        a: 'AARAA has executed MMS piling, ITC/inverter civil foundations, RCC roads, drainage and control-building civil infrastructure on utility-scale solar and wind-solar hybrid projects in Thoothukudi (Tamil Nadu) and Kudligi, Toravi & Hulikunte (Karnataka).',
      },
      {
        q: 'Does AARAA supply solar panels, battery containers, or biogas process units?',
        a: 'No. AARAA executes the civil, structural, road, trenching, control-building and building MEP balance-of-plant packages alongside the client’s appointed technology OEMs.',
      },
      {
        q: 'Are the reported six-district renewable or three-city Bio-CNG programmes open for tender?',
        a: 'Not verified. Those multi-district figures reflect reported investment programmes; individual site locations, capacities (MW/MWh/TPD) and procurement schedules must be confirmed directly with project owners.',
      },
    ],
  },
  {
    slug: 'logistics',
    kind: 'sector',
    urlPath: '/industrial-projects/logistics',
    indexable: true,
    statusBadge: 'Sector Hub · Industrial Parks, Warehousing & Port Logistics',
    locationTarget: 'Tamil Nadu (Chennai, Sriperumbudur, Hosur, Coastal Corridors)',
    seoTitle: 'Industrial Park, Logistics Hub & Warehouse Construction in Tamil Nadu | AARAA',
    metaDescription:
      'PEB warehouses, fulfilment centres, container aprons, dock levelers, industrial park roads and marine-adjacent logistics infrastructure across Tamil Nadu.',
    h1: 'Industrial Parks, Automated Warehousing & Logistics Infrastructure in Tamil Nadu',
    heroEyebrow: 'LOGISTICS, WAREHOUSING & PARKS',
    heroLead:
      'High-bay PEB warehouses, laser-screeded racking slabs, multi-dock loading aprons, internal trunk roads and utility-support infrastructure for logistics parks across Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.logisticsHero,
    supportingImage: INDUSTRIAL_IMAGES.detailFlooring,
    relatedLocationSlugs: ['hosur-industrial-park'],
    consolidatedSummary:
      'Consolidates statewide industrial park, warehousing, distribution centre, automated e-commerce fulfilment, state park infrastructure and port-logistics briefs into one unified logistics hub.',
    overviewTitle: 'High-Throughput Warehousing & Park Trunk Infrastructure',
    overviewParagraphs: [
      'Grade-A industrial parks, automated e-commerce fulfilment hubs, and port-linked container distribution centres demand rapid structural erection paired with heavy-duty pavements and long-life floor slabs.',
      'AARAA Infrastructure delivers end-to-end park civil infrastructure—from mass earthwork, stormwater networks and heavy-duty concrete truck aprons to clear-span PEB shells, dock-pit civil works, fire-pump houses and office mezzanines.',
    ],
    workPackages: [
      {
        title: 'Grade-A PEB Warehouses & Fulfilment Shells',
        items: [
          '12m+ clear-height PEB steel portal structures with skylights and ridge vents',
          'FM2 / super-flat laser-screeded slabs engineered for high-bay racking and ASRS',
          'Mezzanine structural decks for automated sorting and pick-pack operations',
        ],
      },
      {
        title: 'Docks, Yards & Port-Logistics Aprons',
        items: [
          'Raised dock-leveler pits, sectional shutters, dock shelters and wide canopies',
          'Rigid concrete / M40 paver-block container marshalling and trailer aprons',
          'Security gatehouses, weighbridges, driver rest blocks and perimeter walls',
        ],
      },
      {
        title: 'Park Trunk Civil & Drainage',
        items: [
          'Asphalt and PQC internal arterial roads with duct crossings',
          'Precast/cast-in-situ RCC stormwater drains and retention basins',
          'Common utility corridors, STP/ETP civil tanks and potable water sumps',
        ],
      },
      {
        title: 'Warehouse MEP & Life Safety',
        items: [
          'ESFR / high-hazard sprinkler pump rooms and fire-water storage tanks',
          'High-bay LED lighting, EV forklift charging bays and backup-power electrical rooms',
          'Ventilation fans, smoke-exhaust louvres and office HVAC systems',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can AARAA construct slabs suitable for automated warehousing and high-bay racking?',
        a: 'Yes. Using laser-screeded placement, steel/synthetic fibre reinforcement options, and strict joint-stability detailing, AARAA delivers high-point-load industrial floors tailored to the racking and MHE vendor’s flatness specification.',
      },
      {
        q: 'Does AARAA handle coastal or marine-adjacent warehouse infrastructure?',
        a: 'Yes, for onshore civil buildings, container yards, drainage, and warehouses—using marine-grade concrete mixes, corrosion-resistant coatings, and wind-load-designed PEB structures. Offshore marine dredging or berth concessions remain outside AARAA’s scope.',
      },
    ],
  },
  {
    slug: 'aerospace-defence',
    kind: 'sector',
    urlPath: '/industrial-projects/aerospace-defence',
    indexable: true,
    statusBadge: 'Sector Hub · Aerospace, Defence & Space Systems R&D',
    locationTarget: 'Tamil Nadu (Chennai, Sivaganga & Karaikudi Corridor)',
    seoTitle: 'Aerospace, Defence & R&D Facility Construction in Tamil Nadu | AARAA',
    metaDescription:
      'Secure civil construction, R&D laboratories, precision assembly hangars, clean-envelope buildings and MEP coordination for aerospace and defence facilities in Tamil Nadu.',
    h1: 'Aerospace, Defence & R&D Engineering Facility Construction in Tamil Nadu',
    heroEyebrow: 'AEROSPACE, DEFENCE & R&D CAMPUSES',
    heroLead:
      'Precision civil structures, laboratory complexes, assembly hangars, acoustic/testing zones and high-security site infrastructure for aerospace and defence programmes in Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.aerospaceHero,
    supportingImage: INDUSTRIAL_IMAGES.detailMep,
    relatedLocationSlugs: [],
    consolidatedSummary:
      'Consolidates statewide defence technology manufacturing, Sivaganga aerospace ecosystem, Karaikudi drone manufacturing, and reusable launch-systems facility briefs (excluding temporary-use sites without permanent construction clearance).',
    overviewTitle: 'High-Specification Buildings for R&D, Integration & Testing',
    overviewParagraphs: [
      'Aerospace engineering, UAV/drone manufacturing, propulsion testing support, and defence electronics facilities combine high-bay integration hangars with vibration-sensitive laboratories, clean assembly zones, and controlled-access perimeters.',
      'Several announced Tamil Nadu defence and space-technology commitments remain at the early MoU or site-identification stage; AARAA supports qualified project teams with civil, structural, laboratory interior and building MEP execution once site and statutory clearances are established.',
    ],
    workPackages: [
      {
        title: 'Integration Hangars & R&D Laboratories',
        items: [
          'High-bay structural steel/RCC integration halls with EOT crane provisions',
          'Precast or monolithic concrete laboratory buildings and calibration rooms',
          'Anti-static epoxy flooring and controlled acoustic/thermal building envelopes',
        ],
      },
      {
        title: 'Testing Support & Secure Site Works',
        items: [
          'Blast-isolated or reinforced concrete test-bay enclosures per specialist design',
          'High-security perimeter walls, access-control gatehouses and CCTV ducting',
          'Internal paved roads, apron hardstands and stormwater drainage',
        ],
      },
      {
        title: 'Controlled MEP & Building Services',
        items: [
          'Precision HVAC, chilled-water plants and HEPA-ready architectural shells',
          'Clean earthing, redundant backup-power/DG electrical rooms and BMS conduit routing',
          'Fire detection, suppression plant rooms and clean-agent room sealing',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are all reported aerospace and drone projects in Sivaganga/Karaikudi cleared for permanent construction?',
        a: 'No. Some reported activities involve temporary site-use arrangements or early-stage MoUs where permanent structures or exact parcels are not yet confirmed. AARAA verifies statutory clearance status before undertaking construction.',
      },
      {
        q: 'What scope does AARAA execute on aerospace and R&D campuses?',
        a: 'AARAA executes civil foundations, RCC and PEB structures, laboratory and office interiors, site roads/drainage, and building electrical/HVAC/firefighting MEP packages per approved specialist designs.',
      },
    ],
  },
  {
    slug: 'food-processing',
    kind: 'sector',
    urlPath: '/industrial-projects/food-processing',
    indexable: true,
    statusBadge: 'Sector Hub · Agro & Food Manufacturing',
    locationTarget: 'Tamil Nadu (Tiruchirappalli / Manapparai & Statewide)',
    seoTitle: 'Food Processing & Hygienic Factory Construction in Tamil Nadu | AARAA',
    metaDescription:
      'Hygienic food-grade civil construction, insulated panel enclosures, washdown flooring, cold-storage slabs and MEP coordination across Tamil Nadu.',
    h1: 'Food Processing & Agro-Manufacturing Facility Construction in Tamil Nadu',
    heroEyebrow: 'FOOD & AGRO-PROCESSING FACILITIES',
    heroLead:
      'Hygienic production halls, food-grade PU/epoxy flooring, insulated PUF envelopes, cold-chain dock bays and effluent utility civil works across Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.foodHero,
    supportingImage: INDUSTRIAL_IMAGES.detailFlooring,
    relatedLocationSlugs: ['manapparai-food-manufacturing-plant'],
    consolidatedSummary:
      'Consolidates the statewide agro-processing and food manufacturing brief alongside direct links to the validated Manapparai SIPCOT food manufacturing corridor.',
    overviewTitle: 'Hygienic Enclosures & Food-Safe Civil Detailing',
    overviewParagraphs: [
      'Modern snack-food, beverage, and agro-processing plants require strict separation between raw-material reception, hygienically zoned processing halls, packaging lines, and finished-goods cold or ambient dispatch.',
      'AARAA executes food-grade civil details—including coved wall-to-floor junctions, stainless-steel floor-drain trenches, positive-pressure insulated panel partitions, insulated cold-store sub-slabs with under-floor frost protection, and ETP civil tanks.',
    ],
    workPackages: [
      {
        title: 'Hygienic Processing Hall Enclosures',
        items: [
          'Smooth-wall insulated PUF/PIR sandwich panel partitioning and walkable ceilings',
          'PU-concrete heavy-duty screed flooring sloped accurately to SS slot drains',
          'Covings, airlocks, gowning rooms and hygienic washdown amenities',
        ],
      },
      {
        title: 'Raw Storage & Finished-Goods Dispatch',
        items: [
          'Insulated warehouse shells, temperature-controlled dock levelers and rapid-roll doors',
          'Pest-proof dock seals, elevated plinths and covered truck loading bays',
          'QA microbiology/sensory labs and administrative blocks',
        ],
      },
      {
        title: 'Utilities & Water Infrastructure',
        items: [
          'Boiler/thermal-oil utility sheds, water-treatment rooms and overhead/UG tanks',
          'ETP civil basins, oil-grease traps and treated-water reuse networks',
          'Steam/chilled-water pipe supports and food-safe lighting/ventilation MEP',
        ],
      },
    ],
    faqs: [
      {
        q: 'What makes food-processing factory construction different from standard sheds?',
        a: 'Food plants require washdown-sloped floors with chemical-resistant PU finishes, crevice-free coved junctions, positive-pressure hygienic zoning, pest-exclusion dock seals, and cleanable insulated panel surfaces.',
      },
      {
        q: 'Can AARAA construct cold-storage floor slabs and ETP civil tanks?',
        a: 'Yes. AARAA builds insulated cold-room sub-slabs (with vapour barriers and ventilation pipes per thermal design) and RCC effluent-treatment tanks supporting process equipment vendors.',
      },
    ],
  },
  {
    slug: 'electronics',
    kind: 'sector',
    urlPath: '/industrial-projects/electronics',
    indexable: true,
    statusBadge: 'Sector Hub · Electronics, Telecom & Semiconductor Support',
    locationTarget: 'Tamil Nadu (Chennai, Sriperumbudur, Hosur Corridors)',
    seoTitle: 'Electronics, Automation & Clean-Facility Construction in Tamil Nadu | AARAA',
    metaDescription:
      'ESD-ready floors, cleanroom-shell civil works, high-reliability electrical rooms and HVAC utility support for electronics and automation factories in Tamil Nadu.',
    h1: 'Electronics, Telecom & Semiconductor-Support Facility Construction in Tamil Nadu',
    heroEyebrow: 'ELECTRONICS & CLEAN-ENVELOPE BUILDINGS',
    heroLead:
      'Dust-free manufacturing shells, ESD-dissipative flooring, vibration-controlled slabs, redundant backup-power utility blocks and precision HVAC civil envelopes across Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.electronicsHero,
    supportingImage: INDUSTRIAL_IMAGES.detailMep,
    relatedLocationSlugs: [],
    consolidatedSummary:
      'Consolidates statewide telecommunications/electronics manufacturing, industrial automation & electrical equipment, and semiconductor/advanced electronics support briefs.',
    overviewTitle: 'Controlled-Environment Civil & High-Reliability Utility Support',
    overviewParagraphs: [
      'Electronics assembly, telecommunications hardware, industrial automation, and semiconductor-support facilities depend on airtight architectural envelopes, anti-static ESD floor finishes, vibration-damped foundations, and ultra-reliable electrical/cooling utility yards.',
      'AARAA Infrastructure executes the civil, structural, interior architectural shell, ESD flooring, and building MEP services—while specialist cleanroom-process systems or fab-tooling remain with certified cleanroom/process contractors.',
    ],
    workPackages: [
      {
        title: 'Clean-Envelope Architectural & Civil Works',
        items: [
          'Airtight insulated cladding, flush cleanroom-ready partitions and airlock vestibules',
          'Conductive/dissipative ESD epoxy flooring with copper-grid grounding',
          'Low-vibration SMT and precision-assembly concrete slabs',
        ],
      },
      {
        title: 'High-Reliability Electrical & Cooling Yards',
        items: [
          'N+1 substation buildings, redundant DG foundations and backup-power battery rooms',
          'Chiller plantroom civil pads, acoustic enclosures and cooling-tower basins',
          'Multi-tier cable trenches, clean-earth pits and bus-bar risers',
        ],
      },
      {
        title: 'Testing, Quality & Office Spaces',
        items: [
          'Burn-in/environmental chamber civil rooms, SMT support labs and offices',
          'Fire detection, clean-agent suppression room sealing and access control',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does AARAA build semiconductor wafer fabs independently?',
        a: 'No. Ultra-pure wafer fab process engineering and ISO-class cleanroom certifications require specialist fab EPC partners. AARAA executes base civil buildings, structural steel, utility blocks, ESD flooring, and standard building MEP packages.',
      },
      {
        q: 'Can AARAA execute ESD flooring and HVAC utility rooms for electronics assembly?',
        a: 'Yes. ESD-grounded epoxy/PU floors, sealed utility plantrooms, chiller pads, and backup-power/switchgear rooms fall directly within AARAA’s industrial interior and MEP contracting scope.',
      },
    ],
  },
  {
    slug: 'precision-heavy-manufacturing',
    kind: 'sector',
    urlPath: '/industrial-projects/precision-heavy-manufacturing',
    indexable: true,
    statusBadge: 'Sector Hub · Heavy Engineering, Metals, Polymers & Packaging',
    locationTarget: 'Tamil Nadu Industrial Corridors',
    seoTitle: 'Heavy Engineering, Steel, Polymer & Packaging Plant Construction in Tamil Nadu | AARAA',
    metaDescription:
      'High-bay crane-ready steel structures, heavy machine foundations, polymer & paper-packaging factory buildings and utility civil works across Tamil Nadu.',
    h1: 'Precision Engineering, Metals, Polymers & Packaging Plant Construction in Tamil Nadu',
    heroEyebrow: 'HEAVY & PRECISION MANUFACTURING',
    heroLead:
      'Crane-bay pre-engineered factories, deep equipment foundations, industrial flooring and utility blocks for steel, hydraulic equipment, polymer materials and packaging plants in Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.heavyMfgHero,
    supportingImage: INDUSTRIAL_IMAGES.detailPeb,
    relatedLocationSlugs: [],
    consolidatedSummary:
      'Consolidates statewide hydraulic equipment, steel/metal manufacturing, polymer/industrial materials, paper/packaging expansion, precision manufacturing and general industrial expansion briefs.',
    overviewTitle: 'Heavy Loads, Overhead Cranes & Continuous Industrial Utilities',
    overviewParagraphs: [
      'Hydraulic equipment plants, metal-forming/steel units, polymer compounding lines, and automated paper/corrugated packaging factories impose severe structural and floor demands—heavy EOT crane dynamic loads, deep CNC/press pits, high-heat ventilation, and jumbo-roll warehousing.',
      'AARAA Infrastructure delivers heavy-duty civil foundations, structural steel crane-bay frames, high-abrasion concrete slabs, raw-material yards, and plant utility buildings tailored to each manufacturing layout.',
    ],
    workPackages: [
      {
        title: 'Crane-Bay PEB & Heavy Structural Frames',
        items: [
          'High-bay steel columns with corbels and crane girders for 10T–50T+ EOT cranes',
          'High-ventilation ridge monitors, louvred walls and natural daylight panels',
          'Heavy-duty concrete plinth walls and fire-rated compartment walls',
        ],
      },
      {
        title: 'Machine Pits & High-Abrasion Floors',
        items: [
          'Deep reinforced concrete pits for CNCs, hydraulic test benches and corrugators',
          'Armoured joint slabs with metallic/quartz dry-shake hardeners',
          'Scrap-handling trenches, coolant sumps and weighbridge civil pits',
        ],
      },
      {
        title: 'Material Yards & Packaging Warehousing',
        items: [
          'Heavy-load coil and jumbo-reel storage yards with rigid concrete paving',
          'Covered dispatch bays, dock shelters and internal heavy-haul roads',
          'Compressor rooms, cooling-water basins and transformer plinths',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can AARAA construct PEB factories engineered for heavy overhead EOT cranes?',
        a: 'Yes. AARAA coordinates structural foundations, anchor-bolt pedestals, and crane-girder PEB steel erection designed specifically for the crane capacity, wheel loads and span specified by the structural engineer.',
      },
      {
        q: 'Are specific steel, polymer or packaging projects named on this page?',
        a: 'No. In keeping with confidentiality and publication standards, early-stage sector signals are consolidated here without naming third parties or claiming unverified sites.',
      },
    ],
  },
  {
    slug: 'chemicals',
    kind: 'sector',
    urlPath: '/industrial-projects/chemicals',
    indexable: true,
    statusBadge: 'Sector Hub · Specialty Chemicals & Process Support',
    locationTarget: 'Tamil Nadu (Cuddalore & Coastal Process Estates)',
    seoTitle: 'Chemical & Process Plant Civil & Utility Infrastructure in Tamil Nadu | AARAA',
    metaDescription:
      'Equipment foundations, pipe-rack civil supports, acid-resistant flooring, utility buildings and admin/lab blocks for chemical complexes in Tamil Nadu.',
    h1: 'Specialty Chemicals & Process Support Civil Infrastructure in Tamil Nadu',
    heroEyebrow: 'PROCESS & CHEMICAL PLANT SUPPORT',
    heroLead:
      'RCC equipment foundations, pipe-rack civil piers, bunded containment slabs, control/lab buildings and non-process utility blocks for chemical estates in Tamil Nadu.',
    heroImage: INDUSTRIAL_IMAGES.chemicalsHero,
    supportingImage: INDUSTRIAL_IMAGES.detailMep,
    relatedLocationSlugs: ['cuddalore-specialty-chemicals'],
    consolidatedSummary:
      'Provides sector-level engineering context for specialty chemicals and fluorochemicals support infrastructure across Tamil Nadu, linking directly to the Cuddalore specialty chemicals page.',
    overviewTitle: 'Civil, Structural & Non-Process Buildings Within Defined Scope',
    overviewParagraphs: [
      'Specialty chemical and fluorochemical manufacturing expansions rely on durable civil substructures and non-process support buildings—capable of resisting corrosive coastal atmospheres, chemical spills, and heavy static/dynamic equipment loads.',
      'Process reaction engineering, licensed hazardous-area instrumentation, and statutory environmental technology remain strictly with qualified process specialists, while AARAA Infrastructure executes defined civil, structural, pipe-rack foundation, containment, laboratory/control-room, and utility-building packages.',
    ],
    workPackages: [
      {
        title: 'Process Equipment & Pipe-Rack Civil Works',
        items: [
          'RCC reactor/vessel pedestals, tank-farm ring beams and secondary containment bunds',
          'Concrete pipe-rack piers, sleeper foundations and cable-trench networks',
          'Sulfate-resistant and coastal-durability concrete mix execution',
        ],
      },
      {
        title: 'Chemical-Resistant Floors & Drainage',
        items: [
          'Acid/alkali-resistant epoxy, tile-lined or polymer-concrete bund floors',
          'Segregated process-effluent drains, neutralisation pits and stormwater channels',
          'Tanker loading/unloading spill-containment aprons',
        ],
      },
      {
        title: 'Control Rooms, Labs & Utility Blocks',
        items: [
          'Blast-resistant or positive-pressure control rooms and QA testing laboratories',
          'MCC/switchgear buildings, workshop sheds and warehouse stores',
          'Administrative blocks, occupational-health rooms and staff welfare buildings',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does AARAA design or supply chemical process technology?',
        a: 'No. Chemical process design, hazardous-area classification, and statutory process equipment remain strictly with qualified process licensors and specialist engineers. AARAA executes approved civil, structural, containment, laboratory/control building and utility-support packages.',
      },
      {
        q: 'How does AARAA address coastal corrosion on Cuddalore chemical sites?',
        a: 'Through specification-compliant cover blocks, low-permeability concrete grades, protective epoxy/PU rebar and concrete coatings, and hot-dip galvanised or coated secondary steel details.',
      },
    ],
  },
];
