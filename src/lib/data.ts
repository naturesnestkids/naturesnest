// Nature's Nest Kids Preschool - Data Configuration
// All website content is managed from this single file

export const schoolInfo = {
  name: "Nature's Nest",
  tagline: "Kids Preschool",
  fullName: "Nature's Nest Kids Preschool",
  phone: "+91 7339156864",
  email: "naturesnestkids@gmail.com",
  logo: "/logo.png",
  mapUrl: "https://maps.app.goo.gl/ghmASYXdyATeL26g9",
  address: "Nature's Nest Kids Preschool",
  city: "India",
  heroDescription:
    "Where little minds blossom and curious hearts grow! We provide a nurturing, nature-inspired learning environment that encourages creativity, exploration, and holistic development for your precious little ones.",
  mission:
    "To nurture young minds through nature-inspired learning, fostering curiosity, creativity, and a love for discovery in a safe and caring environment.",
};

export const socialLinks = {
  instagram: "https://www.instagram.com/naturesnestkids?igsh=MWd6MDI5Y3d5ZXFtbQ==",
  facebook: "https://www.facebook.com/share/187MGjtVyw/",
  googleMaps: "https://maps.app.goo.gl/ghmASYXdyATeL26g9",
};

export const ageGroups = [
  {
    name: "Playgroup",
    ageRange: "1.5 - 2.5 years",
    icon: "🐣",
    description: "First steps into learning through sensory play and exploration.",
  },
  {
    name: "Nursery",
    ageRange: "2.5 - 3.5 years",
    icon: "🌱",
    description: "Building foundations with structured play and early learning activities.",
  },
  {
    name: "LKG",
    ageRange: "3.5 - 4.5 years",
    icon: "🌻",
    description: "Developing pre-academic skills through interactive and creative learning.",
  },
  {
    name: "UKG",
    ageRange: "4.5 - 5.5 years",
    icon: "🌳",
    description: "School readiness program with comprehensive early education curriculum.",
  },
];

export const programs = [
  {
    title: "Nature-Based Learning",
    icon: "🌿",
    description:
      "Our unique curriculum integrates nature into everyday learning, helping children connect with the environment while developing cognitive skills.",
    features: [
      "Outdoor classroom sessions",
      "Gardening activities",
      "Nature walks and exploration",
      "Eco-friendly crafts",
    ],
  },
  {
    title: "Creative Arts",
    icon: "🎨",
    description:
      "Express creativity through various art forms, music, dance, and dramatic play that nurture imagination and self-expression.",
    features: [
      "Art and craft workshops",
      "Music and movement",
      "Story dramatization",
      "Creative expression",
    ],
  },
  {
    title: "Early Literacy & Numeracy",
    icon: "📚",
    description:
      "Age-appropriate introduction to letters, numbers, and basic concepts through playful and engaging activities.",
    features: [
      "Phonics foundation",
      "Number recognition",
      "Pattern recognition",
      "Pre-writing skills",
    ],
  },
  {
    title: "Physical Development",
    icon: "🤸",
    description:
      "Active play and structured activities that develop gross and fine motor skills while promoting healthy habits.",
    features: [
      "Outdoor play time",
      "Yoga for kids",
      "Fine motor activities",
      "Balance and coordination",
    ],
  },
];

export const features = [
  {
    icon: "🏡",
    title: "Safe Environment",
    description: "Secure, child-friendly campus with CCTV monitoring and trained staff.",
  },
  {
    icon: "👩‍🏫",
    title: "Qualified Teachers",
    description: "Experienced and caring educators passionate about early childhood development.",
  },
  {
    icon: "🌳",
    title: "Green Campus",
    description: "Nature-rich environment with gardens, play areas, and outdoor learning spaces.",
  },
  {
    icon: "🍱",
    title: "Meal Time Support",
    description: "Our caring staff assists children during meal times. Students bring their own home-prepared food.",
  },
  {
    icon: "📱",
    title: "Parent Connect",
    description: "Regular updates, photos, and communication about your child's progress.",
  },
  {
    icon: "🎯",
    title: "Holistic Development",
    description: "Focus on cognitive, social, emotional, and physical growth.",
  },
];

export const dailySchedule = [
  { time: "9:00 AM", activity: "Welcome Circle & Free Play", icon: "👋" },
  { time: "9:30 AM", activity: "Morning Assembly & Prayer", icon: "🙏" },
  { time: "10:00 AM", activity: "Learning Activities", icon: "📖" },
  { time: "10:45 AM", activity: "Snack Time", icon: "🍎" },
  { time: "11:00 AM", activity: "Outdoor Play & Nature Time", icon: "🌿" },
  { time: "11:45 AM", activity: "Creative Arts & Music", icon: "🎨" },
  { time: "12:30 PM", activity: "Story Time & Wind Down", icon: "📚" },
  { time: "1:00 PM", activity: "Departure", icon: "🏠" },
];

export const testimonials = [
  {
    name: "Priya M.",
    relation: "Parent of 3-year-old",
    text: "Nature's Nest has been a wonderful experience for my daughter. The teachers are so caring and the nature-based curriculum is amazing!",
    rating: 5,
  },
  {
    name: "Rajesh K.",
    relation: "Parent of 4-year-old",
    text: "We love how our son has blossomed here. The balance of play and learning is perfect, and he always comes home excited about what he learned.",
    rating: 5,
  },
  {
    name: "Anitha S.",
    relation: "Parent of twins",
    text: "Best preschool decision we made! The staff is incredible, the facilities are top-notch, and our kids genuinely love going to school.",
    rating: 5,
  },
];

export const gallery = [
  { src: "/gallery/classroom.jpg", alt: "Bright and colorful classroom", category: "facilities" },
  { src: "/gallery/outdoor.jpg", alt: "Outdoor play area", category: "facilities" },
  { src: "/gallery/activity.jpg", alt: "Children doing activities", category: "activities" },
  { src: "/gallery/garden.jpg", alt: "School garden", category: "nature" },
];

export const faqs = [
  {
    question: "What are the school timings?",
    answer: "Our school operates from 9:00 AM to 1:00 PM, Monday to Friday. Extended care options are available upon request.",
  },
  {
    question: "What is the admission process?",
    answer: "Contact us to schedule a school visit. After the tour, you can fill out the admission form and submit required documents. We'll guide you through each step!",
  },
  {
    question: "What is the student-teacher ratio?",
    answer: "We maintain a low student-teacher ratio of 10:1 to ensure personalized attention for every child.",
  },
  {
    question: "Do you provide meals?",
    answer: "No, students need to bring their own meals. However, our caring staff helps and assists children during meal times to ensure they eat properly.",
  },
  {
    question: "How do you communicate with parents?",
    answer: "We provide regular updates through WhatsApp groups, monthly newsletters, parent-teacher meetings, and our parent app.",
  },
];

export const navItems = [
  { name: "Home", href: "#home", icon: "🏠" },
  { name: "Programs", href: "#programs", icon: "📚" },
  { name: "Features", href: "#features", icon: "✨" },
  { name: "Gallery", href: "#gallery", icon: "📷" },
  { name: "Schedule", href: "#schedule", icon: "🕐" },
  { name: "Contact", href: "#contact", icon: "📞" },
];
