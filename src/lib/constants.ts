export interface Club {
  id: string;
  clubtitle: string;
  clubusername: string;
  tagline: string;
  description: string;
  category: "Technical" | "AI & ML" | "Cybersecurity" | "Cultural" | "Social" | "Robotics" | "Leadership" | "Higher Studies";
  logolink: string;
  coverlink: string;
  members_count: number;
  leads: string;
  email?: string;
  instagram?: string;
  linkedin?: string;
  website?: string;
  upcoming_events?: {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    type: string;
    description: string;
  }[];
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar_url: string;
  branch: string;
  year: string;
  division?: string;
  roll_no?: string;
  prn?: string;
  bio: string;
  skills: string[];
  interests?: string[];
  social_links?: {
    github?: string;
    linkedin?: string;
    leetcode?: string;
    portfolio?: string;
    twitter?: string;
  };
  followers: number;
  following: number;
  is_following?: boolean;
}

export interface Post {
  id: string;
  user_id: string;
  author_name: string;
  author_username: string;
  author_avatar: string;
  author_branch: string;
  content: string;
  image_url?: string;
  tags?: string[];
  community?: string;
  likes_count: number;
  replies_count: number;
  created_at: string;
  is_liked?: boolean;
  replies?: PostReply[];
}

export interface PostReply {
  id: string;
  post_id: string;
  author_name: string;
  author_username: string;
  author_avatar: string;
  content: string;
  created_at: string;
}

export interface MarketplaceItem {
  id: string;
  user_id: string;
  username: string;
  seller_name: string;
  itemname: string;
  price: number;
  category: "Books & Notes" | "Drawing & Drafting" | "Calculators & Electronics" | "Hardware & Dev Boards" | "Hostel & Cycles" | "Other";
  condition: "Brand New" | "Like New" | "Good" | "Fair";
  description: string;
  image_url?: string;
  contact_number?: string;
  status: "available" | "sold";
  created_at: string;
}

export interface CalendarEvent {
  id: string;
  event_name: string;
  event_type: "Hackathon" | "Workshop" | "Exam" | "Club Meet" | "Holiday" | "Placement";
  start_date: string;
  end_date?: string;
  time?: string;
  location: string;
  organizer: string;
  description: string;
  link?: string;
}

export interface HeadsUpNotice {
  id: string;
  title: string;
  message: string;
  type: "Urgent" | "Academics" | "Placement" | "Events" | "General";
  department: "All" | "Computer" | "IT" | "ENTC" | "Mechanical" | "Civil" | "AI & DS";
  is_urgent: boolean;
  action_url?: string;
  action_label?: string;
  created_at: string;
}

export interface CampusLocation {
  id: string;
  name: string;
  category: "Academic" | "Labs & Workshops" | "Library & Study" | "Food & Amenities" | "Hostel & Sports" | "Admin";
  floor?: string;
  building: string;
  description: string;
  coordinates: { x: number; y: number };
}

// -------------------------------------------------------------
// ASSETS & AVATARS
// -------------------------------------------------------------
export const AVATARS_BOYS = [
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073164/b1_moeeg9.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073166/b2_bh32na.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073172/b3_z2ueqz.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073168/b4_kbdsrp.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073168/b5_f5yt3v.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073169/b6_snjcyi.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073171/b7_ii8wsp.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073172/b8_cvne6f.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073171/b9_oqyqpu.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073172/b10_ytloej.png",
];

export const AVATARS_GIRLS = [
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073175/g1_cqvbpj.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073176/g2_lkktrp.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073175/g3_gz6su4.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073173/g4_xf0qd1.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073164/g5_q0eqtx.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073164/g6_hsm094.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073173/g7_tbxk0n.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073171/g8_dvxpkp.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073167/g9_mnmed1.png",
  "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1773073170/g10_hnhdmn.png",
];

export const COHORT_LOGO = "/assets/cohort-logo.png";
export const BUDDY_IMAGE = "/assets/buddy.png";
export const LOGIN_HERO_IMAGE = "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1771391868/leftSideImage_eekf5p.png";

