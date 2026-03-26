export const client = {
  // Business Details
  name: "Exeter Landscapes",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Exeter.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07553 784046",
  email: "",
  website: "",

  // Location
  address: "Exeter",
  city: "Exeter",
  county: "",
  postcode: "",
  basedIn: "Exeter",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "9",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Jo & David Robinson", rating: 5, text: "We have been really impressed by Exeter Landscapes. The knowledge and design ideas were invaluable to us and the build and planting went very smoothly. We now have a wonderful oasis of a garden. ", date: "7 months ago" },
    { name: "Jack Sperry", rating: 5, text: "I had a very positive experience with Exeter Landscapes. Their services were within budget, and they completed the work quickly. I was impressed with their efficiency and quality. Would recommend them.  ", date: "2 years ago" },
    { name: "Andy Barton", rating: 5, text: "Mark did a great job putting in decking for us. He was competitively priced and worked hard over the time he was with us. We’re very pleased with the result and would recommend.  ", date: "3 years ago" },
    { name: "Nicola Dewis", rating: 5, text: "I would definitely recommend Exeter Landscapes. The work was carried out to a very high standard, on time and within budget. We are so happy with the completed work. 💯 recommend. …   Response from the owner 2 years agoHi Nicola  Thanks for your gr", date: "2 years ago" },
    { name: "Louis Lowe", rating: 5, text: "Mark paved and put some beds in our garden and did a brilliant job. Highly recommended ", date: "2 years ago" },
    { name: "Will Sperry", rating: 5, text: "Very impressed with the service and cost. Would definitely recommend. ", date: "2 years ago" },
    { name: "James Dewis", rating: 5, text: "All round very good. Job done on time and budget.PositiveProfessionali…  ", date: "2 years ago" },
    { name: "William Sperry", rating: 5, text: "PositiveResponsiveness, Punctuality, Quality, Professionalism, Value ", date: "2 years ago" },
    { name: "Mellissa Reid", rating: 5, text: "PositiveResponsiveness, Punctuality, Quality, Professionalism, Value ", date: "2 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Exeter Landscapes | Landscaper in Exeter",
    description: "Professional landscaper in Exeter. 5.0-star rated on Google. Call for a free quote.",
  },
};
