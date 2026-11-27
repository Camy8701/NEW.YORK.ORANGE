// Change these values when adapting the template to another property.
export const site = {
  name: "Properto",
  city: "New York",
  copyright: "©2023 Properto",
  email: "info@properto.com",
  phone: "(508) 561-9836",
  phoneHref: "+15085619836",
  location: "Greenwich, NY",
  // Set a form endpoint that accepts JSON and supports CORS. No private key belongs here.
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
  nav: [
    ["Home", "/"],
    ["About Property", "/about-the-property"],
    ["Suite Types", "/suite-types"],
    ["Team", "/team"],
    ["Contact", "/contact"],
  ],
};
export const suites = [
  { name: "Classic", bedrooms: 1, bathrooms: 1, area: "1,234", price: "$1.2M" },
  { name: "Ruby", bedrooms: 2, bathrooms: 3, area: "2,230", price: "$4.5M" },
  { name: "Emerald", bedrooms: 3, bathrooms: 4, area: "3,257", price: "$6.7M" },
  { name: "Opus", bedrooms: 4, bathrooms: 5, area: "5,540", price: "$15.4M" },
];
export const amenities = [
  "Swimming Pool",
  "Gorgeous views",
  "Gym",
  "Parking",
  "24/7 Security",
  "Central AC",
  "Park",
  "Wellness Retreat",
  "Central Heating",
];
export const team = [
  ["Sarah Johnson", "CEO"],
  ["David Lee", "CEO"],
  ["Michael Brown", "Sales Manager"],
  ["Emily Chen", "Marketing Director"],
  ["Alex Turner", "Operations Manager"],
  ["Jennifer Smith", "Project Manager"],
];