// -------------------------------------------------------------
// SEED CLUBS & COMMUNITIES
// -------------------------------------------------------------
export const INITIAL_CLUBS: Club[] = [
  {
    id: "c1",
    clubtitle: "GDGC PCCOE",
    clubusername: "gdgc",
    tagline: "Google Developer Groups on Campus",
    description: "GDGC PCCOE is a university-based community group for students interested in Google developer technologies. Students grow their knowledge in a peer-to-peer learning environment and build impactful solutions for our campus and local businesses.",
    category: "Technical",
    logolink: "/assets/gdgc.png",
    coverlink: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop&q=80",
    members_count: 482,
    leads: "Chirag Ferwani & GDGC Core",
    instagram: "https://instagram.com/gdgcpccoe",
    linkedin: "https://linkedin.com/company/gdgc-pccoe",
    website: "https://gdg.community.dev/pccoe",
    upcoming_events: [
      {
        id: "e1",
        title: "Google Solution Challenge 2026",
        date: "2026-09-12",
        time: "10:00 AM - 4:00 PM",
        location: "Computer Dept Labs (LR-301)",
        type: "Hackathon",
        description: "Annual hackathon solving UN Sustainable Development Goals using Google Cloud, Flutter & Firebase.",
      },
      {
        id: "e2",
        title: "Android & Jetpack Compose Hands-on",
        date: "2026-09-20",
        time: "3:00 PM - 5:30 PM",
        location: "Seminar Hall 1",
        type: "Workshop",
        description: "Build modern Android UI components with Kotlin and Jetpack Compose.",
      },
    ],
  },
  {
    id: "c_upsc",
    clubtitle: "Higher Studies — UPSC / MPSC Cell",
    clubusername: "upscmpsc",
    tagline: "Civil Services & Public Administration Preparation",
    description: "Guidance, mentorship, current affairs discussion circles, and guest lectures for students aspiring for Civil Services (UPSC CSE, MPSC State Services).",
    category: "Higher Studies",
    logolink: "/assets/higherstudies-upscmpsc.png",
    coverlink: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&auto=format&fit=crop&q=80",
    members_count: 210,
    leads: "PCCOE Higher Studies Cell",
  },
  {
    id: "c_cat",
    clubtitle: "Higher Studies — CAT / GMAT Cell",
    clubusername: "catgmat",
    tagline: "MBA & Management Studies Aspirants",
    description: "Comprehensive preparation for CAT, XAT, GMAT, GRE, and study abroad admissions with mock test series and alumni mentoring.",
    category: "Higher Studies",
    logolink: "/assets/higherstudies-catgmat.png",
    coverlink: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&fit=crop&q=80",
    members_count: 185,
    leads: "Management Cell Coordinators",
  },
  {
    id: "c2",
    clubtitle: "ACM PCCOE",
    clubusername: "acm",
    tagline: "Association for Computing Machinery",
    description: "ACM Student Chapter at PCCOE brings together computer science enthusiasts, researchers, and competitive programmers to advance computing as a science and profession.",
    category: "Technical",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470338/acm_dhgbaa.png",
    coverlink: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80",
    members_count: 360,
    leads: "ACM PCCOE Board",
    instagram: "https://instagram.com/acmpccoe",
    linkedin: "https://linkedin.com/company/acm-pccoe",
    upcoming_events: [
      {
        id: "e3",
        title: "Code Relay 2026: Speed Programming",
        date: "2026-09-15",
        time: "5:00 PM - 8:00 PM",
        location: "HackerRank Online",
        type: "Contest",
        description: "A team coding competition where team members pass unfinished code under tight time constraints.",
      },
    ],
  },
  {
    id: "c3",
    clubtitle: "OWASP PCCOE",
    clubusername: "owasp",
    tagline: "Open Web Application Security Project",
    description: "Dedicated to cybersecurity, application security research, bug hunting, ethical hacking, and educating students on building resilient software architectures.",
    category: "Cybersecurity",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470346/owasp_rulccu.png",
    coverlink: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80",
    members_count: 245,
    leads: "OWASP Security Leads",
    upcoming_events: [
      {
        id: "e4",
        title: "Campus CTF v3 (Capture The Flag)",
        date: "2026-10-05",
        time: "9:00 AM - 6:00 PM",
        location: "Cyber Security Lab (IT Dept)",
        type: "CTF Competition",
        description: "Jeopardy style cybersecurity challenges spanning cryptography, web exploitation, reverse engineering, and forensics.",
      },
    ],
  },
  {
    id: "c4",
    clubtitle: "GFG PCCOE",
    clubusername: "gfg",
    tagline: "GeeksforGeeks PCCOE Chapter",
    description: "Fostering competitive programming, Data Structures & Algorithms mastery, mock technical interviews, and systematic placement preparation.",
    category: "Technical",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470338/gfg_kqw753.png",
    coverlink: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&auto=format&fit=crop&q=80",
    members_count: 410,
    leads: "GFG Campus Leads",
  },
  {
    id: "c5",
    clubtitle: "AIMSA",
    clubusername: "aimsa",
    tagline: "AI & Machine Learning Student Association",
    description: "The AI powerhouse of PCCOE organizing hands-on workshops on deep learning, generative AI, LLM agents, computer vision, and research paper reviews.",
    category: "AI & ML",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470338/aimsa_fza2sz.png",
    coverlink: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=1200&auto=format&fit=crop&q=80",
    members_count: 295,
    leads: "AIMSA Executive Team",
  },
  {
    id: "c6",
    clubtitle: "IoT & Robotics Club",
    clubusername: "iotclub",
    tagline: "Hardware, Drones, ROS & Embedded Systems",
    description: "Hardware tinkering with Arduino, ESP32, Raspberry Pi, ROS2, autonomous rovers, swarm drones, and industrial IoT solutions.",
    category: "Robotics",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470343/iotclub_jkzjbs.png",
    coverlink: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&auto=format&fit=crop&q=80",
    members_count: 215,
    leads: "Robotics Leads",
  },
  {
    id: "c7",
    clubtitle: "LFDT",
    clubusername: "lfdt",
    tagline: "Leaders For Development & Transformation",
    description: "Empowering students through leadership development, public speaking, debates, Model United Nations (MUN), and personality transformation.",
    category: "Leadership",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470346/lfdt_rueakn.png",
    coverlink: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80",
    members_count: 190,
    leads: "LFDT Board",
  },
  {
    id: "c8",
    clubtitle: "ISR Unit",
    clubusername: "isr",
    tagline: "Institutional Social Responsibility",
    description: "Community outreach initiatives including blood donation camps, rural school digital literacy, environmental tree plantations, and NGO tie-ups.",
    category: "Social",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470346/isr_ms6a3y.png",
    coverlink: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200&auto=format&fit=crop&q=80",
    members_count: 265,
    leads: "ISR Coordinator Team",
  },
  {
    id: "c9",
    clubtitle: "NSS PCCOE",
    clubusername: "nss",
    tagline: "National Service Scheme Unit",
    description: "'Not Me But You' - Government recognized youth community service, annual special rural camp, disaster relief readiness, and national integrity.",
    category: "Social",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470347/nss_zl4tv7.png",
    coverlink: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1200&auto=format&fit=crop&q=80",
    members_count: 391,
    leads: "NSS Programme Officers & Volunteers",
  },
  {
    id: "c10",
    clubtitle: "Art Circle PCCOE",
    clubusername: "artcircle",
    tagline: "Cultural, Theatre, Music & Fine Arts",
    description: "PCCOE's premier cultural sanctuary: Firodiya Karandak, Purushottam Karandak, collegiate street play, rock band, western & classical dance, and exhibitions.",
    category: "Cultural",
    logolink: "https://res.cloudinary.com/dgd5sfnrq/image/upload/v1770470340/artcircle_ubeulk.png",
    coverlink: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=1200&auto=format&fit=crop&q=80",
    members_count: 450,
    leads: "Art Circle Cultural Heads",
  },
];

