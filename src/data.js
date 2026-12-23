// ===== EDIT EVERYTHING FROM HERE =====
export const CONTACT = { phone: "7340292864", wa: "917340292864" };
export const WA_LINK = (t = "Hello OMAINS, I would like to talk about your services.") =>
  `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(t)}`;

export const SERVICES = [
  { i: "🌐", t: "Website Development", d: "Fast, secure and SEO-friendly websites for businesses, brands and stores, designed to look perfect on every screen." },
  { i: "📱", t: "Mobile App Development", d: "Android and iOS apps with smooth performance, push notifications and secure login, from idea to launch." },
  { i: "☁️", t: "SaaS Product Development", d: "Subscription-based software that scales: multi-user dashboards, billing, roles, analytics and admin panels." },
  { i: "🛵", t: "Food & Local Delivery Platforms", d: "Zomato or Swiggy-style ordering and delivery systems built for your own city, with live orders and payments." },
  { i: "🤖", t: "AI & Automation", d: "AI chatbots, smart assistants and workflow automation that save time and improve customer support." },
  { i: "🎨", t: "UI/UX Design", d: "Clean, modern design that is easy to use, looks premium and keeps customers coming back." },
  { i: "📈", t: "Branding & Digital Promotion", d: "Logo, brand identity, social media and online marketing to reach the right customers." },
  { i: "🛡️", t: "Cloud, API & Security", d: "Cloud hosting, backups, payment and WhatsApp integrations, and security best practices." },
];

export const TECH = [
  { t: "Artificial Intelligence", d: "AI is becoming part of every business: customer support, sales insights, content and smart decisions. Companies that adopt it early move ahead." },
  { t: "SaaS & Cloud", d: "Software no longer needs installing. It runs in the browser, works from anywhere and lets one product serve thousands of customers." },
  { t: "Automation", d: "Billing, reminders, reports, attendance and orders can all run automatically, which means fewer mistakes and more time for your team." },
  { t: "Data & Analytics", d: "Data shows what your customers really want. Good dashboards help you decide with facts instead of guesses." },
  { t: "Cybersecurity", d: "As everything goes digital, protecting data becomes essential. Secure software builds trust with your customers." },
  { t: "Mobile First", d: "Most people now use the internet on their phones, so every product we build is designed for mobile first." },
];

export const FUTURE = [
  "Every business will soon have a digital version: a website, an app, online payments and AI support.",
  "From small shops to large companies, everything is moving to software.",
  "A business that is not online will find it harder to reach new customers.",
  "AI and automation will make work faster and cheaper.",
  "UPI, e-commerce and online services are growing quickly across India, including smaller cities.",
];

export const INDUSTRIES = [
  ["🏋️", "Gyms & Fitness", "Membership management, class booking, trainer apps, payments and attendance."],
  ["👕", "Clothing & Fashion Brands", "Online store, catalogue, orders, inventory and branding that makes your label stand out."],
  ["🧩", "SaaS & Startups", "From MVP to full product: dashboards, subscriptions, billing and scalable cloud setup."],
  ["☕", "Cafés & Restaurants", "Digital menu, QR ordering, table booking, online orders and loyalty programs."],
  ["🏨", "Hotels & Stays", "Room booking, availability calendar, payments and guest communication."],
  ["🛵", "Local Delivery (Your City)", "Your own Zomato or Swiggy-style platform for food and daily needs in your city."],
  ["🏫", "Education", "Online classes, admissions, results and fee management."],
  ["🏥", "Healthcare", "Appointments, patient records and reminders."],
  ["🛒", "Retail & E-commerce", "Online store, stock management and payments."],
  ["🚚", "Logistics", "Delivery tracking and fleet management."],
];

export const DELIVERY = [
  "Customer app and website to browse restaurants and shops, order and pay online",
  "Restaurant and shop panel to manage menu, prices and incoming orders",
  "Delivery partner app with live order assignment and tracking",
  "Admin dashboard to manage commissions, offers, areas and reports",
  "UPI and online payments, order notifications and WhatsApp updates",
];

export const PROCESS = [
  ["Discovery", "We understand your goals, your business and your customers."],
  ["Planning", "A clear plan for features, timeline and technology."],
  ["Design", "We show you the design first and move ahead after your approval."],
  ["Development", "Clean and secure code brings your product to life."],
  ["Testing", "We test on every device and browser and fix bugs."],
  ["Launch & Support", "We go live and stay with you after launch."],
];

export const WHY = [
  ["Fast delivery", "Work on time, no excuses."],
  ["Clean code", "Secure software that is easy to grow."],
  ["Clear communication", "You always know where your project stands."],
  ["Affordable", "Quality work at the right budget."],
  ["After-launch support", "Help is available even after going live."],
  ["Custom solutions", "Built for your business, not copied from a template."],
];

export const FAQ = [
  ["How long does it take to build a website?", "A simple website takes a few days. Larger software or apps take a few weeks, depending on your requirements."],
  ["How much will it cost?", "It depends on the size and features of the project. Send your requirement on WhatsApp and we will share a quote."],
  ["Can you build a food delivery app for my city?", "Yes. We build complete local delivery platforms with customer app, restaurant panel, delivery partner app and admin dashboard."],
  ["Do you provide support after launch?", "Yes. We provide maintenance and updates after launch."],
  ["Do you build AI chatbots?", "Yes. We build custom AI chatbots and automation for businesses."],
];
