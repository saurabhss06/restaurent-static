// All data mocked locally for frontend-only MVP. Replace later with backend APIs.
export const COMPANY = {
  name: "WatchYou Services",
  phone: "+91-90000-00000",
  email: "contact@watchyou.in",
  address: "Pan India Service",
};

export const CITIES = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
];

export const SERVICES = [
  {
    key: "cctv",
    title: "CCTV Installation",
    desc: "HD/IP cameras, indoor/outdoor, night vision, remote view.",
    features: ["Site survey", "Camera layout plan", "Neat cabling", "Mobile app setup"],
  },
  {
    key: "access",
    title: "Access Control",
    desc: "RFID, biometric attendance, door controllers for offices.",
    features: ["Multi-door", "Attendance reports", "Visitor logs", "Fail-safe options"],
  },
  {
    key: "alarm",
    title: "Alarm Systems",
    desc: "Intrusion, fire, gas leak sensors with loud sirens & alerts.",
    features: ["Motion sensors", "Perimeter beams", "App alerts", "Battery backup"],
  },
  {
    key: "smart",
    title: "Smart Home Integration",
    desc: "Connect cameras, doorbells, and alarms to smart assistants.",
    features: ["Alexa/Google", "Routines", "Remote control", "Energy efficient"],
  },
  {
    key: "monitor",
    title: "24x7 Remote Monitoring",
    desc: "Command center monitoring with escalations.",
    features: ["Live view", "Incident reports", "Health checks", "Evidence export"],
  },
  {
    key: "amc",
    title: "Annual Maintenance",
    desc: "Preventive maintenance and on-call support.",
    features: ["Quarterly visits", "Spares included", "SLA based", "Health reports"],
  },
];

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1549109926-58f039549485",
  "https://images.unsplash.com/photo-1528312635006-8ea0bc49ec63",
  "https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg",
];

export const FAQs = [
  { q: "Do you provide service across India?", a: "Yes, we serve major Indian cities with remote support everywhere else." },
  { q: "Can I view cameras on mobile?", a: "Absolutely. We configure secure remote viewing apps for iOS & Android." },
  { q: "Do you offer AMC?", a: "Yes, annual maintenance with scheduled health checks and priority support." },
];

export const TESTIMONIALS = [
  { name: "Rohit, Mumbai", text: "Clean installation and neat cabling. Got remote view working the same day." },
  { name: "Aisha, Bengaluru", text: "Professional team, transparent pricing, and quick support." },
];

export function saveLead(lead) {
  const key = "wy_leads";
  const all = JSON.parse(localStorage.getItem(key) || "[]");
  all.unshift({ ...lead, id: Date.now() });
  localStorage.setItem(key, JSON.stringify(all));
  return true;
}

export function getLeads() {
  try {
    const key = "wy_leads";
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch (e) {
    return [];
  }
}
