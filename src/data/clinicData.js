export const CLINIC_INFO = {
  name: "Dondapati Dental",
  fullName: "Dondapati's Dental & Implants",
  tagline: "Precision Implantology, Digital Smile Design & Multispecialty Care",
  city: "Vijayawada",
  address: "3rd Floor, Sri Sai Enclave, MG Road, Near Benz Circle, Vijayawada, Andhra Pradesh 520010",
  phone: "+91 866 248 9100",
  mobile: "+91 98480 54321",
  email: "appointments@dondapatidental.in",
  hours: [
    { days: "Monday – Saturday", time: "9:30 AM – 8:30 PM" },
    { days: "Sunday (Priority & Emergency)", time: "10:00 AM – 2:00 PM" }
  ],
  stats: [
    { value: "18+", label: "Years Clinical Excellence" },
    { value: "12,500+", label: "Smiles Restored in Vijayawada" },
    { value: "3D CBCT", label: "Digital Precision Diagnostics" },
    { value: "100%", label: "Class-B Autoclave Sterilization" }
  ]
};

export const SERVICES = [
  {
    id: "dental-implants",
    category: "Implants & Prosthodontics",
    title: "Dental Implants & Full Mouth Rehabilitation",
    shortDesc:
      "Permanent titanium & zirconia tooth replacements with 3D CBCT computer-guided precision, single-tooth implants, and All-on-4 / All-on-6 full-arch restoration.",
    image: "/images/implant-tech.jpg",
    duration: "Single Visit Guided Placement",
    highlights: [
      "3D CBCT Digital Bone Mapping & Keyhole Surgery",
      "Single, Multiple & Full-Mouth Rehabilitation",
      "FDA-Approved Nobel & Straumann Grade Implants",
      "Immediate-Load Fixed Teeth Options"
    ]
  },
  {
    id: "smile-designing",
    category: "Cosmetic & Esthetics",
    title: "Smile Designing & Cosmetic Dentistry",
    shortDesc:
      "Bespoke Digital Smile Design, ultra-thin porcelain veneers, laminates, composite bonding, and laser teeth whitening tailored to your facial harmony.",
    image: "/images/smile-care.jpg",
    duration: "2–3 Visits",
    highlights: [
      "Digital Smile Preview Before Treatment",
      "Stain-Resistant E-Max Porcelain Veneers",
      "In-Clinic Laser Teeth Whitening (Up to 6 Shades)",
      "Gap Closure & Enamel Recontouring"
    ]
  },
  {
    id: "root-canal",
    category: "Endodontics",
    title: "Single-Visit Root Canal Treatment (RCT)",
    shortDesc:
      "Virtually painless, microscopic rotary endodontics designed to eliminate deep infection and preserve your natural tooth comfortably in a single sitting.",
    image: "/images/hero-clinic.jpg",
    duration: "45–60 Mins",
    highlights: [
      "Automated Apex Locator & Rotary Precision",
      "Pain-Free Local Anesthesia Protocols",
      "Microscopic Re-RCT for Complex Cases",
      "Fiber Post & Core Reinforcement"
    ]
  },
  {
    id: "orthodontics",
    category: "Alignment & Braces",
    title: "Orthodontics & Clear Aligners",
    shortDesc:
      "Discreet, comfortable teeth straightening for teens and adults using invisible clear aligners, tooth-colored ceramic braces, and self-ligating systems.",
    image: "/images/consultation.jpg",
    duration: "6–18 Months",
    highlights: [
      "3D Intraoral Scanning (No Messy Putty)",
      "Custom Removable Invisible Aligners",
      "Ceramic & Self-Ligating Aesthetic Braces",
      "Early Interceptive Jaw Guidance for Kids"
    ]
  },
  {
    id: "crowns-bridges",
    category: "Implants & Prosthodontics",
    title: "Crowns, Bridges & Digital CAD/CAM",
    shortDesc:
      "Metal-free monolithic zirconia crowns, E-Max ceramic restorations, and precision CAD/CAM milled bridges engineered for lifelike translucency and strength.",
    image: "/images/implant-tech.jpg",
    duration: "Same-Day / 48 Hrs",
    highlights: [
      "Digital CAD/CAM Precision Fit",
      "100% Metal-Free Zirconia & E-Max Ceramics",
      "Implant-Retained Overdentures",
      "10–15 Year Structural Warranty Options"
    ]
  },
  {
    id: "laser-dentistry",
    category: "Advanced Tech",
    title: "Laser Dentistry",
    shortDesc:
      "Minimally invasive soft-tissue dental laser treatments for bloodless, stitch-free gum contouring, depigmentation, and rapid tissue healing.",
    image: "/images/hero-clinic.jpg",
    duration: "30–45 Mins",
    highlights: [
      "Virtually Bloodless & Stitch-Free Procedures",
      "Gummy Smile Correction & Gum Depigmentation",
      "Laser Bacterial Reduction in Gum Pockets",
      "Accelerated Healing with Minimal Discomfort"
    ]
  },
  {
    id: "periodontics",
    category: "Gum & Preventive",
    title: "Periodontal & Gum Care",
    shortDesc:
      "Comprehensive specialist treatment for bleeding gums, periodontal pockets, gum recession, and bone regeneration to protect tooth foundations.",
    image: "/images/consultation.jpg",
    duration: "1–2 Visits",
    highlights: [
      "Ultrasonic Deep Scaling & Root Planing",
      "Microsurgical Periodontal Flap Therapy",
      "Guided Bone & Tissue Regeneration",
      "Halitosis (Bad Breath) Root Resolution"
    ]
  },
  {
    id: "oral-surgery",
    category: "Surgical Care",
    title: "Oral & Maxillofacial Surgery",
    shortDesc:
      "Safe, atraumatic extraction of impacted wisdom teeth, apicoectomy microsurgery, jaw cyst care, and sinus lift grafting by maxillofacial specialists.",
    image: "/images/doctor-team.jpg",
    duration: "30–60 Mins",
    highlights: [
      "Painless Impacted Wisdom Tooth Removal",
      "Piezo-Surgical Gentle Bone Preservation",
      "Sinus Lifts & Ridge Augmentation",
      "PRF (Platelet-Rich Fibrin) Faster Healing"
    ]
  },
  {
    id: "pediatric-dentistry",
    category: "Kids & Preventive",
    title: "Pediatric Dentistry",
    shortDesc:
      "Warm, anxiety-free children's dental care focused on cavity prevention, fluoride varnish, pit & fissure sealants, and gentle habit counseling.",
    image: "/images/smile-care.jpg",
    duration: "30 Mins",
    highlights: [
      "Gentle Child-Friendly Clinical Approach",
      "Protective Pit & Fissure Sealants",
      "Painless Topical Fluoride Shielding",
      "Pediatric Pulpectomy & Space Maintainers"
    ]
  },
  {
    id: "radiology-preventive",
    category: "Gum & Preventive",
    title: "3D CBCT Radiology & Preventive Care",
    shortDesc:
      "Low-radiation digital OPG & 3D CBCT diagnostics paired with routine ultrasonic polishing and tooth-colored composite restorations.",
    image: "/images/gallery-lounge.jpg",
    duration: "20–30 Mins",
    highlights: [
      "In-House Low-Dose 3D CBCT & Digital OPG",
      "Shade-Matched Nano-Hybrid Fillings",
      "6-Month Preventive Oral Cancer & Decay Screening",
      "Airflow Stain Removal & Enamel Polishing"
    ]
  }
];

