import ganeshImg from "./GANIjpg.png";
import rudraxImg from "./RDX.jpg.png";

export const siteConfig = {
  brandName: "OMAINS",
  tagline: "Innovate. Build. Dominate.",
  email: "ganeshbhardwaj198@gmail.com",
  phone: "7340292864",
  whatsappNumber: "917340292864", // Direct WhatsApp chat ke liye
  location: "India • Serving Worldwide",

  // Apna 3-Minute Video yahan lagayein:
  // Option A: Local video -> "/videos/omains-intro.mp4"
  // Option B: YouTube Embed URL -> "https://www.youtube.com/embed/YOUR_VIDEO_ID"
  videoType: "local", // "local" ya "youtube"
  videoUrl: "/videos/omains-intro.mp4",
  videoTitle: "Inside OMAINS: How We Build Websites, Apps & AI Systems (3 Min)",
};

export const founders = [
  {
    id: 1,
    name: "Ganesh Bhardwaj",
    role: "Founder & CEO",
    image:  ganeshImg,
    bio: "Visionary tech strategist leading OMAINS. Specializes in full-stack architectures, AI-driven automation, scalable business apps, and turning raw ideas into high-revenue digital brands.",
    skills: ["Product Vision", "AI Systems", "Web Architecture", "Brand Scaling"],
  },
  {
    id: 2,
    name: "Rudrax Bhatt",
    role: "COO & Co-Founder",
    image: rudraxImg,
    bio: "Operations powerhouse ensuring every website, school portal, and mobile application is delivered with pixel-perfect design, lightning speed, and zero downtime.",
    skills: ["Operations", "UI/UX Strategy", "Client Delivery", "Growth & Marketing"],
  },
];

// ============================================================
// YAHAN APNE KHUD KE BANAYE HUE APPS & WEBSITES KE LINKS DAALEIN
// Naya project add karne ke liye bas ek { ... } block copy-paste karein!
// ============================================================
export const portfolioProjects = [
  {
    id: 1,
    title: "SAAS - Cafe, restaurent software qr ",
    category: "School Website",
    description:
      "complete saas cafe , restaurent to you manage owner pannel customer pannle customer scan the qr and saw suddenly open your hotel,cafe menu and they are order a food
      and owner pannel to you saw and confirm the order and these table number ",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4cPeIlGeiTguCd_xcphqA2XGlqVCNmwhlxkUmHSOAFw&s=10",
    liveLink: "https://king-cafe-app.vercel.app/", // <-- Apna link yahan daalein
    tech: ["React", "Node.js", "Student Portal"],
  },
  {
    id: 2,
    title: "QuickCart Pro — Commerce App",
    category: "Mobile App",
    description:
      "High-speed Android & iOS shopping app featuring live order tracking, UPI/Razorpay checkout, push notifications, and real-time inventory sync.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80",
    liveLink: "https://your-app-link.com", // <-- Apna Play Store / Web link yahan daalein
    tech: ["React Native", "Firebase", "UPI Pay"],
  },
  {
    id: 3,
    title: "NovaAI Support Bot & Web Suite",
    category: "AI & Chatbot",
    description:
      "24/7 custom-trained AI chatbot embedded inside client websites that books appointments, answers customer queries in Hinglish/English, and captures leads.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    liveLink: "https://your-ai-demo-link.com", // <-- Apna link yahan daalein
    tech: ["OpenAI / LLM", "React", "Automation"],
  },
  {
    id: 4,
    title: "Apex Fitness — Brand & Promo Campaign",
    category: "Branding",
    description:
      "Complete visual identity, logo system, social media launch creatives, high-converting landing page, and Instagram/Google ad funnel that 3x'd signups.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    liveLink: "https://your-branding-link.com", // <-- Apna link yahan daalein
    tech: ["Brand Identity", "Ad Creatives", "SEO"],
  },
  {
    id: 5,
    title: "FinPulse — Business Analytics Web",
    category: "Website",
    description:
      "Ultra-smooth dark-mode SaaS dashboard built for startups to monitor daily revenue, team KPIs, client invoices, and automated PDF reports.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    liveLink: "https://your-saas-link.com", // <-- Apna link yahan daalein
    tech: ["Next/React", "REST API", "Charts"],
  },
  {
    id: 6,
    title: "CampusConnect — Coaching & Academy App",
    category: "Mobile App",
    description:
      "Dedicated coaching institute app with recorded video lectures, live doubt solving, MCQ test series with instant rank cards, and PDF notes.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    liveLink: "https://your-academy-app-link.com", // <-- Apna link yahan daalein
    tech: ["Flutter / RN", "Video Stream", "Test Engine"],
  },
];

