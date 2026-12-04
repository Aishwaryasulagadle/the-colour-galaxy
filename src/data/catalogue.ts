export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  brand: string;
  brandLogo: string;
  category: string;
  shortDescription: string;
  applications: string[];
  specs: { [key: string]: string };
  image: string;
  isFeatured?: boolean;
}

export interface HomeProductCategory {
  id: string;
  name: string;
  slug: string;
  href: string;
  image: string;
  tagline: string;
}

export interface IndustryShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "p-01",
    name: "Automotive High-Solid 2K Clearcoat",
    slug: "automotive-high-solid-2k-clearcoat",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Paints",
    shortDescription:
      "Ultra-gloss, high-durability 2-component polyurethane clearcoat designed for automotive refinishing.",
    applications: ["Automotive Refinishing", "Topcoat Protection", "Spot Repairs"],
    specs: {
      Finish: "Deep Gloss Mirror Finish",
      "Mixing Ratio": "2:1 with Hardener",
      "Pot Life": "4-6 Hours at 30°C",
      "Drying Time": "Touch dry: 30 mins, Polishing: 8 hours",
    },
    image: "/assets/redesign/cat-automotive.jpg",
    isFeatured: true,
  },
  {
    id: "p-02",
    name: "3M Perfect-It 1-Step Fast Cut Compound",
    slug: "3m-perfect-it-1-step-fast-cut-compound",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Polishing & Finishing",
    shortDescription:
      "High-performance abrasive liquid compound that eliminates P3000 scratches and delivers exceptional gloss.",
    applications: ["Paint Defect Removal", "Final Finish Polishing", "Automotive Detailing"],
    specs: {
      Colour: "White",
      "Abrasive Grade": "Fast Cut Fine",
      "Application Tool": "Rotary / Dual Action Polisher",
      "Bottle Volume": "1 Litre",
    },
    image: "/assets/redesign/cat-polishing.jpg",
    isFeatured: true,
  },
  {
    id: "p-07",
    name: "3M Cubitron II Clean Sanding Discs 737U (Hookit)",
    slug: "3m-cubitron-ii-clean-sanding-discs-737u",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Abrasives & Sanding",
    shortDescription:
      "Precision-Shaped Grain (PSG) technology that cuts 30% faster and lasts twice as long as conventional abrasives.",
    applications: ["Paint Stripping", "Body Filler Featheredging", "Primer Sanding"],
    specs: {
      "Grain Type": "3M Precision-Shaped Ceramic Grain",
      Attachment: "Hookit (Hook & Loop)",
      "Hole Pattern": "Multi-Hole Clean Sanding Extraction",
      "Available Grits": "P80 to P400",
    },
    image: "/assets/product/p3.png",
    isFeatured: true,
  },
  {
    id: "p-08",
    name: "3M PPS Series 2.0 Spray Cup System Starter Kit",
    slug: "3m-pps-series-2-spray-cup-system",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Spray Guns & Accessories",
    shortDescription:
      "All-in-one closed disposable paint cup system that reduces solvent use up to 70% and enables spraying at 360 degrees.",
    applications: ["Basecoat Spraying", "Clearcoat Application", "High-Volume Bodyshop Finishing"],
    specs: {
      "System Generation": "Series 2.0 with 4-point quarter-turn connection",
      "Built-in Filter": "200 Micron / 125 Micron",
      "Capacity Options": "650ml / 850ml",
      "Solvent Reduction": "Up to 70% Savings",
    },
    image: "/assets/redesign/cat-sprayguns.jpg",
    isFeatured: true,
  },
  {
    id: "p-09",
    name: "3M Automotive Acrylic Plus Foam Tape (VHB Series)",
    slug: "3m-automotive-acrylic-foam-tape-vhb",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Sealants & Adhesives",
    shortDescription:
      "OEM-approved high-strength viscoelastic acrylic foam tape for durable mounting of automotive exterior trim and moldings.",
    applications: ["Body Side Moldings", "Cladding & Spoilers", "Emblem & Badge Attachment"],
    specs: {
      "Core Material": "Viscoelastic Acrylic Foam",
      "Adhesion Level": "Permanent High-Bond (VHB)",
      "Weather Resistance": "UV, Thermal Cycle & Moisture Proof",
      Thickness: "0.8mm / 1.1mm",
    },
    image: "/assets/redesign/cat-sealants.jpg",
    isFeatured: true,
  },
  {
    id: "p-03",
    name: "Norton Dry Sanding Discs 150mm (Hook & Loop)",
    slug: "norton-dry-sanding-discs-150mm",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Abrasives & Sanding",
    shortDescription:
      "Premium ceramic-alumina grain discs with anti-clogging stearate coating for automotive body sanding.",
    applications: ["Panel Preparation", "Filler Sanding", "Primer Leveling"],
    specs: {
      Diameter: "150mm (6 inch)",
      "Grit Range": "P80 to P800",
      Backing: "Heavy Duty Hook & Loop",
      "Hole Pattern": "Multi-air dust extraction",
    },
    image: "/assets/product/p3.png",
    isFeatured: true,
  },
  {
    id: "p-13",
    name: "Norton MeshPower Ceramic Sanding Discs 150mm",
    slug: "norton-meshpower-ceramic-sanding-discs",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Abrasives & Sanding",
    shortDescription:
      "Open-mesh matrix with premium ceramic grains delivering virtually 100% dust extraction without aligning hole patterns.",
    applications: ["Dust-Free Primer Sanding", "Filler Shaping", "Aluminium & Composite Prep"],
    specs: {
      Structure: "Open Mesh Matrix Backing",
      Grain: "Premium Ceramic Grain",
      "Dust Extraction": "Maximum Unrestricted Airflow",
      "Available Grits": "P80 to P400",
    },
    image: "/assets/product/p5.png",
    isFeatured: true,
  },
  {
    id: "p-14",
    name: "Norton Cyclonic Multi-Air Laser Cut Discs",
    slug: "norton-cyclonic-multi-air-discs",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Abrasives & Sanding",
    shortDescription:
      "Laser-cut cyclonic hole pattern with No-Fil anti-clogging stearate coating and color-coded stages for collision repair.",
    applications: ["Paint Stripping", "Body Filler Profiling", "Clearcoat Feathering"],
    specs: {
      Technology: "Laser Cut Multi-Air Cyclonic Pattern",
      "Anti-Clogging": "No-Fil Waterbased Stearate",
      Grain: "A975 Ceramic / Aluminium Oxide Blend",
      "Grit Range": "Stage 1 to Stage 4 (Coarse to Ultra-Fine)",
    },
    image: "/assets/product/p6.png",
    isFeatured: true,
  },
  {
    id: "p-15",
    name: "Norton Black Ice Waterproof Sanding Paper Sheets",
    slug: "norton-black-ice-waterproof-paper",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Abrasives & Sanding",
    shortDescription:
      "Ultra-flexible latex-backed silicon carbide waterproof paper engineered for uniform scratch patterns in wet sanding.",
    applications: ["Wet Sanding Clearcoats", "Orange Peel Elimination", "Paint Nib Rectification"],
    specs: {
      "Grain Type": "Premium Silicon Carbide",
      Backing: "Water-Resistant Flexible Latex Paper",
      Lubrication: "Wet with water or dry",
      "Grits Available": "P600 to P2500",
    },
    image: "/assets/product/p7.png",
    isFeatured: true,
  },
  {
    id: "p-04",
    name: "Industrial Epoxy Anti-Corrosive Primer",
    slug: "industrial-epoxy-anti-corrosive-primer",
    brand: "Jotun",
    brandLogo: "/assets/brands/jotun.png",
    category: "Industrial Paints",
    shortDescription:
      "High-build polyamide-cured epoxy primer providing superior corrosion protection on steel structures.",
    applications: ["Industrial Plants", "Machinery Coatings", "Structural Steel"],
    specs: {
      "Chemical Base": "2K Epoxy Polyamide",
      "Theoretical Coverage": "8 - 10 sq.m / litre",
      "Corrosion Resistance": "High Saline & Chemical Resistance",
      Colour: "Grey / Red Oxide",
    },
    image: "/assets/redesign/ind-facilities.jpg",
    isFeatured: true,
  },
  {
    id: "p-19",
    name: "Jotun Barrier Zinc-Rich Epoxy Primer",
    slug: "jotun-barrier-zinc-rich-epoxy-primer",
    brand: "Jotun",
    brandLogo: "/assets/brands/jotun.png",
    category: "Industrial Paints",
    shortDescription:
      "Two-component polyamide cured zinc-rich epoxy primer complying with SSPC-Paint 20 Level 2 for extreme atmospheric corrosion protection.",
    applications: ["Structural Steel Bridges", "Offshore & Coastal Infrastructure", "Refineries & Heavy Chemical Plants"],
    specs: {
      Chemistry: "2K Polyamide Cured Zinc-Rich Epoxy",
      "Metallic Zinc Content": "> 80% Zinc Dust in Dry Film",
      "Corrosion Class": "C5-M / C5-I Marine Extreme",
      "Solids by Volume": "53% ± 2%",
    },
    image: "/assets/redesign/ind-facilities.jpg",
    isFeatured: true,
  },
  {
    id: "p-20",
    name: "Jotun Penguard FC Fast-Cure Epoxy Coating",
    slug: "jotun-penguard-fc-fast-cure-epoxy",
    brand: "Jotun",
    brandLogo: "/assets/brands/jotun.png",
    category: "Industrial Paints",
    shortDescription:
      "Versatile two-component polyamide cured epoxy coating designed as a primer, intermediate, or finish coat in atmospheric environments.",
    applications: ["Industrial Plant Steelwork", "Heavy Machinery", "Fabrication Shop Quick Turnaround"],
    specs: {
      "Cure Rate": "Rapid dry-to-recoat (2 hours at 23°C)",
      "DFT Range": "80 to 200 Microns per coat",
      "Surface Tolerance": "Excellent adhesion on blast-cleaned steel",
      Thinner: "Jotun Thinner No. 17",
    },
    image: "/assets/redesign/ind-facilities.jpg",
    isFeatured: true,
  },
  {
    id: "p-21",
    name: "Jotun Hardtop XP High-Solids Polyurethane Topcoat",
    slug: "jotun-hardtop-xp-polyurethane-topcoat",
    brand: "Jotun",
    brandLogo: "/assets/brands/jotun.png",
    category: "Greenvoc Products",
    shortDescription:
      "Low-VOC two-pack aliphatic polyurethane topcoat with high volume solids, exceptional gloss retention, and non-chalking UV weather durability.",
    applications: ["Commercial Vehicle Bodies", "Exposed Architectural Steel", "Storage Tank Exteriors"],
    specs: {
      Finish: "High Gloss (Level 85+)",
      "UV Performance": "Aliphatic Isocyanate Curing (Non-Yellowing)",
      "Solids Content": "63% High-Solids Formulation",
      VOC: "Low Environmental VOC Compliance",
    },
    image: "/assets/redesign/cat-greenvoc.jpg",
    isFeatured: true,
  },
  {
    id: "p-05",
    name: "Automotive 2K High-Build Primer Surfacer",
    slug: "automotive-2k-high-build-primer-surfacer",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Refinish",
    shortDescription:
      "Quick-drying acrylic primer with outstanding filling capabilities and easy feather-edge sanding.",
    applications: ["Body Shop Refinish", "Substrate Leveling", "Primer Coat"],
    specs: {
      "Mixing Ratio": "4:1 with Activator",
      Sandability: "Dry sand in 2 hours",
      Finish: "Smooth Matt",
      Colour: "Medium Grey",
    },
    image: "/assets/redesign/cat-automotive.jpg",
    isFeatured: true,
  },
  {
    id: "p-16",
    name: "Esdee Cellocoat Fast-Drying NC Putty",
    slug: "esdee-cellocoat-nc-putty",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Refinish",
    shortDescription:
      "Benchmark nitrocellulose knifing putty designed for rapid filling of minor pinholes, sanding scratches, and panel unevenness.",
    applications: ["Automotive Body Repair", "Feather-Edge Blending", "Quick Spot Touch-Up"],
    specs: {
      "Base Type": "High-Solids Nitrocellulose",
      "Drying Speed": "Sandable in 15-20 minutes",
      "Application Method": "Putty Knife / Applicator",
      Packaging: "500g / 1kg / 2kg Tins",
    },
    image: "/assets/redesign/cat-automotive.jpg",
    isFeatured: true,
  },
  {
    id: "p-17",
    name: "Esdee Autocoat High-Gloss PU 2K Clearcoat System",
    slug: "esdee-autocoat-2k-pu-clearcoat",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Paints",
    shortDescription:
      "Premium two-pack polyurethane clearcoat providing deep optical clarity, petrol resistance, and UV non-yellowing protection.",
    applications: ["Full Car Resprays", "Panel Scratch Clear Resurfacing", "Fleet Commercial Vehicles"],
    specs: {
      "Mixing Ratio": "2:1 with Esdee Autocoat Hardener",
      Finish: "Deep Mirror Wet-Look Gloss",
      "Pot Life": "4 Hours at 30°C",
      "Curing Time": "Touch Dry 30 mins, Polishing Ready 24 hrs",
    },
    image: "/assets/redesign/cat-automotive.jpg",
    isFeatured: true,
  },
  {
    id: "p-18",
    name: "Esdee SuperSet 2K High-Build Primer Surfacer",
    slug: "esdee-superset-2k-primer-surfacer",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Refinish",
    shortDescription:
      "Ultra-high build two-component primer surfacer delivering superior hold-out, easy sanding, and outstanding topcoat gloss retention.",
    applications: ["Repaired Panel Priming", "OE Replacement Panels", "Industrial Equipment Refinish"],
    specs: {
      "Solids Content": "High-Build Film Thickness",
      Sandability: "Easy Dry / Wet Sanding without Clogging",
      Shade: "Grey / White",
      Thinner: "Esdee 2K Polyurethane Thinner",
    },
    image: "/assets/redesign/cat-thinners.jpg",
    isFeatured: true,
  },
  {
    id: "p-22",
    name: "Esdee 2K Polyurethane Thinner & Activator Hardener",
    slug: "esdee-2k-polyurethane-thinner-hardener",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Thinners & Hardeners",
    shortDescription:
      "Precision-balanced slow and medium reactive 2K polyurethane thinners and aliphatic hardeners preventing solvent pop and orange peel.",
    applications: ["2K Clearcoat Mixing", "PU Topcoat Flow Control", "Hot Ambient Booth Spraying"],
    specs: {
      "Evaporation Rate": "Medium / Slow Reactive Grade",
      "Hardener Type": "Aliphatic Isocyanate Non-Yellowing",
      "Moisture Control": "Zero-Moisture Sealed Tin Packaging",
      Volumes: "500ml / 1L / 5L / 20L",
    },
    image: "/assets/redesign/cat-thinners.jpg",
    isFeatured: true,
  },
  {
    id: "p-06",
    name: "Custom Automated Shade Colour Matching Basecoat",
    slug: "custom-automated-shade-colour-matching-basecoat",
    brand: "The Colour Galaxy",
    brandLogo: "/assets/logo/TCG_Logo.png",
    category: "Colour Matching Solutions",
    shortDescription:
      "Precision computerized metallic, pearl, and solid formulations matched to all automotive paint codes.",
    applications: ["Vehicle Respraying", "Custom Shades", "Accident Panel Repair"],
    specs: {
      "Shade Database": "Indian & Global OEM Paint Codes",
      Accuracy: "High-precision spectrophotometer formulation",
      System: "Solventborne Metallic / Pearl Base",
      Volume: "100ml to 20+ Litres Custom Batches",
    },
    image: "/assets/redesign/about-lab.jpg",
    isFeatured: true,
  },
  {
    id: "p-10",
    name: "Asian Paints PPG Apcodur 141 Epoxy Primer",
    slug: "asian-paints-ppg-apcodur-141-epoxy-primer",
    brand: "Asian Paints",
    brandLogo: "/assets/brands/asian-paints.png",
    category: "Industrial Paints",
    shortDescription:
      "High-performance two-component polyamide cured zinc phosphate epoxy primer designed for aggressive industrial environments.",
    applications: ["Structural Steel", "Industrial Machinery", "Chemical Storage Tanks & Pipelines"],
    specs: {
      Chemistry: "2K Polyamide Cured Epoxy",
      "Corrosion Inhibitor": "Zinc Phosphate Pigmentation",
      "Solids by Volume": "50% ± 2%",
      "Recommended Dry Film": "50-75 Microns per coat",
    },
    image: "/assets/redesign/ind-facilities.jpg",
    isFeatured: true,
  },
  {
    id: "p-11",
    name: "Asian Paints Apcolite Premium Gloss Enamel",
    slug: "asian-paints-apcolite-premium-gloss-enamel",
    brand: "Asian Paints",
    brandLogo: "/assets/brands/asian-paints.png",
    category: "Decorative Paints",
    shortDescription:
      "Time-tested mirror-like gloss enamel with high oil resin formulation offering superior non-yellowing and weather resistance.",
    applications: ["Architectural Metal Gates", "Industrial Enclosures", "Interior & Exterior Timber"],
    specs: {
      Finish: "High-Gloss Mirror Sheen",
      Washability: "Excellent scrub and stain resistance",
      "Drying Time": "Surface Dry 3 hrs, Hard Dry 18 hrs",
      Coverage: "100-120 sq.ft / Litre (2 coats)",
    },
    image: "/assets/redesign/cat-decorative.jpg",
    isFeatured: true,
  },
  {
    id: "p-12",
    name: "Asian Paints SmartCare Damp Block 2K Waterproofing",
    slug: "asian-paints-smartcare-damp-block-2k",
    brand: "Asian Paints",
    brandLogo: "/assets/brands/asian-paints.png",
    category: "Decorative Paints",
    shortDescription:
      "Polymer-modified flexible cementitious 2K waterproofing coating for severe interior and exterior positive side hydrostatic pressure.",
    applications: ["Basements & Retaining Walls", "Terraces & Parapets", "Bathroom & Kitchen Sunk Slabs"],
    specs: {
      Type: "2K Polymer-Modified Cementitious",
      Elongation: "High Flexibility & Crack Bridging",
      "Pot Life": "45 Minutes at 30°C",
      Resistance: "Resists up to 4 Bars Hydrostatic Pressure",
    },
    image: "/assets/redesign/cat-decorative.jpg",
    isFeatured: true,
  },
  {
    id: "p-23",
    name: "3M Automotive Body Seam Sealer & Bond Adhesive",
    slug: "3m-automotive-body-seam-sealer",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Sealants & Adhesives",
    shortDescription:
      "Fast-curing flexible polyurethane seam sealer for sealing welded joints, door skins, trunk seams, and structural panel bonding.",
    applications: ["Collision Joint Sealing", "Roof Ditch & Floor Pan", "Anti-Vibration Panel Bonding"],
    specs: {
      Chemistry: "1K Moisture-Cure Polyurethane",
      "Paintable Time": "Wet-on-wet or after 30 mins",
      Shrinkage: "Zero shrinkage & non-sagging",
      Packaging: "310ml Cartridge",
    },
    image: "/assets/redesign/cat-sealants.jpg",
    isFeatured: true,
  },
  {
    id: "p-24",
    name: "Asian Paints Low-VOC Waterborne Protective Emulsion",
    slug: "asian-paints-low-voc-waterborne-emulsion",
    brand: "Asian Paints",
    brandLogo: "/assets/brands/asian-paints.png",
    category: "Greenvoc Products",
    shortDescription:
      "Environmentally responsible low-VOC waterborne architectural and light-industrial finish engineered for clean indoor air quality.",
    applications: ["Green Certified Buildings", "Commercial Interiors", "Cleanroom & Healthcare Walls"],
    specs: {
      "VOC Profile": "Ultra-Low VOC Waterborne",
      Odour: "Low-Odour Fast Occupancy",
      Washability: "High Scrub & Stain Resistance",
      Finish: "Smooth Rich Satin / Matt",
    },
    image: "/assets/redesign/cat-greenvoc.jpg",
    isFeatured: true,
  },
];