export const DOCTORS = [
  {
    name: "Dr. Srinivas Rao Dondapati",
    role: "Chief Implantologist & Prosthodontist (MDS)",
    experience: "18+ Years Experience",
    bio: "Specializing in 3D CBCT guided dental implants, full-mouth rehabilitation, and complex prosthetic reconstruction in Vijayawada."
  },
  {
    name: "Dr. Lakshmi Ananya Dondapati",
    role: "Cosmetic Dentist & Endodontist (MDS)",
    experience: "13+ Years Experience",
    bio: "Renowned for microscopic single-visit root canal therapy, Digital Smile Design, and ultra-thin porcelain veneer artistry."
  },
  {
    name: "Dr. Karthikeya Varma",
    role: "Orthodontist & Clear Aligner Specialist (MDS)",
    experience: "11+ Years Experience",
    bio: "Certified clear aligner provider focused on facial esthetics, non-extraction orthodontics, and adolescent bite harmony."
  }
];

export const BLOG_POSTS = [
  {
    id: "implants-vs-bridges",
    category: "Dental Implants",
    date: "November 28, 2026",
    readTime: "4 min read",
    title: "Dental Implants vs. Bridges: Which Lasts Longer for Missing Teeth?",
    excerpt:
      "Discover how 3D CBCT-guided titanium implants preserve jawbone density without grinding down healthy neighboring teeth.",
    image: "/images/implant-tech.jpg",
    content: [
      "When replacing one or more missing teeth, patients at Dondapati Dental in Vijayawada frequently weigh traditional fixed bridges against modern dental implants. While bridges rely on reshaping adjacent healthy teeth for support, a dental implant functions as an independent titanium root anchored directly into the jawbone.",
      "Because implants stimulate natural bone remodeling, they prevent the gradual jawbone shrinkage that often occurs beneath bridges or removable dentures. With 3D CBCT digital planning, implant placement is remarkably precise, minimally invasive, and comfortably completed under local anesthesia.",
      "With routine oral hygiene and 6-month checkups, quality titanium implants routinely last decades—making them the gold standard in long-term tooth replacement."
    ]
  },
  {
    id: "single-visit-rct",
    category: "Endodontics",
    date: "November 14, 2026",
    readTime: "3 min read",
    title: "Inside Single-Visit Painless Root Canal Treatment",
    excerpt:
      "Modern rotary endodontics and apex locators have transformed root canals into calm, single-sitting appointments.",
    image: "/images/hero-clinic.jpg",
    content: [
      "For years, root canal therapy carried an outdated reputation for lengthy multiple sittings. Today, advanced flexible nickel-titanium rotary instruments, electronic apex locators, and buffered local anesthetics allow most uncomplicated root canals to finish in a single 45-minute visit.",
      "At Dondapati Dental, we follow strict rubber-dam isolation and warm vertical obturation to seal canals three-dimensionally—protecting your natural tooth from re-infection.",
      "Following RCT, a custom CAD/CAM zirconia crown restores full chewing strength and natural appearance."
    ]
  },
  {
    id: "digital-smile-design",
    category: "Cosmetic Care",
    date: "October 29, 2026",
    readTime: "5 min read",
    title: "Digital Smile Design: Previewing Your New Smile Before We Begin",
    excerpt:
      "How porcelain veneers, laser gum sculpting, and digital photography work together to craft timeless, natural smiles.",
    image: "/images/smile-care.jpg",
    content: [
      "A classic, natural smile makeover never looks artificial or overly uniform. Digital Smile Design captures calibrated facial and dental photographs to map tooth proportions against your lip line and facial symmetry.",
      "Before any tooth preparation takes place, you can preview a physical mock-up of your enhanced smile. Ultra-thin E-Max porcelain veneers require minimal enamel adjustment while correcting chips, stubborn discoloration, or small gaps seamlessly."
    ]
  },
  {
    id: "clear-aligners-adults",
    category: "Orthodontics",
    date: "October 12, 2026",
    readTime: "4 min read",
    title: "Clear Aligners for Working Professionals: Comfort Without Brackets",
    excerpt:
      "Straighten crowding and bite spacing discreetly with removable transparent trays engineered via 3D scanning.",
    image: "/images/consultation.jpg",
    content: [
      "More adults across Vijayawada are choosing clear aligners over traditional braces because trays are virtually invisible in meetings, social gatherings, and photographs.",
      "Since aligners are removable during meals and brushing, there are zero food restrictions and maintaining spotless gum health is effortless throughout your orthodontic journey."
    ]
  },
  {
    id: "laser-gum-therapy",
    category: "Laser Dentistry",
    date: "September 25, 2026",
    readTime: "3 min read",
    title: "Why Soft-Tissue Dental Lasers Mean Faster, Stitch-Free Healing",
    excerpt:
      "From correcting gummy smiles to treating bleeding gums, laser precision minimizes swelling and recovery time.",
    image: "/images/gallery-lounge.jpg",
    content: [
      "Soft-tissue dental lasers gently vaporize targeted tissue while simultaneously sealing tiny nerve endings and capillaries. That translates to virtually bloodless procedures, zero sutures in most cases, and rapid comfort.",
      "Whether sculpting an uneven gumline before veneers or disinfecting deep periodontal pockets, laser dentistry raises both comfort and clinical predictability."
    ]
  },
  {
    id: "pediatric-first-visit",
    category: "Pediatric Care",
    date: "September 08, 2026",
    readTime: "4 min read",
    title: "A Parent's Guide to Your Child's First Cavity-Free Dental Checkup",
    excerpt:
      "Early preventive visits build lifelong dental confidence, protect milk teeth, and guide permanent jaw alignment.",
    image: "/images/doctor-team.jpg",
    content: [
      "Pediatric dental associations recommend a child's first gentle checkup around age one or within six months of the first tooth appearing. Early visits are calm, educational, and completely free of scary procedures.",
      "Protective pit-and-fissure sealants on newly erupted permanent molars cut childhood cavity risk dramatically while fluoride varnish strengthens developing enamel."
    ]
  }
];

