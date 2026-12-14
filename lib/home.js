// Homepage content. Everything here comes from facts already on the site.
// Lines marked CHECK are reasonable assumptions the college should confirm.

export const recognitions = [
  "University Grants Commission (UGC)",
  "Indian Nursing Council (INC)",
  "Pharmacy Council of India (PCI)",
  "The Tamil Nadu Dr. M.G.R. Medical University",
  "Periyar University, Salem",
];

// `id` is the anchor the header menu links to, e.g. /#pharmacy opens that tab.
export const colleges = [
  {
    id: "arts-science",
    name: "Arts & Science",
    fullName: "Pachamuthu College of Arts & Science for Women",
    href: "/arts-science",
    image: "/college-1.webp",
    alt: "Arts and Science college building with a landscaped garden",
    summary:
      "Undergraduate and postgraduate programmes across arts, science and commerce, on a campus dedicated to women's education.",
    recognisedBy: ["Periyar University, Salem"], // CHECK
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    fullName: "Pachamuthu College of Pharmacy",
    href: "/pharmacy",
    image: "/college-2.webp",
    alt: "Curved white entrance of Pachamuthu College of Pharmacy",
    summary:
      "Pharmacy education built around laboratory practice, from drug formulation to patient care.",
    recognisedBy: ["Pharmacy Council of India (PCI)", "TN Dr. M.G.R. Medical University"], // CHECK
  },
  {
    id: "nursing",
    name: "Nursing",
    fullName: "Pachamuthu College of Nursing",
    href: "/nursing",
    image: "/college-3.webp",
    alt: "Pachamuthu College of Nursing building",
    summary:
      "Nursing programmes that pair classroom teaching with supervised clinical practice.",
    recognisedBy: ["Indian Nursing Council (INC)", "TN Dr. M.G.R. Medical University"], // CHECK
  },
  {
    id: "health-science",
    name: "Allied Health Sciences",
    fullName: "Pachamuthu College of Allied Health Sciences",
    href: "/health-science",
    image: "/college-4.webp",
    alt: "Students working with coloured liquids in a science lab",
    summary:
      "Programmes that prepare students for laboratory, diagnostic and technical roles in healthcare.",
    recognisedBy: ["TN Dr. M.G.R. Medical University"], // CHECK
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    fullName: "Pachamuthu College of Physiotherapy",
    href: "/physiotherapy",
    image: "/college-5.webp",
    alt: "Student studying an anatomical model",
    summary:
      "Bachelor of Physiotherapy (BPT), grounded in anatomy, movement science and hands-on clinical training.",
    recognisedBy: ["TN Dr. M.G.R. Medical University"], // CHECK
  },
  {
    id: "education",
    name: "Education",
    fullName: "Pachamuthu College of Education",
    href: "/education",
    image: "/college-6.webp",
    alt: "College of Education main building at dusk",
    summary: "Teacher education for graduates who want to teach in schools.",
    recognisedBy: [],
  },
];

// Hero slides. `list` is optional.
// Hero slider. Each slide: eyebrow, two-line title (white, then gold), text, two buttons.
export const slides = [
  {
    id: "group",
    eyebrow: "Pachamuthu Group of Institutions · Dharmapuri",
    title: ["One campus,", "many callings"],
    image: "/college-slide-4.webp",
    alt: "Three students in lab coats studying an anatomy model",
    text: "Arts & Science, Pharmacy, Nursing, Physiotherapy and Education colleges, together on one campus in Dharmapuri.",
    cta: { text: "Explore our colleges", href: "/#colleges" },
  },
  {
    id: "arts-science",
    eyebrow: "College of Arts & Science for Women",
    title: ["Where ambitious", "women lead"],
    image: "/college-slide-1.webp",
    alt: "Red-brick campus building and garden pavilion",
    text: "Undergraduate and postgraduate programmes in arts, science and commerce, on a campus dedicated to women's education.",
    cta: { text: "Arts & Science", href: "/#arts-science" },
  },
  {
    id: "pharmacy",
    eyebrow: "College of Pharmacy",
    title: ["From the lab", "to the patient"],
    image: "/college-slide-2.webp",
    alt: "Curved white entrance of Pachamuthu College of Pharmacy",
    text: "Pharmacy education built around laboratory practice, from drug formulation to patient care.",
    cta: { text: "Pharmacy", href: "/#pharmacy" },
  },
  {
    id: "nursing",
    eyebrow: "College of Nursing",
    title: ["Trained", "to care"],
    image: "/college-slide-3.webp",
    alt: "Pachamuthu College of Nursing building",
    text: "Classroom teaching and supervised clinical practice, side by side.",
    cta: { text: "Nursing", href: "/#nursing" },
  },
];

// Figures in the hero's stats box
export const heroStats = [
  { value: "25+", label: "Years" },
  { value: "30+", label: "Programmes" },
  { value: "10,000+", label: "Graduates" },
];

// Figures the site already shows (from the old stats counter)
export const figures = {
  graduates: "10,000+",
  programmes: "30+",
  years: "25+",
  campuses: "5+",
};

export const strengths = [
  {
    title: "Expert faculty",
    text: "Experienced teachers and modern infrastructure designed for hands-on learning.",
  },
  {
    title: "Industry aligned",
    text: "A curriculum that bridges the gap between academics and professional practice.",
  },
  {
    title: "Career support",
    text: "Placement support with a record of graduates working across healthcare and industry.",
  },
  {
    title: "Innovation focus",
    text: "Research and project work that prepares students for tomorrow's challenges.",
  },
];


export const campusLife = [
  {
    image: "/about-image-3.webp",
    alt: "Guests on stage at the Student Nurses' Association zonal competitions",
    caption: "Student Nurses' Association competitions",
  },
  {
    image: "/about-image-4.webp",
    alt: "Nursing students in uniform being welcomed at a campus ceremony",
    caption: "Welcome ceremony",
  },
  {
    image: "/college-slide-4.webp",
    alt: "Three students in lab coats studying an anatomy model",
    caption: "Study groups",
  },
  {
    image: "/college-4.webp",
    alt: "Students working with coloured liquids in a science lab",
    caption: "Lab sessions",
  },
];

// CHECK: assumes these photos are the Chairman and Vice-Chairman.
export const leaders = [
  { role: "Chairman", image: "/about-image-1.webp", alt: "The Chairman at his desk" },
  { role: "Vice-Chairman", image: "/about-image-2.webp", alt: "The Vice-Chairman at his desk" },
];