export const HOME_PRODUCT_CATEGORIES: HomeProductCategory[] = [
  {
    id: "cat-1",
    name: "Decorative Paints",
    slug: "decorative-paints",
    href: "/products?category=Decorative+Paints",
    image: "/assets/redesign/cat-decorative.jpg",
    tagline: "Enamels, emulsions & waterproofing systems",
  },
  {
    id: "cat-2",
    name: "Automotive Paints",
    slug: "automotive-paints",
    href: "/automotive-paints",
    image: "/assets/redesign/cat-automotive.jpg",
    tagline: "OEM basecoats, 2K clearcoats & surfacers",
  },
  {
    id: "cat-3",
    name: "Industrial Coatings",
    slug: "industrial-coatings",
    href: "/industrial-paints",
    image: "/assets/redesign/ind-facilities.jpg",
    tagline: "Epoxy primers & PU barrier finishes",
  },
  {
    id: "cat-4",
    name: "Thinners & Hardeners",
    slug: "thinners-hardeners",
    href: "/products?category=Thinners+%26+Hardeners",
    image: "/assets/redesign/cat-thinners.jpg",
    tagline: "2K PU thinners, activators & reducers",
  },
  {
    id: "cat-5",
    name: "Polishing Compounds",
    slug: "polishing-compounds",
    href: "/polishing-finishing",
    image: "/assets/redesign/cat-polishing.jpg",
    tagline: "Fast-cut pastes, glazes & buffing pads",
  },
  {
    id: "cat-6",
    name: "Spray Guns & Accessories",
    slug: "spray-guns-accessories",
    href: "/paint-accessories",
    image: "/assets/redesign/cat-sprayguns.jpg",
    tagline: "PPS cups, tapes, strainers & spray tools",
  },
  {
    id: "cat-7",
    name: "Sealants & Adhesives",
    slug: "sealants-adhesives",
    href: "/products?category=Sealants+%26+Adhesives",
    image: "/assets/redesign/cat-sealants.jpg",
    tagline: "VHB structural tapes & seam sealers",
  },
  {
    id: "cat-8",
    name: "Greenvoc Products",
    slug: "greenvoc-products",
    href: "/products?category=Greenvoc+Products",
    image: "/assets/redesign/cat-greenvoc.jpg",
    tagline: "Low-VOC & waterborne eco-compliant lines",
  },
];

