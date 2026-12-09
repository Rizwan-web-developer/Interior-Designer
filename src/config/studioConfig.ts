export interface MaterialSwatch {
  name: string;
  material: string;
  hex: string;
}

export type ArtworkVariant =
  | 'living-arch'
  | 'foyer-stair'
  | 'kitchen-monolith'
  | 'bedroom-japandi'
  | 'bath-spa'
  | 'office-executive'
  | 'villa-courtyard'
  | 'apartment-loft'
  | 'commercial-gallery'
  | 'space-plan'
  | 'render-wireframe'
  | 'furniture-curation'
  | 'renovation-section'
  | 'turnkey-elevation'
  | 'concept-moodboard'
  | 'scandinavian-hearth'
  | 'classic-molding'
  | 'industrial-atelier';

export interface StudioService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
  image: string;
  artworkVariant: ArtworkVariant;
}

export type ProjectCategory =
  | 'All Projects'
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Kitchens'
  | 'Bathrooms'
  | 'Apartments'
  | 'Luxury Villas'
  | 'Offices'
  | 'Commercial Spaces';

export interface StudioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All Projects'>[];
  location: string;
  year: string;
  area: string;
  aspect: 'wide' | 'portrait' | 'square' | 'landscape';
  image: string;
  galleryImages: string[];
  artworkVariant: ArtworkVariant;
  overview: string;
  designConcept: string;
  palette: MaterialSwatch[];
  details: {
    timeline: string;
    leadArchitect: string;
    scope: string;
  };
  galleryNotes: string[];
  relatedIds: string[];
  isSample?: boolean;
}

export interface TransformationCase {
  id: string;
  title: string;
  category: string;
  description: string;
  scopeSummary: string;
  projectId: string;
  beforeImage: string;
  afterImage: string;
  isMatchedPair?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  projectType: string;
  rating: number;
  quote: string;
  initials: string;
  isDemo: boolean;
}

export interface InspirationCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  paletteHexes: string[];
  artworkVariant: ArtworkVariant;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  title: string;
  location: string;
  image: string;
  artworkVariant: ArtworkVariant;
}

const PHOTOS = {
  heroLiving: '/src/assets/images/hero_luxury_living_1796818535312.jpg',
  aboutFoyer: '/src/assets/images/about_architectural_space_1796818535063.jpg',
  kitchen: '/src/assets/images/portfolio_penthouse_kitchen_1796818534828.jpg',
  bedroom: '/src/assets/images/portfolio_serene_bedroom_1796818536018.jpg',
  beforeRoom: '/src/assets/images/transformation_before_room_1796818536322.jpg',
  afterRoom: '/src/assets/images/transformation_after_room_1796818536309.jpg',
  bathroom: '/src/assets/images/portfolio_luxury_bathroom_1796819070453.jpg',
  office: '/src/assets/images/portfolio_executive_office_1796819070589.jpg',
  villa: '/src/assets/images/portfolio_villa_courtyard_1796819070698.jpg',
  loftDining: '/src/assets/images/portfolio_loft_dining_1796819071820.jpg',
  gallery: '/src/assets/images/portfolio_commercial_gallery_1796819071473.jpg',
  classicSalon: '/src/assets/images/portfolio_classic_salon_1796819071818.jpg',
};

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Living Rooms',
  'Bedrooms',
  'Kitchens',
  'Bathrooms',
  'Apartments',
  'Luxury Villas',
  'Offices',
  'Commercial Spaces',
];