export const servicesData = [
  {
    icon: "🌐",
    title: "Custom Business Websites",
    short: "Blazing-fast, SEO-ready, mobile-first websites engineered to convert visitors into paying clients.",
    details: [
      "Corporate, Portfolio, E-Commerce & SaaS Web Apps",
      "60fps smooth animations with zero page lag",
      "Custom Admin Panel so you control your own content",
      "SSL Security, Fast Hosting Setup & Google Ranking SEO",
    ],
  },
  {
    icon: "📱",
    title: "Android & iOS App Development",
    short: "Scalable mobile apps built for startups, local businesses, delivery platforms, and creators.",
    details: [
      "Clean, intuitive UI built for daily active users",
      "Real-time database, Push Notifications & GPS Tracking",
      "Secure Payment Gateways (UPI, Cards, Wallets)",
      "Play Store & App Store deployment support",
    ],
  },
  {
    icon: "🤖",
    title: "AI Chatbots & AI Websites",
    short: "Smart conversational AI assistants and AI-powered web tools that work for your business 24/7.",
    details: [
      "Custom-trained AI Chatbots for WhatsApp & Websites",
      "Automated Lead Qualification & Appointment Booking",
      "AI Content, Invoice & Document Generators",
      "Multi-language support (English, Hindi & Hinglish)",
    ],
  },
  {
    icon: "🚀",
    title: "Branding & Digital Promotion",
    short: "We don't just build your product—we make sure the world sees it, trusts it, and buys it.",
    details: [
      "Logo, Typography, Color Systems & Brand Guidelines",
      "Reels, Promo Videos & High-CTR Ad Creatives",
      "Meta (Instagram/Facebook) & Google Ads Management",
      "Social Media Growth Strategy & Launch Campaigns",
    ],
  },
  {
    icon: "🏫",
    title: "School & Institute Websites",
    short: "Modern digital campuses for schools, colleges, and coaching centers with complete parent-student access.",
    details: [
      "Online Admission & Inquiry Forms",
      "Notice Board, Gallery, Syllabus & Results Portal",
      "Student Attendance, Timetable & Fee Management",
      "Principal Message, Faculty Showcase & Alumni Section",
    ],
  },
  {
    icon: "💡",
    title: "New Startup Ideas & MVP Launch",
    short: "Have a raw idea? OMAINS researches, designs, prototypes, and launches your complete MVP in record time.",
    details: [
      "Idea Validation & Competitor Strategy",
      "Interactive Wireframes & Product Roadmap",
      "Rapid MVP Launch to attract investors & early users",
      "Dedicated Tech Partner support from Day 1",
    ],
  },
];

export const startupIdeas = [
  {
    tag: "EdTech Idea",
    title: "Smart School Ecosystem",
    desc: "Digital ID cards, live bus tracking alerts, instant fee receipts on WhatsApp, and automated report cards for modern schools.",
  },
  {
    tag: "AI Commerce",
    title: "WhatsApp AI Shopkeeper",
    desc: "Customers message on WhatsApp, an AI bot shows product catalogs, answers pricing queries, and generates payment links automatically.",
  },
  {
    tag: "Local Growth",
    title: "Hyperlocal Booking App",
    desc: "One-tap booking platforms for salons, clinics, gyms, and coaching centers with automated SMS/WhatsApp reminders.",
  },
  {
    tag: "Creator Tech",
    title: "Personal Brand Hub + AI",
    desc: "All-in-one website for influencers & educators to sell courses, ebooks, and 1-on-1 consultations with zero commission.",
  },
];
