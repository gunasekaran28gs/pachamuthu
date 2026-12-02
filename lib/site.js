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
  { title: "Pachamuthu Padasala", href: "/#institutions" },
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