export const INDUSTRIES_SHOWCASE: IndustryShowcaseItem[] = [
  {
    id: "ind-1",
    title: "Automotive Industry",
    subtitle: "Bodyshops & OEM Refinishing",
    image: "/assets/redesign/ind-automotive.jpg",
    href: "/industries-we-serve#automotive-refinish",
  },
  {
    id: "ind-2",
    title: "Manufacturing Industry",
    subtitle: "Machinery & Production Lines",
    image: "/assets/redesign/ind-manufacturing.jpg",
    href: "/industries-we-serve#industrial-manufacturing",
  },
  {
    id: "ind-3",
    title: "Industrial Facilities",
    subtitle: "Plant Steel & Chemical Assets",
    image: "/assets/redesign/ind-facilities.jpg",
    href: "/industries-we-serve#industrial-manufacturing",
  },
  {
    id: "ind-4",
    title: "Construction Industry",
    subtitle: "PEB Structures & Waterproofing",
    image: "/assets/product/p4.png",
    href: "/industries-we-serve#contractors-fabricators",
  },
  {
    id: "ind-5",
    title: "Infrastructure",
    subtitle: "Bridges, Pipelines & Heavy Steel",
    image: "/assets/redesign/ind-infrastructure.jpg",
    href: "/industries-we-serve#contractors-fabricators",
  },
  {
    id: "ind-6",
    title: "Commercial Applications",
    subtitle: "Fleets, Showrooms & Studios",
    image: "/assets/product/p8.png",
    href: "/industries-we-serve#garages-workshops",
  },
];

