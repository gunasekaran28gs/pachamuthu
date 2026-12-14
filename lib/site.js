// Single source for contact details and menu links (header, drawer, search, contact).
export const site = {
  name: "Pachamuthu Group of Institutions",
  phone: "04342 288 882",
  phoneHref: "tel:+914342288882",
  email: "info@pachamuthu.com",
  admissionsEmail: "admissions@pachamuthu.edu.in",
  address: "2/275, Krishnagiri Main Road, Dharmapuri, Tamil Nadu 636702",
};

// Small links on the right of the dark top bar
export const topLinks = [
  { title: "Gallery", href: "/contact" },
  { title: "Career", href: "/contact" },
  { title: "Contact Us", href: "/contact" },
];

// Centered menu row. `items` turns an entry into a dropdown.
export const mainMenu = [
  { title: "Home", href: "/" },
  {
    title: "About Us",
    items: [
      { title: "About the Group", href: "/about" },
      { title: "Chairman's Message", href: "/about" },
      { title: "Vice-Chairman's Message", href: "/about" },
      { title: "Managing Director Message", href: "/about" },
      { title: "Our Mission & Vision", href: "/about" },
      { title: "Core Values", href: "/about" },
      { title: "Why study with us?", href: "/#placements" },
    ],
  },
  { title: "Arts & Science", href: "/#arts-science" },
  { title: "Pharmacy", href: "/#pharmacy" },
  { title: "Nursing", href: "/#nursing" },
  { title: "Physiotherapy", href: "/#physiotherapy" },
  { title: "Education", href: "/#education" },
  { title: "Pachamuthu Padasala", href: "/#colleges" },
  {
    title: "Admissions",
    items: [
      { title: "Arts & Science", href: "/contact" },
      { title: "Pharmacy", href: "/contact" },
      { title: "Nursing", href: "/contact" },
      { title: "Physiotherapy", href: "/contact" },
      { title: "Pachamuthu Padasala", href: "/contact" },
    ],
  },
];

// Shown in the header's top-right corner. Files live in public/accreditations/.
// To add the TN Nurses and Midwives Council logo, drop the file there and add a row.
export const accreditations = [
  { title: "Indian Nursing Council", src: "/accreditations/inc-logo.png", width: 181, height: 180 },
  { title: "Pharmacy Council of India", src: "/accreditations/pci-logo.png", width: 218, height: 218 },
  { title: "Periyar University", src: "/accreditations/pu-logo.png", width: 287, height: 349 },
  {
    title: "The Tamil Nadu Dr. M.G.R. Medical University",
    src: "/accreditations/mgr-logo.png",
    width: 201,
    height: 284,
  },
];