export const STUDIO_CONFIG = {
  brand: {
    name: 'ATELIER INTERIORS',
    shortName: 'Atelier Interiors',
    subtitle: 'INTERIOR DESIGN STUDIO',
    tagline: 'Creating timeless spaces that inspire everyday living.',
    established: 'Est. 2014',
    locations: ['New York', 'Milan', 'Dubai'],
    primaryLocation: 'SoHo, New York · Worldwide Commissions',
    copyright: '© 2026 Atelier Interiors. All Rights Reserved.',
  },
  contact: {
    phone: '+1 (212) 555-0194',
    whatsappNumber: '12125550194', // Replace with actual business WhatsApp number (digits only with country code)
    whatsappDefaultMessage:
      'Hello! I am interested in your interior design services. I would like to discuss my project.',
    email: 'studio@atelierinteriors.example',
    address: '458 Mercer Street, Penthouse Suite, SoHo, New York, NY 10013',
    workingHours: 'Mon – Fri: 9:30 AM – 6:30 PM · Sat: By Private Appointment',
    mapCoordinates: '40.7254° N, 73.9985° W',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    pinterest: 'https://pinterest.com',
    linkedin: 'https://linkedin.com',
    instagramHandle: '@atelierinteriors.studio',
  },
  colors: {
    ivory: '#F7F5F0',
    beige: '#E9E2D8',
    charcoal: '#252525',
    taupe: '#A99B8A',
    white: '#FFFFFF',
  },
  hero: {
    image: PHOTOS.heroLiving,
    heading: 'Spaces That Inspire. Interiors That Feel Like Home.',
    supportingText:
      'We create timeless interiors that combine thoughtful design, refined aesthetics, and everyday functionality.',
    verticalLabel: 'Architectural Interiors · Vol. XII',
  },
  about: {
    sectionHeading: 'Designing Spaces. Creating Experiences.',
    eyebrow: 'Who We Are',
    mainHeading: 'Your Vision, Our Creative Expertise.',
    paragraph:
      'We are a passionate interior design studio dedicated to transforming ordinary spaces into extraordinary experiences. From concept to completion, we create thoughtfully designed environments that reflect your personality, lifestyle, and aspirations.',
    image: PHOTOS.aboutFoyer,
    pillars: [
      {
        title: 'Our Design Philosophy',
        description:
          'Quiet luxury rooted in natural light, honest stone and timber, and spatial calm that endures beyond passing trends.',
      },
      {
        title: 'Our Commitment to Quality',
        description:
          'We partner exclusively with master artisans, bespoke millworkers, and heritage European suppliers to deliver museum-grade finishes.',
      },
      {
        title: 'Our Attention to Detail',
        description:
          'Every shadow reveal, brass fixture alignment, and textile weave is drawn, sampled, and inspected on site to millimeter precision.',
      },
    ],
    storyModal: {
      founded: '2014 in New York, expanding to Milan and Dubai',
      founderQuote:
        'A room should never shout for attention; it should quietly restore the people who live within it.',
      founderName: 'Elena Vance, Principal Architect & Creative Director',
      narrative:
        'Founded over a decade ago, Atelier Interiors began as a boutique architectural interiors practice focused on historic brownstones and contemporary penthouses. Today our multidisciplinary studio brings together interior architects, lighting specialists, furniture curators, and project directors to guide private residences and flagship commercial spaces from raw structural concept through final styling.',
    },
  },
  statisticsNote:
    'Sample studio metrics shown for demonstration — replace with verified practice data in studio configuration.',
  statistics: [
    { value: 150, suffix: '+', label: 'Projects Designed' },
    { value: 12, suffix: '+', label: 'Years of Experience' },
    { value: 95, suffix: '+', label: 'Happy Clients' },
    { value: 25, suffix: '+', label: 'Design Awards & Recognitions' },
  ],
  services: [
    {
      id: 'residential-interior-design',
      number: '01',
      title: 'Residential Interior Design',
      shortDescription:
        'Comprehensive architectural interior design tailored to private residences, townhomes, and bespoke estates.',
      fullDescription:
        'From spatial reconfiguration to custom joinery and heirloom styling, we orchestrate whole-home environments that balance quiet elegance with daily comfort.',
      deliverables: [
        'Architectural floorplans & spatial flow optimization',
        'Custom millwork, stone & lighting specifications',
        'Full finish schedules & material sample boards',
        'Site supervision through final styling & installation',
      ],
      timeline: '4 – 10 months',
      idealFor: 'Private homes, penthouses, and luxury villas',
      image: PHOTOS.aboutFoyer,
      artworkVariant: 'foyer-stair',
    },
    {
      id: 'luxury-living-room-design',
      number: '02',
      title: 'Luxury Living Room Design',
      shortDescription:
        'Proportion-driven entertaining lounges and serene family salons anchored by bespoke furniture and warm daylight.',
      fullDescription:
        'We design living rooms that act as the architectural heart of the home—pairing sculptural seating, stone hearths, acoustic warmth, and layered ambient lighting.',
      deliverables: [
        'Conversation seating layouts & circulation planning',
        'Custom fireplace surrounds & feature wall millwork',
        'Bespoke sofa, rug & art curation',
        'Dimmable architectural & decorative lighting plan',
      ],
      timeline: '8 – 14 weeks',
      idealFor: 'Primary salons, penthouse great rooms, and formal lounges',
      image: PHOTOS.heroLiving,
      artworkVariant: 'living-arch',
    },
    {
      id: 'bedroom-interior-design',
      number: '03',
      title: 'Bedroom Interior Design',
      shortDescription:
        'Restorative private sanctuaries crafted with tactile natural linens, acoustic calm, and warm architectural tones.',
      fullDescription:
        'Our primary suites prioritize tranquility, restorative acoustics, concealed wardrobe storage, and soft diffused lighting that transitions effortlessly from morning to dusk.',
      deliverables: [
        'Custom upholstered beds & integrated bedside joinery',
        'Walk-in dressing room & wardrobe architecture',
        'Motorized blackout & sheer drapery specification',
        'Acoustic wall treatments & warm cove lighting',
      ],
      timeline: '6 – 12 weeks',
      idealFor: 'Master suites, guest suites, and boutique residences',
      image: PHOTOS.bedroom,
      artworkVariant: 'bedroom-japandi',
    },
    {
      id: 'kitchen-design',
      number: '04',
      title: 'Kitchen Design',
      shortDescription:
        'Sculptural culinary spaces combining monolithic natural stone islands, fluted timber cabinetry, and precision ergonomics.',
      fullDescription:
        'Engineered for both daily culinary ritual and refined entertaining, our kitchens integrate concealed appliances, custom stone fabrication, and timeless joinery.',
      deliverables: [
        'Ergonomic work-triangle & scullery layout',
        'Bespoke cabinetry elevations & hardware selection',
        'Natural stone slab selection & edge detailing',
        'Integrated appliance, plumbing & task lighting plans',
      ],
      timeline: '10 – 16 weeks',
      idealFor: 'Chef kitchens, open-plan entertaining kitchens, and pantries',
      image: PHOTOS.kitchen,
      artworkVariant: 'kitchen-monolith',
    },
    {
      id: 'bathroom-design',
      number: '05',
      title: 'Bathroom Design',
      shortDescription:
        'Spa-inspired stone wet rooms, sculpted marble vanities, and calming rituals shaped by steam and natural light.',
      fullDescription:
        'We elevate private bathrooms into serene wellness retreats using honed travertine, radiant heated floors, unlacquered brassware, and architectural glazing.',
      deliverables: [
        'Waterproofing, wet-zone & drainage coordination',
        'Custom floating stone vanity & mirror millwork',
        'Boutique fixture, brassware & steam suite sourcing',
        'Tile & stone slab book-matching layouts',
      ],
      timeline: '8 – 14 weeks',
      idealFor: 'Primary spa baths, powder rooms, and wellness suites',
      image: PHOTOS.bathroom,
      artworkVariant: 'bath-spa',
    },
    {
      id: 'office-commercial-interiors',
      number: '06',
      title: 'Office & Commercial Interiors',
      shortDescription:
        'Brand-aligned hospitality lounges, private offices, galleries, and flagship retail interiors that command presence.',
      fullDescription:
        'We translate institutional identity into tactile spatial experiences—balancing acoustic performance, durability, and unmistakable architectural prestige.',
      deliverables: [
        'Workplace zoning & acoustic engineering',
        'Reception, boardroom & hospitality suite design',
        'Commercial-grade bespoke furniture & lighting',
        'Code compliance & contractor coordination',
      ],
      timeline: '3 – 8 months',
      idealFor: 'Executive suites, boutique hotels, showrooms, and galleries',
      image: PHOTOS.office,
      artworkVariant: 'office-executive',
    },
    {
      id: 'space-planning',
      number: '07',
      title: 'Space Planning',
      shortDescription:
        'Intelligent architectural zoning that unlocks daylight, sightlines, storage capacity, and effortless movement.',
      fullDescription:
        'Before a single material is selected, we refine floorplans down to the inch—resolving structural constraints and optimizing every square foot for how you live.',
      deliverables: [
        'Measured as-built survey & spatial audit',
        'Multiple schematic furniture & partition options',
        'Sightline, daylight & circulation studies',
        'Final dimensioned architectural floorplans',
      ],
      timeline: '3 – 6 weeks',
      idealFor: 'Pre-renovation planning, new builds, and awkward floorplans',
      image: PHOTOS.villa,
      artworkVariant: 'space-plan',
    },
    {
      id: '3d-visualization-rendering',
      number: '08',
      title: '3D Visualization & Rendering',
      shortDescription:
        'Photorealistic architectural lighting studies and material perspectives before construction begins.',
      fullDescription:
        'Experience your finished space with complete clarity through daylight-accurate 3D renders, allowing confident decisions on stone veining, timber tone, and furniture scale.',
      deliverables: [
        'Architectural 3D modeling of rooms & custom millwork',
        'Natural daylight & evening artificial lighting studies',
        'Photorealistic high-resolution room perspectives',
        'Material & finish iterative look-development',
      ],
      timeline: '2 – 5 weeks',
      idealFor: 'Design approvals, new developments, and remote clients',
      image: PHOTOS.gallery,
      artworkVariant: 'render-wireframe',
    },
    {
      id: 'furniture-selection-styling',
      number: '09',
      title: 'Furniture Selection & Styling',
      shortDescription:
        'Curated collectible pieces, custom upholstery, rugs, lighting, and art objects harmonized into a cohesive narrative.',
      fullDescription:
        'We source from premier Italian, Nordic, and bespoke American workshops, managing procurement, warehousing, white-glove delivery, and final editorial styling.',
      deliverables: [
        'Room-by-room FF&E specification & budget schedule',
        'Custom upholstery, textile & drapery fabrication',
        'Art, ceramic & sculptural object curation',
        'White-glove installation & editorial styling day',
      ],
      timeline: '8 – 16 weeks',
      idealFor: 'Completed shells seeking refined furnishings and artful finishing',
      image: PHOTOS.loftDining,
      artworkVariant: 'furniture-curation',
    },
    {
      id: 'renovation-remodeling',
      number: '10',
      title: 'Renovation & Remodeling',
      shortDescription:
        'Structural reimagining of dated residences into light-filled, contemporary architectural interiors.',
      fullDescription:
        'From gut renovations to historic preservation, we guide architectural demolition, MEP coordination, structural openings, and high-craft surface renewal.',
      deliverables: [
        'Full demolition & new construction drawing sets',
        'Contractor bidding, vetting & schedule oversight',
        'Bi-weekly site walk-throughs & quality inspections',
        'Punch-list completion & handover documentation',
      ],
      timeline: '4 – 12 months',
      idealFor: 'Pre-war apartments, townhouses, and full residential updates',
      image: PHOTOS.afterRoom,
      artworkVariant: 'renovation-section',
    },
    {
      id: 'turnkey-interior-solutions',
      number: '11',
      title: 'Turnkey Interior Solutions',
      shortDescription:
        'Single-point accountability from initial brief and architectural design through construction, procurement, and handover.',
      fullDescription:
        'Designed for busy executives and international homeowners, our turnkey model manages every contractor, artisan, shipment, and detail until you step into a ready home.',
      deliverables: [
        'End-to-end design, budgeting & master scheduling',
        'Dedicated project director & procurement logistics',
        'Full vendor, contractor & trade coordination',
        'Move-in ready styling including linens & tableware',
      ],
      timeline: '5 – 12 months',
      idealFor: 'Turnkey residences, international estates, and second homes',
      image: PHOTOS.classicSalon,
      artworkVariant: 'turnkey-elevation',
    },
    {
      id: 'custom-interior-concepts',
      number: '12',
      title: 'Custom Interior Concepts',
      shortDescription:
        'Bespoke aesthetic direction, tactile material palettes, and signature spatial narratives crafted from scratch.',
      fullDescription:
        'For clients or architects seeking a singular creative vision, we compose comprehensive concept books—defining mood, bespoke furniture silhouettes, and architectural language.',
      deliverables: [
        'Bespoke design narrative & architectural mood boards',
        'Curated physical box of stone, timber & textile samples',
        'Signature custom furniture & lighting sketches',
        'Color, texture & atmospheric direction guide',
      ],
      timeline: '3 – 6 weeks',
      idealFor: 'Creative direction, boutique hospitality, and custom builds',
      image: PHOTOS.gallery,
      artworkVariant: 'concept-moodboard',
    },
  ] as StudioService[],
  projects: [
    {
      id: 'mercer-penthouse-salon',
      title: 'Mercer Penthouse Salon',
      category: 'Living Rooms',
      secondaryCategories: ['Apartments'],
      location: 'SoHo, New York',
      year: '2025',
      area: '3,800 sq ft',
      aspect: 'wide',
      image: PHOTOS.heroLiving,
      galleryImages: [PHOTOS.heroLiving, PHOTOS.loftDining, PHOTOS.kitchen],
      artworkVariant: 'living-arch',
      overview:
        'An elevated full-floor SoHo residence reimagined around double-height bronze glazing, fluted white oak architecture, and serene gallery proportions.',
      designConcept:
        'We stripped away compartmentalized partitions to let morning sunlight travel deep across honed limestone floors, anchoring the salon with a sculptural curved bouclé sofa and monolithic travertine hearth.',
      palette: [
        { name: 'Warm Ivory Limewash', material: 'Mineral Plaster', hex: '#F7F5F0' },
        { name: 'Honed Roman Travertine', material: 'Natural Stone', hex: '#DDD3C4' },
        { name: 'Fluted European Oak', material: 'Architectural Timber', hex: '#C2A887' },
        { name: 'Aged Bronze', material: 'Patina Metal', hex: '#5D5347' },
      ],
      details: {
        timeline: '7 Months',
        leadArchitect: 'Elena Vance',
        scope: 'Full Architectural Interior & Bespoke Furniture',
      },
      galleryNotes: [
        'Main Salon Perspective — Bronze Fenestration & Travertine Hearth',
        'Adjacent Dining Pavilion — Sculptural Travertine & Fluted Oak',
        'Culinary Wing — Honed Quartzite & Custom Cabinetry',
      ],
      relatedIds: ['tribeca-culinary-atelier', 'kyoto-serenity-suite', 'bellagio-courtyard-villa'],
      isSample: true,
    },
    {
      id: 'villa-aurora-foyer',
      title: 'Villa Aurora Sculptural Foyer',
      category: 'Luxury Villas',
      location: 'Beverly Hills, California',
      year: '2025',
      area: '6,400 sq ft',
      aspect: 'portrait',
      image: PHOTOS.aboutFoyer,
      galleryImages: [PHOTOS.aboutFoyer, PHOTOS.villa, PHOTOS.bathroom],
      artworkVariant: 'foyer-stair',
      overview:
        'A double-height residential atrium anchored by a hand-troweled limewash spiral staircase descending beneath a framed architectural skylight.',
      designConcept:
        'Daylight acts as the primary ornament: shifting across curved plaster geometry from dawn to dusk while travertine slab flooring grounds the threshold in quiet permanence.',
      palette: [
        { name: 'Chalk Limewash', material: 'Hand-Troweled Plaster', hex: '#EDE7DC' },
        { name: 'Vein-Cut Travertine', material: 'Honed Flooring', hex: '#D8CEBF' },
        { name: 'Brushed Bronze', material: 'Balustrade & Sconces', hex: '#6B5D4D' },
        { name: 'Natural Belgian Linen', material: 'Bench Upholstery', hex: '#E4DDD2' },
      ],
      details: {
        timeline: '10 Months',
        leadArchitect: 'Marcus Thorne',
        scope: 'Interior Architecture, Staircase Geometry & Lighting',
      },
      galleryNotes: [
        'Double-Height Atrium & Skylight Aperture',
        'Garden Loggia Transition & Courtyard Pool',
        'Primary Travertine Spa Suite',
      ],
      relatedIds: ['mercer-penthouse-salon', 'bellagio-courtyard-villa', 'palm-stone-sanctuary'],
      isSample: true,
    },
    {
      id: 'tribeca-culinary-atelier',
      title: 'Tribeca Monolith Kitchen',
      category: 'Kitchens',
      secondaryCategories: ['Apartments'],
      location: 'Tribeca, New York',
      year: '2025',
      area: '2,950 sq ft',
      aspect: 'landscape',
      image: PHOTOS.kitchen,
      galleryImages: [PHOTOS.kitchen, PHOTOS.loftDining, PHOTOS.heroLiving],
      artworkVariant: 'kitchen-monolith',
      overview:
        'A contemporary architectural kitchen centered around a cantilevered honed quartzite waterfall island and seamless fluted white oak pantry walls.',
      designConcept:
        'Designed for effortless flow between quiet morning coffee rituals and private chef dinners, concealing every appliance behind precision-milled oak doors.',
      palette: [
        { name: 'Taj Mahal Quartzite', material: 'Honed Stone Slab', hex: '#D9CEBE' },
        { name: 'Quarter-Sawn White Oak', material: 'Fluted Joinery', hex: '#B89872' },
        { name: 'Champagne Brass', material: 'Unlacquered Tapware', hex: '#A9916E' },
        { name: 'Warm Chalk', material: 'Matte Plaster Ceiling', hex: '#F4F1EA' },
      ],
      details: {
        timeline: '5 Months',
        leadArchitect: 'Clara Lindqvist',
        scope: 'Custom Kitchen Architecture & Millwork Fabrication',
      },
      galleryNotes: [
        'Monolithic Island & Garden Glazing View',
        'Dining Table Pairing & Linear Bronze Lighting',
        'Connected Living Room Hearth Sightline',
      ],
      relatedIds: ['mercer-penthouse-salon', 'kyoto-serenity-suite', 'brera-espresso-kitchen'],
      isSample: true,
    },
    {
      id: 'kyoto-serenity-suite',
      title: 'Kyoto Serenity Master Suite',
      category: 'Bedrooms',
      location: 'Zurich, Switzerland',
      year: '2025',
      area: '1,150 sq ft',
      aspect: 'landscape',
      image: PHOTOS.bedroom,
      galleryImages: [PHOTOS.bedroom, PHOTOS.bathroom, PHOTOS.afterRoom],
      artworkVariant: 'bedroom-japandi',
      overview:
        'A calm Japandi primary bedroom blending Swiss architectural precision with organic Japanese timber restraint and soft linen light filtration.',
      designConcept:
        'Floating walnut nightstands, exposed oak ceiling beams, and textured clay-plaster walls establish a meditative sanctuary free from visual noise.',
      palette: [
        { name: 'Raw Clay Plaster', material: 'Textured Wall Finish', hex: '#CBBFA9' },
        { name: 'Oatmeal Linen', material: 'Upholstery & Drapery', hex: '#E9E2D8' },
        { name: 'Smoked Walnut', material: 'Floating Joinery', hex: '#6E5540' },
        { name: 'Hand-Loomed Wool', material: 'Bouclé Area Rug', hex: '#D8CFC1' },
      ],
      details: {
        timeline: '4 Months',
        leadArchitect: 'Elena Vance',
        scope: 'Primary Suite Architecture & Custom Furnishings',
      },
      galleryNotes: [
        'Primary Bed & Limewash Wall Elevation',
        'En-Suite Carved Travertine Wellness Bath',
        'Private Sitting Lounge with Arched Niches',
      ],
      relatedIds: ['mercer-penthouse-salon', 'palm-stone-sanctuary', 'oslo-nordic-bedroom'],
      isSample: true,
    },
    {
      id: 'palm-stone-sanctuary',
      title: 'Palm Stone Wet-Room Sanctuary',
      category: 'Bathrooms',
      location: 'Dubai Hills, UAE',
      year: '2024',
      area: '680 sq ft',
      aspect: 'portrait',
      image: PHOTOS.bathroom,
      galleryImages: [PHOTOS.bathroom, PHOTOS.aboutFoyer, PHOTOS.bedroom],
      artworkVariant: 'bath-spa',
      overview:
        'A private residential hammam and spa bath carved from continuous honed travertine slabs with recessed skylight illumination.',
      designConcept:
        'Water, stone, and indirect cove warmth replace traditional cabinetry clutter—creating a tranquil wellness room with monolithic basin geometry.',
      palette: [
        { name: 'Silver Travertine', material: 'Book-Matched Slab', hex: '#CBC4B8' },
        { name: 'Tadelakt Plaster', material: 'Waterproof Wall', hex: '#EAE4DA' },
        { name: 'Brushed Brass', material: 'Architectural Brassware', hex: '#9A8468' },
        { name: 'Natural Oak', material: 'Floating Vanity Base', hex: '#B89872' },
      ],
      details: {
        timeline: '4 Months',
        leadArchitect: 'Marcus Thorne',
        scope: 'Wellness Bathroom Architecture & Stone Fabrication',
      },
      galleryNotes: [
        'Carved Travertine Soaking Vessel & Book-Matched Stone Wall',
        'Skylit Dressing Foyer & Plaster Staircase',
        'Connecting Primary Linen Sanctuary',
      ],
      relatedIds: ['villa-aurora-foyer', 'kyoto-serenity-suite', 'alpine-mineral-bath'],
      isSample: true,
    },
    {
      id: 'veritas-executive-atelier',
      title: 'Veritas Executive Atelier',
      category: 'Offices',
      secondaryCategories: ['Commercial Spaces'],
      location: 'Mayfair, London',
      year: '2024',
      area: '5,200 sq ft',
      aspect: 'wide',
      image: PHOTOS.office,
      galleryImages: [PHOTOS.office, PHOTOS.gallery, PHOTOS.classicSalon],
      artworkVariant: 'office-executive',
      overview:
        'A private family office and investment library designed with smoked European oak shelving, a monolithic travertine desk, and collector seating.',
      designConcept:
        'Rejecting sterile corporate tropes, the suite unfolds like a collector’s private residence—pairing bespoke boardroom stonework with quiet reading alcoves.',
      palette: [
        { name: 'Smoked European Oak', material: 'Library Millwork', hex: '#634E3A' },
        { name: 'Honed Travertine', material: 'Executive Desk', hex: '#DDD3C4' },
        { name: 'Cognac Leather', material: 'Lounge Armchair', hex: '#8F5D38' },
        { name: 'Warm Ivory Plaster', material: 'Ceiling Coffer', hex: '#F3EFE7' },
      ],
      details: {
        timeline: '6 Months',
        leadArchitect: 'Clara Lindqvist',
        scope: 'Commercial Interior Architecture & Acoustic Curation',
      },
      galleryNotes: [
        'Executive Library & Travertine Desk',
        'Private Client Gallery Threshold',
        'Heritage Meeting Salon & Hearth',
      ],
      relatedIds: ['galeria-solis-flagship', 'mercer-penthouse-salon', 'bond-street-loft'],
      isSample: true,
    },
    {
      id: 'bellagio-courtyard-villa',
      title: 'Bellagio Courtyard Villa',
      category: 'Luxury Villas',
      location: 'Lake Como, Italy',
      year: '2024',
      area: '8,100 sq ft',
      aspect: 'landscape',
      image: PHOTOS.villa,
      galleryImages: [PHOTOS.villa, PHOTOS.aboutFoyer, PHOTOS.classicSalon],
      artworkVariant: 'villa-courtyard',
      overview:
        'Indoor-outdoor Mediterranean villa restoration uniting limestone colonnades, arched bronze openings, and bespoke Italian linen seating.',
      designConcept:
        'Every sightline frames the courtyard pool through tall bronze-profiled arches while interior palettes echo local limestone and olive timber.',
      palette: [
        { name: 'Limestone Masonry', material: 'Italian Quarry Stone', hex: '#CFC3B0' },
        { name: 'Sunlit Ivory', material: 'Lime Plaster', hex: '#F5F2EB' },
        { name: 'Olive Wood', material: 'Custom Timber Beams', hex: '#9A8165' },
        { name: 'Natural Linen', material: 'Outdoor Lounge', hex: '#E8E0D4' },
      ],
      details: {
        timeline: '12 Months',
        leadArchitect: 'Elena Vance',
        scope: 'Full Villa Restoration & Turnkey Furnishing',
      },
      galleryNotes: [
        'Arched Glass Pavilion Opening to Reflecting Pool',
        'Double-Height Plaster Atrium',
        'Formal Drawing Room & Marble Mantel',
      ],
      relatedIds: ['villa-aurora-foyer', 'mercer-penthouse-salon', 'kyoto-serenity-suite'],
      isSample: true,
    },
    {
      id: 'bond-street-loft',
      title: 'Bond Street Architectural Loft',
      category: 'Apartments',
      location: 'NoHo, New York',
      year: '2024',
      area: '2,600 sq ft',
      aspect: 'square',
      image: PHOTOS.loftDining,
      galleryImages: [PHOTOS.loftDining, PHOTOS.heroLiving, PHOTOS.kitchen],
      artworkVariant: 'apartment-loft',
      overview:
        'A light-filled architectural loft balancing fluted oak paneling, a raw-edge travertine dining table, and sculptural bouclé seating.',
      designConcept:
        'Floating architectural volumes define dining, living, and culinary zones beneath exposed concrete beams and full-height courtyard glazing.',
      palette: [
        { name: 'Gallery Concrete', material: 'Architectural Beam', hex: '#C6C1B8' },
        { name: 'Fluted White Oak', material: 'Feature Wall', hex: '#C2A887' },
        { name: 'Rough-Hewn Travertine', material: 'Dining Table', hex: '#DDD3C4' },
        { name: 'Cream Bouclé', material: 'Dining Chairs', hex: '#EDE7DC' },
      ],
      details: {
        timeline: '5 Months',
        leadArchitect: 'Marcus Thorne',
        scope: 'Loft Reconfiguration & Turnkey Styling',
      },
      galleryNotes: [
        'Travertine Dining Room & Courtyard Glazing',
        'Great Room Living Lounge',
        'Integrated Oak Kitchen Wing',
      ],
      relatedIds: ['mercer-penthouse-salon', 'tribeca-culinary-atelier', 'veritas-executive-atelier'],
      isSample: true,
    },
    {
      id: 'galeria-solis-flagship',
      title: 'Galería Solis Flagship Showroom',
      category: 'Commercial Spaces',
      location: 'Milan, Italy',
      year: '2025',
      area: '4,500 sq ft',
      aspect: 'portrait',
      image: PHOTOS.gallery,
      galleryImages: [PHOTOS.gallery, PHOTOS.office, PHOTOS.aboutFoyer],
      artworkVariant: 'commercial-gallery',
      overview:
        'A sculptural luxury design showroom featuring vaulted limewash plaster arches, travertine display plinths, and museum spotlighting.',
      designConcept:
        'Conceived as a serene art foundation rather than a retail store, visitors glide between curated architectural vignettes bathed in calibrated gallery light.',
      palette: [
        { name: 'Brushed Limestone', material: 'Plinths & Flooring', hex: '#E4DDD1' },
        { name: 'Vaulted Limewash', material: 'Curved Gallery Arches', hex: '#F3EFE8' },
        { name: 'Deep Charcoal', material: 'Display Accents', hex: '#252525' },
        { name: 'Warm Brass', material: 'Track & Fixture Detail', hex: '#B39B7D' },
      ],
      details: {
        timeline: '6 Months',
        leadArchitect: 'Elena Vance',
        scope: 'Spatial Identity, Fixtures & Lighting Design',
      },
      galleryNotes: [
        'Vaulted Plaster Gallery Corridor',
        'Private Collector Consultation Office',
        'Entry Travertine Bench & Skylight',
      ],
      relatedIds: ['veritas-executive-atelier', 'villa-aurora-foyer', 'mercer-penthouse-salon'],
      isSample: true,
    },
    {
      id: 'montclair-arched-living',
      title: 'Montclair Arched Residence',
      category: 'Living Rooms',
      location: 'Montclair, New Jersey',
      year: '2025',
      area: '3,200 sq ft',
      aspect: 'landscape',
      image: PHOTOS.afterRoom,
      galleryImages: [PHOTOS.afterRoom, PHOTOS.beforeRoom, PHOTOS.kitchen],
      artworkVariant: 'living-arch',
      overview:
        'Complete gut transformation of a dated family room into a luminous architectural salon with recessed arched plaster niches.',
      designConcept:
        'By framing a central garden window with symmetrical limewash arches and concealed warm LED coves, the room gained vertical stature and tactile warmth.',
      palette: [
        { name: 'Warm Sand Plaster', material: 'Limewash Walls', hex: '#E6DDD0' },
        { name: 'Herringbone Oak', material: 'Engineered Hardwood', hex: '#C7AE8D' },
        { name: 'Natural Ivory Linen', material: 'Sectional Seating', hex: '#F2EDE4' },
        { name: 'Raw Travertine', material: 'Coffee Table Slab', hex: '#D3C7B6' },
      ],
      details: {
        timeline: '4 Months',
        leadArchitect: 'Clara Lindqvist',
        scope: 'Renovation Architecture, Cove Lighting & Styling',
      },
      galleryNotes: [
        'Symmetrical Arched Shelving & Central Window',
        'Original Pre-Renovation Room Survey Condition',
        'Adjacent Renovated Kitchen Island',
      ],
      relatedIds: ['mercer-penthouse-salon', 'bond-street-loft', 'kyoto-serenity-suite'],
      isSample: true,
    },
    {
      id: 'brera-espresso-kitchen',
      title: 'Brera Walnut & Stone Kitchen',
      category: 'Kitchens',
      location: 'Brera, Milan',
      year: '2024',
      area: '1,850 sq ft',
      aspect: 'square',
      image: PHOTOS.kitchen,
      galleryImages: [PHOTOS.kitchen, PHOTOS.classicSalon, PHOTOS.loftDining],
      artworkVariant: 'kitchen-monolith',
      overview:
        'A refined Milanese apartment kitchen pairing warm oak fluted cabinetry with monolithic honed stone surfaces and brass fixtures.',
      designConcept:
        'Compact urban architecture solved with integrated tall pantry towers, seamless stone splashbacks, and warm natural daylight.',
      palette: [
        { name: 'Honed Quartzite', material: 'Waterfall Island', hex: '#C9BEB2' },
        { name: 'Fluted Oak', material: 'Veneered Millwork', hex: '#A98A66' },
        { name: 'Ivory Plaster', material: 'Matte Ceiling', hex: '#EFECE5' },
        { name: 'Brushed Brass', material: 'Gooseneck Tapware', hex: '#8F785C' },
      ],
      details: {
        timeline: '4 Months',
        leadArchitect: 'Elena Vance',
        scope: 'Kitchen Architecture & Italian Millwork Sourcing',
      },
      galleryNotes: [
        'Waterfall Stone Island & Oak Pantry',
        'Adjacent Classic Heritage Salon',
        'Formal Dining Extension',
      ],
      relatedIds: ['tribeca-culinary-atelier', 'bond-street-loft', 'oslo-nordic-bedroom'],
      isSample: true,
    },
    {
      id: 'oslo-nordic-bedroom',
      title: 'Oslo Nordic Timber Suite',
      category: 'Bedrooms',
      location: 'Oslo, Norway',
      year: '2024',
      area: '920 sq ft',
      aspect: 'portrait',
      image: PHOTOS.bedroom,
      galleryImages: [PHOTOS.bedroom, PHOTOS.bathroom, PHOTOS.loftDining],
      artworkVariant: 'scandinavian-hearth',
      overview:
        'A light-drenched Nordic bedroom celebrating wide timber planks, tactile wool textiles, and floor-to-ceiling sheer drapery.',
      designConcept:
        'Designed to maximize winter northern light through pale matte surfaces, soft oak curves, and layered warm wool textures.',
      palette: [
        { name: 'Natural Oak', material: 'Wide Plank Floor', hex: '#DFD4C4' },
        { name: 'Chalk White', material: 'Limewash Wall', hex: '#F6F4EF' },
        { name: 'Greige Wool', material: 'Hand-Loomed Rug', hex: '#C5BBAE' },
        { name: 'Warm Walnut', material: 'Floating Bedside Table', hex: '#7A614B' },
      ],
      details: {
        timeline: '3 Months',
        leadArchitect: 'Clara Lindqvist',
        scope: 'Bedroom Suite Architecture & Nordic Furniture Curation',
      },
      galleryNotes: [
        'Primary Nordic Suite & Sheer Drapery',
        'Private Travertine Morning Bath',
        'Timber Dining Alcove',
      ],
      relatedIds: ['kyoto-serenity-suite', 'montclair-arched-living', 'alpine-mineral-bath'],
      isSample: true,
    },
    {
      id: 'alpine-mineral-bath',
      title: 'Alpine Mineral Bathhouse',
      category: 'Bathrooms',
      location: 'Aspen, Colorado',
      year: '2025',
      area: '540 sq ft',
      aspect: 'square',
      image: PHOTOS.bathroom,
      galleryImages: [PHOTOS.bathroom, PHOTOS.villa, PHOTOS.bedroom],
      artworkVariant: 'bath-spa',
      overview:
        'A mountain residence master bath featuring book-matched limestone walls, floating oak vanity joinery, and a carved soaking vessel.',
      designConcept:
        'Tactile mineral surfaces meet warm timber to create a deeply restorative post-ski bathing sanctuary beneath a natural skylight.',
      palette: [
        { name: 'Book-Matched Travertine', material: 'Honed Slab', hex: '#CFC5B8' },
        { name: 'European Oak', material: 'Floating Vanity', hex: '#9D7B5A' },
        { name: 'Ivory Stone', material: 'Carved Soaking Tub', hex: '#EAE5DC' },
        { name: 'Brushed Brass', material: 'Wall Controls', hex: '#8F7655' },
      ],
      details: {
        timeline: '4 Months',
        leadArchitect: 'Marcus Thorne',
        scope: 'Spa Bath Architecture & Custom Stone Millwork',
      },
      galleryNotes: [
        'Freestanding Carved Tub & Skylight',
        'Stone Courtyard Terrace',
        'Primary Sleeping Quarters',
      ],
      relatedIds: ['palm-stone-sanctuary', 'oslo-nordic-bedroom', 'villa-aurora-foyer'],
      isSample: true,
    },
    {
      id: 'kensington-heritage-flat',
      title: 'Kensington Heritage Residence',
      category: 'Apartments',
      secondaryCategories: ['Living Rooms'],
      location: 'Kensington, London',
      year: '2024',
      area: '3,100 sq ft',
      aspect: 'landscape',
      image: PHOTOS.classicSalon,
      galleryImages: [PHOTOS.classicSalon, PHOTOS.office, PHOTOS.heroLiving],
      artworkVariant: 'classic-molding',
      overview:
        'A refined Georgian townhouse apartment pairing restored French cornice moldings with sculptural velvet seating and a carved marble mantel.',
      designConcept:
        'Honoring classic architectural symmetry while introducing modern comfort, warm ivory wall paneling, and curated contemporary art.',
      palette: [
        { name: 'Parchment White', material: 'Paneled Walls', hex: '#F3EFE6' },
        { name: 'Herringbone Walnut', material: 'Parquetry Floor', hex: '#8A7058' },
        { name: 'Olive Velvet', material: 'Sculptural Sofa', hex: '#7C6D32' },
        { name: 'Calacatta Marble', material: 'Fireplace Mantel', hex: '#D4CAC0' },
      ],
      details: {
        timeline: '8 Months',
        leadArchitect: 'Elena Vance',
        scope: 'Heritage Restoration & Full Interior Curation',
      },
      galleryNotes: [
        'Restored Drawing Room & Carved Stone Mantel',
        'Private Study & Smoked Oak Shelving',
        'Contemporary Salon Extension',
      ],
      relatedIds: ['mercer-penthouse-salon', 'bond-street-loft', 'veritas-executive-atelier'],
      isSample: true,
    },
  ] as StudioProject[],
  transformations: [
    {
      id: 'living-room-transformation',
      title: 'Living Room Transformation',
      category: 'Residential Renovation',
      description:
        'An outdated, fluorescent-lit living room transformed into a luminous sanctuary with recessed arched plaster niches, European herringbone oak, and architectural cove lighting.',
      scopeSummary: 'Structural plaster arches · Herringbone oak · Custom cove lighting · Bespoke furnishings',
      projectId: 'montclair-arched-living',
      beforeImage: PHOTOS.beforeRoom,
      afterImage: PHOTOS.afterRoom,
      isMatchedPair: true,
    },
    {
      id: 'luxury-bedroom-makeover',
      title: 'Luxury Bedroom Makeover',
      category: 'Primary Suite Redesign',
      description:
        'Converting a raw, dated shell into a serene Japandi retreat with limewash plaster, floating walnut joinery, and floor-to-ceiling sheer linen drapery.',
      scopeSummary: 'Acoustic plaster · Floating walnut joinery · Layered linen textiles',
      projectId: 'kyoto-serenity-suite',
      beforeImage: PHOTOS.beforeRoom,
      afterImage: PHOTOS.bedroom,
    },
    {
      id: 'modern-kitchen-renovation',
      title: 'Modern Kitchen Renovation',
      category: 'Culinary Architecture',
      description:
        'Replacing fragmented partitions with floor-to-ceiling fluted white oak pantry towers and a monolithic Taj Mahal quartzite island.',
      scopeSummary: 'Load-bearing reconfiguration · Waterfall quartzite slab · Concealed appliances',
      projectId: 'tribeca-culinary-atelier',
      beforeImage: PHOTOS.beforeRoom,
      afterImage: PHOTOS.kitchen,
    },
    {
      id: 'bathroom-transformation',
      title: 'Bathroom Transformation',
      category: 'Private Wellness Spa',
      description:
        'Reimagining an empty structural room into an architectural stone wet room with carved travertine soaking vessel and skylight warmth.',
      scopeSummary: 'Wet-room waterproofing · Vein-cut travertine · Custom brassware',
      projectId: 'palm-stone-sanctuary',
      beforeImage: PHOTOS.beforeRoom,
      afterImage: PHOTOS.bathroom,
    },
    {
      id: 'apartment-interior-redesign',
      title: 'Apartment Interior Redesign',
      category: 'Urban Loft Conversion',
      description:
        'Opening compartmentalized walls into a gallery-like open-plan residence uniting dining, lounge, and sunlit courtyard sightlines.',
      scopeSummary: 'Partition removal · Fluted oak paneling · Travertine dining centerpiece',
      projectId: 'bond-street-loft',
      beforeImage: PHOTOS.beforeRoom,
      afterImage: PHOTOS.loftDining,
    },
    {
      id: 'office-interior-makeover',
      title: 'Office Interior Makeover',
      category: 'Executive Workplace',
      description:
        'Elevating a bare shell suite into a tactile executive atelier with smoked oak libraries, travertine worktable, and collector seating.',
      scopeSummary: 'Acoustic treatment · Custom library millwork · Collector seating',
      projectId: 'veritas-executive-atelier',
      beforeImage: PHOTOS.beforeRoom,
      afterImage: PHOTOS.office,
    },
  ] as TransformationCase[],
  processSteps: [
    {
      step: '01',
      title: 'Discovery',
      description: 'Understanding your needs, vision, budget, and lifestyle.',
    },
    {
      step: '02',
      title: 'Concept Development',
      description: 'Creating mood boards, layouts, and design direction.',
    },
    {
      step: '03',
      title: 'Design & Visualization',
      description: 'Developing detailed designs, materials, and 3D visualizations.',
    },
    {
      step: '04',
      title: 'Execution',
      description: 'Coordinating contractors, materials, furniture, and installation.',
    },
    {
      step: '05',
      title: 'Final Reveal',
      description: 'Delivering a beautifully completed space.',
    },
  ],
  whyChooseUs: [
    {
      title: 'Personalized Design Approach',
      description: 'Every project begins with how you live, move, and gather—never a recycled template.',
    },
    {
      title: 'Experienced Design Professionals',
      description: 'Senior interior architects, lighting designers, and procurement directors on every commission.',
    },
    {
      title: 'Premium Material Selection',
      description: 'Direct sourcing of quarried travertine, European oak, natural linens, and patinated metals.',
    },
    {
      title: 'Attention to Every Detail',
      description: 'Millimeter-accurate joinery drawings, shadow gaps, and bespoke hardware alignment.',
    },
    {
      title: 'Functional & Beautiful Spaces',
      description: 'Concealed storage, acoustic comfort, and ergonomic layouts beneath serene minimalism.',
    },
    {
      title: 'Transparent Communication',
      description: 'Structured milestones, itemized budgets, and weekly studio progress briefings.',
    },
    {
      title: 'End-to-End Project Support',
      description: 'Single-point coordination across architects, general contractors, and white-glove installers.',
    },
    {
      title: 'Commitment to Quality',
      description: 'On-site inspections and artisan craftsmanship vetted to endure for decades.',
    },
  ],
  testimonialsNote:
    'Sample client reviews displayed for demonstration — replace with verified client testimonials.',
  testimonials: [
    {
      id: 't1',
      clientName: 'Sophia & Julian Mercer',
      clientRole: 'Homeowners · SoHo Penthouse',
      projectType: 'Full Residential Design',
      rating: 5,
      quote:
        'Atelier Interiors transformed our raw loft into the calmest space we have ever lived in. Before the renovation, the floorplan felt cavernous and cold; their fluted oak millwork and diffused lighting made every room feel timeless and deeply personal.',
      initials: 'SM',
      isDemo: true,
    },
    {
      id: 't2',
      clientName: 'Henrik Lindholm',
      clientRole: 'Managing Partner · Veritas Capital',
      projectType: 'Executive Office Suite',
      rating: 5,
      quote:
        'Clients remark on the quiet authority of our Mayfair office the moment they step inside. The acoustic paneling and custom stone boardroom completely changed how our team hosts private meetings.',
      initials: 'HL',
      isDemo: true,
    },
    {
      id: 't3',
      clientName: 'Nadia Al-Mansoor',
      clientRole: 'Private Client · Dubai Hills Villa',
      projectType: 'Turnkey Villa & Spa Bath',
      rating: 5,
      quote:
        'Living abroad during a major renovation could have been overwhelming, yet their 3D visualizations and weekly site reports gave us complete confidence. Walking in on reveal day felt extraordinary.',
      initials: 'NA',
      isDemo: true,
    },
    {
      id: 't4',
      clientName: 'Claire & David Sterling',
      clientRole: 'Homeowners · Montclair Residence',
      projectType: 'Living Room & Kitchen Renovation',
      rating: 5,
      quote:
        'Seeing our outdated living room reimagined with arched plaster niches and warm herringbone oak was remarkable. They respected our timeline and budget while elevating every detail beyond what we imagined.',
      initials: 'CS',
      isDemo: true,
    },
    {
      id: 't5',
      clientName: 'Matteo Bellini',
      clientRole: 'Founder · Galería Solis Milan',
      projectType: 'Flagship Showroom',
      rating: 5,
      quote:
        'Their material restraint and lighting precision gave our Milan showroom a museum-caliber presence. Foot traffic dwell time increased noticeably from our opening week.',
      initials: 'MB',
      isDemo: true,
    },
  ] as TestimonialItem[],
  designInspirations: [
    {
      id: 'modern-minimalism',
      title: 'Modern Minimalism',
      subtitle: 'Pure Geometry & Light',
      description:
        'Uncluttered architectural planes, concealed storage, and generous negative space that let natural daylight take center stage.',
      paletteHexes: ['#F7F5F0', '#E9E2D8', '#A99B8A', '#252525'],
      artworkVariant: 'living-arch',
      image: PHOTOS.heroLiving,
    },
    {
      id: 'contemporary-luxury',
      title: 'Contemporary Luxury',
      subtitle: 'Monolithic Stone & Brass',
      description:
        'Sculptural natural stone slabs, bespoke fluted timber, and tailored champagne brass accents exuding understated permanence.',
      paletteHexes: ['#EFECE6', '#D5C7B4', '#9A8468', '#2C2824'],
      artworkVariant: 'kitchen-monolith',
      image: PHOTOS.kitchen,
    },
    {
      id: 'scandinavian-interiors',
      title: 'Scandinavian Interiors',
      subtitle: 'Pale Timber & Soft Daylight',
      description:
        'Soap-washed oak, cozy tactile bouclé chairs, and gentle organic curves crafted for warmth and everyday comfort.',
      paletteHexes: ['#F5F3EE', '#E4DDD0', '#C4B39D', '#47433E'],
      artworkVariant: 'scandinavian-hearth',
      image: PHOTOS.loftDining,
    },
    {
      id: 'japandi-style',
      title: 'Japandi Style',
      subtitle: 'Wabi-Sabi Meets Nordic Calm',
      description:
        'Low-profile silhouettes, hand-troweled clay plaster, smoked walnut joinery, and meditative balance between craftsmanship and serenity.',
      paletteHexes: ['#EDE8DF', '#D2C5B3', '#7A634C', '#2B2723'],
      artworkVariant: 'bedroom-japandi',
      image: PHOTOS.bedroom,
    },
    {
      id: 'classic-elegance',
      title: 'Classic Elegance',
      subtitle: 'Architectural Heritage & Symmetry',
      description:
        'Refined wall paneling, carved limestone hearths, herringbone parquetry, and timeless proportions updated for modern living.',
      paletteHexes: ['#F4F0E8', '#DDD4C5', '#9C8B76', '#2E2B27'],
      artworkVariant: 'classic-molding',
      image: PHOTOS.classicSalon,
    },
    {
      id: 'industrial-design',
      title: 'Industrial Design',
      subtitle: 'Raw Loft Texture & Steel',
      description:
        'Honest structural steel windows, warm smoked oak, saddle leather, and expansive architectural glazing.',
      paletteHexes: ['#E8E4DC', '#B8B0A4', '#705A45', '#222222'],
      artworkVariant: 'industrial-atelier',
      image: PHOTOS.office,
    },
  ] as InspirationCategory[],
  faqs: [
    {
      id: 'faq-1',
      question: 'How does your interior design process work?',
      answer:
        'Our studio guides every project through five structured phases: Discovery (brief, budget, and site audit), Concept Development (spatial layouts and material boards), Design & Visualization (technical drawings and 3D renders), Execution (contractor coordination and bespoke procurement), and Final Reveal (installation and white-glove styling).',
    },
    {
      id: 'faq-2',
      question: 'What is the starting budget for an interior design project?',
      answer:
        'Single-room styling and design engagements typically start at $25,000, while comprehensive multi-room residential renovations and turnkey furnishings generally range from $75,000 to $500,000+ depending on architectural scope, custom millwork, and stone specifications.',
    },
    {
      id: 'faq-3',
      question: 'Do you provide 3D interior visualizations?',
      answer:
        'Yes. Every full-service and architectural renovation commission includes daylight-accurate 3D interior perspectives so you can review proportions, lighting mood, stone veining, and furniture silhouettes with total clarity before fabrication begins.',
    },
    {
      id: 'faq-4',
      question: 'Do you work on residential and commercial projects?',
      answer:
        'We undertake both private residential commissions—including penthouses, townhomes, and luxury villas—as well as select commercial spaces such as executive offices, flagship showrooms, galleries, and boutique hospitality lounges.',
    },
    {
      id: 'faq-5',
      question: 'Can you work within my budget?',
      answer:
        'During our Discovery phase, we establish a realistic, transparent investment framework covering design fees, construction, custom joinery, and furnishings. We tailor material allocations and sourcing strategies to honor your target budget without compromising architectural integrity.',
    },
    {
      id: 'faq-6',
      question: 'How long does an interior design project take?',
      answer:
        'Single-room makeovers or furniture curation engagements typically take 8–14 weeks. Full-home renovations and turnkey new-build residences range from 4 to 12 months depending on structural permitting, custom millwork lead times, and site scope.',
    },
    {
      id: 'faq-7',
      question: 'Do you provide complete renovation services?',
      answer:
        'Yes. We prepare full architectural drawing sets, assist with contractor tendering, oversee demolition and rough-in trades, coordinate lighting and stone fabricators, and perform regular site inspections through handover.',
    },
    {
      id: 'faq-8',
      question: 'Can I book an initial consultation?',
      answer:
        'Absolutely. You can request a complimentary 30-minute discovery consultation using our project inquiry form below or connect directly via WhatsApp to discuss your space, timeline, and goals.',
    },
    {
      id: 'faq-9',
      question: 'Do you provide furniture and material sourcing?',
      answer:
        'Yes. We maintain trade accounts with premier Italian, Nordic, and bespoke artisanal workshops worldwide, handling all ordering, custom upholstery, stone slab selection, warehousing, and white-glove delivery.',
    },
    {
      id: 'faq-10',
      question: 'Which locations do you serve?',
      answer:
        'Our primary studios operate in New York, Milan, and Dubai, and we regularly accept private residential and commercial commissions across North America, Europe, and the Middle East.',
    },
  ] as FAQItem[],
  instagramPosts: [
    {
      id: 'ig-1',
      title: 'Morning sunlight across the SoHo travertine salon',
      location: 'SoHo, New York',
      image: PHOTOS.heroLiving,
      artworkVariant: 'living-arch',
    },
    {
      id: 'ig-2',
      title: 'Sculptural limewash spiral stair detail',
      location: 'Beverly Hills',
      image: PHOTOS.aboutFoyer,
      artworkVariant: 'foyer-stair',
    },
    {
      id: 'ig-3',
      title: 'Honed Taj Mahal quartzite waterfall island',
      location: 'Tribeca, New York',
      image: PHOTOS.kitchen,
      artworkVariant: 'kitchen-monolith',
    },
    {
      id: 'ig-4',
      title: 'Tactile clay plaster & linen suite study',
      location: 'Zurich',
      image: PHOTOS.bedroom,
      artworkVariant: 'bedroom-japandi',
    },
    {
      id: 'ig-5',
      title: 'Arched plaster shelving reveal post-renovation',
      location: 'Montclair, NJ',
      image: PHOTOS.afterRoom,
      artworkVariant: 'living-arch',
    },
    {
      id: 'ig-6',
      title: 'Carved travertine soaking tub & skylight spa',
      location: 'Dubai Hills',
      image: PHOTOS.bathroom,
      artworkVariant: 'bath-spa',
    },
  ] as InstagramPost[],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const num = STUDIO_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
  const msg = encodeURIComponent(
    customMessage || STUDIO_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${num}?text=${msg}`;
}