export const CATEGORIES_LIST = [
  {
    name: "Automotive Paints",
    slug: "automotive-paints",
    count: "35+ Products",
    description: "Basecoats, high-solid clearcoats, primers, and OEM automotive shades.",
  },
  {
    name: "Industrial Paints",
    slug: "industrial-paints",
    count: "28+ Products",
    description: "Epoxy primers, polyurethane topcoats, and anti-corrosion barrier coatings.",
  },
  {
    name: "Automotive Refinish",
    slug: "automotive-refinish",
    count: "42+ Products",
    description: "Fillers, putties, primer surfacers, thinners, and degreasing agents.",
  },
  {
    name: "Decorative Paints",
    slug: "decorative-paints",
    count: "20+ Products",
    description: "Premium gloss enamels, interior/exterior emulsions, and 2K waterproofing.",
  },
  {
    name: "Thinners & Hardeners",
    slug: "thinners-hardeners",
    count: "15+ Products",
    description: "2K polyurethane thinners, aliphatic hardeners, and reactive reducers.",
  },
  {
    name: "Abrasives & Sanding",
    slug: "abrasives-sanding",
    count: "50+ Products",
    description: "Velcro discs, water paper, sanding blocks, and dry machine sanding sheets.",
  },
  {
    name: "Polishing & Finishing",
    slug: "polishing-finishing",
    count: "24+ Products",
    description: "Rubbing compounds, foam pads, microfibre cloths, glazes, and sealants.",
  },
  {
    name: "Spray Guns & Accessories",
    slug: "paint-accessories",
    count: "30+ Products",
    description: "PPS disposable cup systems, masking tapes, strainers, and mixing tools.",
  },
  {
    name: "Sealants & Adhesives",
    slug: "sealants-adhesives",
    count: "18+ Products",
    description: "Automotive VHB acrylic foam tapes, polyurethane seam sealers, and adhesives.",
  },
  {
    name: "Greenvoc Products",
    slug: "greenvoc-products",
    count: "12+ Products",
    description: "Low-VOC waterborne formulations and high-solids eco-compliant coatings.",
  },
  {
    name: "Colour Matching",
    slug: "colour-matching-solutions",
    count: "On-Demand",
    description: "Computerized spectrophotometer matching and custom formulation service.",
  },
];

export const BRANDS_LIST = [
  {
    name: "3M",
    slug: "3m",
    tagline: "Science. Applied to Life. Global Leader in Automotive Aftermarket, Abrasives & Detailing",
    logo: "/assets/brands/3m.svg",
  },
  {
    name: "Norton",
    slug: "norton",
    tagline: "Saint-Gobain Abrasives · Precision Ceramic Sanding, Cyclonic Multi-Air & MeshPower Systems",
    logo: "/assets/brands/norton.png",
  },
  {
    name: "Esdee Paints",
    slug: "esdee-paints",
    tagline: "Pioneers in Automotive Refinishing Since 1963 · 2K PU Systems, NC Putties & Industrial Coatings",
    logo: "/assets/brands/esdee.png",
  },
  {
    name: "Jotun",
    slug: "jotun",
    tagline: "Jotun Protects Property · Global Leader in High-Performance Marine, Industrial & Steel Protective Coatings",
    logo: "/assets/brands/jotun.png",
  },
  {
    name: "Asian Paints",
    slug: "asian-paints",
    tagline: "India's #1 Paint Brand · Architectural, Industrial Protective & PPG Automotive Systems",
    logo: "/assets/brands/asian-paints.png",
  },
];