// -------------------------------------------------------------
// SEED USERS & PEERS
// -------------------------------------------------------------
export const CURRENT_USER: UserProfile = {
  id: "u_dnyaneshwari",
  name: "Dnyaneshwari Ghorpade",
  username: "dnyaneshwari.ghorpade24",
  email: "dnyaneshwari.ghorpade24@pccoepune.org",
  avatar_url: "/assets/user2.jpg",
  branch: "Computer Engineering",
  year: "Third Year (TE)",
  division: "B",
  roll_no: "TC-24",
  prn: "122B1B049",
  bio: "Computer Engineering student @ PCCOE | Passionate about Full Stack Development, Cloud Computing, and open-source tech. GDGC active member.",
  skills: ["React.js", "Next.js", "TypeScript", "Python", "TailwindCSS", "Node.js", "Supabase"],
  interests: ["Web Development", "AI/ML", "Competitive Programming", "UI/UX Design"],
  social_links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    leetcode: "https://leetcode.com",
    portfolio: "https://portfolio.dev",
  },
  followers: 124,
  following: 88,
};

export const INITIAL_PEERS: UserProfile[] = [
  {
    id: "u1",
    name: "Chirag Ferwani",
    username: "chiragferwani",
    email: "chirag.ferwani@pccoepune.org",
    avatar_url: "/assets/user1.jpg",
    branch: "Computer Engineering",
    year: "Final Year (BE)",
    bio: "Building Cohort PCCOE. GDGC Lead. Full stack & mobile architecture engineer.",
    skills: ["React", "React Native", "TypeScript", "Node.js", "System Design"],
    followers: 432,
    following: 110,
    is_following: true,
  },
  {
    id: "u2",
    name: "Shravan Kolhe",
    username: "shravankolhe",
    email: "shravan.kolhe@pccoepune.org",
    avatar_url: "/assets/user4.jpg",
    branch: "Information Technology",
    year: "Third Year (TE)",
    bio: "Cybersecurity enthusiast | Bug hunter | CTF player @ OWASP PCCOE.",
    skills: ["Cybersecurity", "Network Security", "Python", "Linux", "BurpSuite"],
    followers: 184,
    following: 95,
    is_following: true,
  },
  {
    id: "u3",
    name: "Felina Mathew",
    username: "felinamathew",
    email: "felina.mathew@pccoepune.org",
    avatar_url: "/assets/google-user1.jpg",
    branch: "AI & Data Science",
    year: "Third Year (TE)",
    bio: "Exploring Deep Learning & LLMs. AIMSA technical team member.",
    skills: ["PyTorch", "TensorFlow", "Computer Vision", "FastAPI", "Data Analysis"],
    followers: 215,
    following: 140,
    is_following: false,
  },
  {
    id: "u4",
    name: "Shuja Mirza",
    username: "shujamirza",
    email: "shuja.mirza@pccoepune.org",
    avatar_url: "/assets/google-user2.jpg",
    branch: "Computer Engineering",
    year: "Second Year (SE)",
    bio: "DSA enthusiast | Competitive Coder on LeetCode & Codeforces. ACM member.",
    skills: ["C++", "Java", "DSA", "Algorithms", "Graph Theory"],
    followers: 142,
    following: 76,
    is_following: true,
  },
  {
    id: "u5",
    name: "Ananya Deshmukh",
    username: "ananyad",
    email: "ananya.deshmukh@pccoepune.org",
    avatar_url: "/assets/google-user3.jpg",
    branch: "Electronics & Telecommunication",
    year: "Third Year (TE)",
    bio: "IoT & Embedded hardware hacker. Working on autonomous drone flight controllers.",
    skills: ["Embedded C", "Arduino", "ESP32", "PCB Design", "ROS2"],
    followers: 167,
    following: 82,
    is_following: false,
  },
  {
    id: "u6",
    name: "Aditya Patil",
    username: "adityapatil",
    email: "aditya.patil@pccoepune.org",
    avatar_url: "/assets/google-user4.jpg",
    branch: "Mechanical Engineering",
    year: "Final Year (BE)",
    bio: "CAD / FEA modeling expert. Team Redline PCCOE Baja Racing chassis lead.",
    skills: ["SolidWorks", "ANSYS", "MATLAB", "Automotive Design", "3D Printing"],
    followers: 290,
    following: 118,
    is_following: false,
  },
];