export const GALLERY_ITEMS = [
  {
    id: "suite-1",
    category: "Clinic Suites",
    title: "Signature Luxury Operatory Suite",
    subtitle: "Ergonomic ivory dental suite with natural daylight and sterile laminar airflow.",
    image: "/images/hero-clinic.jpg"
  },
  {
    id: "lounge-1",
    category: "Clinic Suites",
    title: "Travertine & Velvet Reception Lounge",
    subtitle: "Serene hospitality-inspired waiting sanctuary near Benz Circle, Vijayawada.",
    image: "/images/gallery-lounge.jpg"
  },
  {
    id: "tech-1",
    category: "Technology",
    title: "3D CBCT & Digital Implant Planning",
    subtitle: "High-definition cone-beam CT workstation for pinpoint implant placement.",
    image: "/images/implant-tech.jpg"
  },
  {
    id: "team-1",
    category: "Specialists",
    title: "Multispecialty Clinical Leadership",
    subtitle: "Senior implantologists, endodontists, and cosmetic specialists collaborating under one roof.",
    image: "/images/doctor-team.jpg"
  },
  {
    id: "smile-1",
    category: "Patient Smiles",
    title: "Natural Porcelain Veneer Harmony",
    subtitle: "Conservative Digital Smile Design delivering balanced, luminous results.",
    image: "/images/smile-care.jpg"
  },
  {
    id: "consult-1",
    category: "Consultation",
    title: "Transparent Digital Treatment Walkthrough",
    subtitle: "Every patient reviews high-resolution scans and clear pricing prior to care.",
    image: "/images/consultation.jpg"
  }
];

export const TESTIMONIALS = [
  {
    name: "Raghavendra Prasad M.",
    location: "Patamata, Vijayawada",
    treatment: "3D Guided Dental Implants",
    quote:
      "I was anxious about getting two molar implants, but Dr. Dondapati walked me through my 3D scan step by step. The surgery was completely painless and my new crowns feel just like natural teeth."
  },
  {
    name: "Sowmya K.",
    location: "Gurunanak Colony, Vijayawada",
    treatment: "Digital Smile Design & Veneers",
    quote:
      "The clinic feels more like a calm boutique hotel than a hospital. Seeing the digital preview of my smile beforehand gave me total confidence—and the glossy natural veneers exceeded expectations."
  },
  {
    name: "Venkateswarlu N.",
    location: "Governorpet, Vijayawada",
    treatment: "Single-Visit Root Canal & Crown",
    quote:
      "Came in with severe toothache and walked out relieved in a single afternoon. Spotless hygiene, polite staff, and remarkably gentle hands."
  }
];
