import { StudioData } from "@/types";

export const studioData: StudioData = {
  name: "Studio Atmorph",
  tagline: "Shaping Spaces, Transforming Lives",
  type: "Architecture and Design Firm",
  description: "Studio Atmorph is a progressive architecture and design firm dedicated to transforming living and working spaces while reimagining how people interact with their environment.",
  philosophy: "Crafting experiences, fostering communities, and promoting a more hopeful future through intentional design.",
  contact: {
    phone: "+91 7772949094",
    email: "studioatmorph@gmail.com",
    address: "1st Floor, B-6, Old Minal Residency, JK Road, Bhopal, MP 462023, India"
  },
  social_media: {
    linkedin: "https://www.linkedin.com/company/studio-atmorph/about/",
    instagram: "#",
    facebook: "#"
  },
  services: [
    "Architectural Design",
    "Interior Design",
    "Landscape Design",
    "Urban Design",
    "BIM Designing",
    "Construction",
    "Consultancy & Advisory"
  ],
  projects: [
    { id: 1, name: "Wind Tower", type: "Public", location: "GIFT, Ahmedabad", state: "Gujarat", year: 2022 },
    { id: 2, name: "Gwalior Collectorate", type: "Public", location: "Gwalior", state: "Madhya Pradesh", year: 2021 },
    { id: 3, name: "Cafe", type: "Commercial", location: "Indore", state: "Madhya Pradesh", year: 2021 },
    { id: 4, name: "Room Interiors", type: "Hospitality", location: "Bhopal", state: "Madhya Pradesh", year: 2022 },
    { id: 5, name: "Elevation Designs", type: "Residential", location: "Bhopal", state: "Madhya Pradesh", year: 2023 },
    { id: 6, name: "Building with Spa Facility", type: "Commercial", location: "Mathura", state: "Uttar Pradesh", year: 2021 },
    { id: 7, name: "Hotel Chhatarpur", type: "Hospitality", location: "Chhatarpur", state: "Madhya Pradesh", year: 2023 },
    { id: 8, name: "House II", type: "Residential", location: "Bhopal", state: "Madhya Pradesh", year: 2022 }
  ],
  designProcess: [
    { step: 1, title: "Discovery", description: "Understanding client needs, visions, and project context through collaborative discussions." },
    { step: 2, title: "Goal Setting", description: "Defining goals, exploring possibilities, and uncovering unique challenges." },
    { step: 3, title: "Research & Analysis", description: "Comprehensive research ensuring functionality, sustainability, and creativity." },
    { step: 4, title: "Design Development", description: "Spatial planning and material selection to craft innovative and practical designs." },
    { step: 5, title: "Construction & Delivery", description: "Close communication with clients throughout construction for transparency and adaptability." }
  ]
};