// -------------------------------------------------------------
// SEED FEED POSTS
// -------------------------------------------------------------
export const INITIAL_POSTS: Post[] = [
  {
    id: "p1",
    user_id: "u1",
    author_name: "Chirag Ferwani",
    author_username: "chiragferwani",
    author_avatar: "/assets/user1.jpg",
    author_branch: "Computer Dept",
    content: "🚀 Excited to announce that **Cohort PCCOE v2.0** is officially live for all students! Check out the newly upgraded ephemeral chat on Connect, real-time campus marketplace, and interactive campus map.",
    image_url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80",
    tags: ["CohortUpdate", "CampusLife", "Engineering"],
    community: "GDGC PCCOE",
    likes_count: 48,
    replies_count: 7,
    created_at: "10 minutes ago",
    is_liked: true,
    replies: [
      {
        id: "r1",
        post_id: "p1",
        author_name: "Dnyaneshwari Ghorpade",
        author_username: "dnyaneshwari.ghorpade24",
        author_avatar: "/assets/user2.jpg",
        content: "Awesome work! The new UI and disappearing messages are super slick!",
        created_at: "5 minutes ago",
      },
      {
        id: "r2",
        post_id: "p1",
        author_name: "Shravan Kolhe",
        author_username: "shravankolhe",
        author_avatar: "/assets/user4.jpg",
        content: "Finally a single unified hub for all 30+ PCCOE student clubs. Great stuff 🔥",
        created_at: "2 minutes ago",
      },
    ],
  },
  {
    id: "p2",
    user_id: "u3",
    author_name: "Felina Mathew",
    author_username: "felinamathew",
    author_avatar: "/assets/google-user1.jpg",
    author_branch: "AI & DS Dept",
    content: "Looking for 2 teammates for the upcoming **Smart India Hackathon (SIH 2026)** internal college rounds. Specifically looking for someone with React Native or Backend experience. Drop a message on Connect!",
    tags: ["SIH2026", "Hackathon", "TeamBuilding"],
    community: "AIMSA",
    likes_count: 23,
    replies_count: 4,
    created_at: "1 hour ago",
    is_liked: false,
    replies: [],
  },
  {
    id: "p3",
    user_id: "u4",
    author_name: "Shuja Mirza",
    author_username: "shujamirza",
    author_avatar: "/assets/google-user2.jpg",
    author_branch: "Computer Dept",
    content: "ACM PCCOE Code Relay round 1 problem set has been released! Top 5 teams move directly to the campus finals. All the best to everyone participating tonight!",
    tags: ["CodeRelay", "ACM", "CompetitiveProgramming"],
    community: "ACM PCCOE",
    likes_count: 35,
    replies_count: 2,
    created_at: "3 hours ago",
    is_liked: false,
    replies: [],
  },
];

// -------------------------------------------------------------
// SEED MARKETPLACE ITEMS
// -------------------------------------------------------------
export const INITIAL_MARKETPLACE: MarketplaceItem[] = [
  {
    id: "m1",
    user_id: "u2",
    username: "shravankolhe",
    seller_name: "Shravan Kolhe",
    itemname: "Casio fx-991EX Scientific Calculator (Original)",
    price: 650,
    category: "Calculators & Electronics",
    condition: "Like New",
    description: "Genuine Casio classwiz fx-991EX with solar dual power. Used for 2 semesters, flawless condition with original slipcase.",
    image_url: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600&auto=format&fit=crop&q=80",
    status: "available",
    created_at: "Today, 11:30 AM",
  },
  {
    id: "m2",
    user_id: "u6",
    username: "adityapatil",
    seller_name: "Aditya Patil",
    itemname: "Omega Mini Drafter & Engineering Drawing Sheet Holder",
    price: 350,
    category: "Drawing & Drafting",
    condition: "Good",
    description: "Complete mini drafter kit required for FE Engineering Graphics / EG course. Includes stainless steel clamps and scale.",
    image_url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&auto=format&fit=crop&q=80",
    status: "available",
    created_at: "Yesterday",
  },
  {
    id: "m3",
    user_id: "u5",
    username: "ananyad",
    seller_name: "Ananya Deshmukh",
    itemname: "Arduino Uno R3 + Sensor Starter Kit (37 sensors)",
    price: 850,
    category: "Hardware & Dev Boards",
    condition: "Brand New",
    description: "Unopened Arduino Starter Kit with breadboard, jumper wires, ultrasonic, relay, motor shield, and LCD 16x2.",
    image_url: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80",
    status: "available",
    created_at: "2 days ago",
  },
  {
    id: "m4",
    user_id: "u1",
    username: "chiragferwani",
    seller_name: "Chirag Ferwani",
    itemname: "SPPU Computer Engineering Semester 5 & 6 Reference Books Set",
    price: 450,
    category: "Books & Notes",
    condition: "Good",
    description: "Includes Operating Systems by Galvin, Database Management Systems by Korth, and TOC by Peter Linz.",
    image_url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80",
    status: "available",
    created_at: "3 days ago",
  },
];

// -------------------------------------------------------------
// SEED CALENDAR EVENTS
// -------------------------------------------------------------
export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: "ev1",
    event_name: "Google Solution Challenge Hackathon",
    event_type: "Hackathon",
    start_date: "2026-09-12",
    end_date: "2026-09-13",
    time: "10:00 AM onwards",
    location: "Computer Labs (LR-301 to 304)",
    organizer: "GDGC PCCOE",
    description: "36-hour hackathon to build tech solutions for local and global sustainability goals.",
    link: "https://gdg.community.dev/pccoe",
  },
  {
    id: "ev2",
    event_name: "Unit Test 1 (All Branches)",
    event_type: "Exam",
    start_date: "2026-09-18",
    end_date: "2026-09-22",
    time: "9:30 AM - 11:00 AM",
    location: "Respective Classrooms",
    organizer: "Examination Cell",
    description: "First internal assessment unit test for FE, SE, TE and BE students.",
  },
  {
    id: "ev3",
    event_name: "Campus Capture The Flag (CTF) v3",
    event_type: "Workshop",
    start_date: "2026-10-05",
    time: "9:00 AM - 6:00 PM",
    location: "IT Cyber Security Lab",
    organizer: "OWASP Student Chapter",
    description: "Ethical hacking and cryptography challenges with prize pool worth INR 20,000.",
  },
  {
    id: "ev4",
    event_name: "Mid-Term Academic Break / Gandhi Jayanti",
    event_type: "Holiday",
    start_date: "2026-10-02",
    location: "Campus Closed",
    organizer: "PCCOE Administration",
    description: "Public Holiday as per SPPU academic calendar.",
  },
];

// -------------------------------------------------------------
// SEED HEADSUP NOTICES
// -------------------------------------------------------------
export const INITIAL_NOTICES: HeadsUpNotice[] = [
  {
    id: "n1",
    title: "SPPU In-Sem Examination Timetable Released for Term-I",
    message: "The Savitribai Phule Pune University (SPPU) In-Semester Examination schedule for SE, TE, and BE students has been published. Exams commence from September 24th, 2026.",
    type: "Academics",
    department: "All",
    is_urgent: true,
    action_url: "/calendar",
    action_label: "View Schedule",
    created_at: "2 hours ago",
  },
  {
    id: "n2",
    title: "T&P Cell: Barclays & Siemens Campus Hiring Drive Registrations Open",
    message: "Eligible TE & BE Computer, IT, and ENTC students with CGPA > 7.5 must submit their updated resumes on the Superset placement portal before Friday 5:00 PM.",
    type: "Placement",
    department: "Computer",
    is_urgent: true,
    action_url: "https://app.joinsuperset.com",
    action_label: "Superset Portal",
    created_at: "5 hours ago",
  },
  {
    id: "n3",
    title: "Central Library Extended Hours During Exam Preparations",
    message: "The Central Reading Hall and Digital Library will remain open 24x7 from September 10th through October 15th for students preparing for upcoming exams.",
    type: "General",
    department: "All",
    is_urgent: false,
    created_at: "1 day ago",
  },
  {
    id: "n4",
    title: "Smart India Hackathon (SIH 2026) Internal College Hackathon",
    message: "Teams must register their problem statements on the IIC portal. The internal evaluation will take place in the Architecture Seminar Hall.",
    type: "Events",
    department: "All",
    is_urgent: false,
    action_url: "/communities/gdgc",
    action_label: "View Guidelines",
    created_at: "2 days ago",
  },
];

// -------------------------------------------------------------
// CAMPUS MAP LOCATIONS
// -------------------------------------------------------------
export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: "loc1",
    name: "Main Administrative Building (Admin Block)",
    category: "Admin",
    building: "Building A",
    floor: "Ground & 1st Floor",
    description: "Principal's Office, Student Section, Accounts, Registrar, Examination Cell, Board Room.",
    coordinates: { x: 45, y: 35 },
  },
  {
    id: "loc2",
    name: "Computer & IT Engineering Complex",
    category: "Academic",
    building: "Building B",
    floor: "2nd to 5th Floor",
    description: "HOD Computer/IT, Programming Labs (LR 301-306), AI/ML Lab, Cyber Security Center, Seminar Hall 1.",
    coordinates: { x: 30, y: 55 },
  },
  {
    id: "loc3",
    name: "ENTC & Mechanical Department Block",
    category: "Academic",
    building: "Building C",
    floor: "Ground to 4th Floor",
    description: "Robotics Labs, VLSI Lab, CAD/CAM Center, Fluid Mechanics & IC Engine Testing setups.",
    coordinates: { x: 65, y: 60 },
  },
  {
    id: "loc4",
    name: "Central Library & Digital Reading Hall",
    category: "Library & Study",
    building: "Central Block",
    floor: "3rd & 4th Floor",
    description: "Over 50,000 titles, IEEE / ACM Digital Library access, 24x7 Air-Conditioned Quiet Study Hall.",
    coordinates: { x: 50, y: 45 },
  },
  {
    id: "loc5",
    name: "Student Cafeteria & Nescafe Kiosk",
    category: "Food & Amenities",
    building: "Campus Green Courtyard",
    floor: "Ground Floor",
    description: "Multi-cuisine student canteen, hygienic snacks, fresh juices, and seating pavilion.",
    coordinates: { x: 40, y: 75 },
  },
  {
    id: "loc6",
    name: "Central Workshop & Fabrication Center",
    category: "Labs & Workshops",
    building: "Workshop Shed",
    floor: "Ground Floor",
    description: "CNC Machining, Welding, Lathe stations, Foundry, Carpentry, and Baja Redline racing garage.",
    coordinates: { x: 80, y: 70 },
  },
  {
    id: "loc7",
    name: "Sports Complex & Cricket / Football Ground",
    category: "Hostel & Sports",
    building: "Campus Ground",
    floor: "Outdoor",
    description: "Full size cricket pitch, football turf, basketball court, badminton hall, and gymnasium.",
    coordinates: { x: 15, y: 30 },
  },
];
