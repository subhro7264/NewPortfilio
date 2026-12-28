// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import Project from './models/Project.js';

// dotenv.config();

// const projects = [
//   {
//     title: 'HealthTracking AI',
//     slug: 'healthtracking-ai',
//     category: 'AI & Tools',
//     tagline: 'Smartwatch metrics & Gemini AI diet planner',
//     description:
//       'Full-stack MERN health tracker integrating Google OAuth, Google Health API fitness syncing, daily resetting agendas, and AI diet plan generation.',
//     techStack: ['React 19', 'Node.js', 'MongoDB', 'Gemini API', 'Tailwind'],
//     accentColor: '#10B981',
//     githubUrl: 'https://github.com/subhro7264',
//     liveUrl: 'https://github.com/subhro7264',
//     order: 1,
//   },
//   {
//     title: 'subcom E-Commerce',
//     slug: 'subcom-ecommerce',
//     category: 'E-Commerce',
//     tagline: 'Monolithic MERN store with Razorpay checkout',
//     description:
//       'Production-ready e-commerce engine with Multer image uploads, JWT + Nodemailer verification, admin analytics dashboard, and Razorpay payment verification.',
//     techStack: ['MongoDB', 'Express', 'React', 'Razorpay', 'Multer'],
//     accentColor: '#6366F1',
//     githubUrl: 'https://github.com/subhro7264',
//     liveUrl: 'https://github.com/subhro7264',
//     order: 2,
//   },
//   {
//     title: 'MERN Resume Builder',
//     slug: 'resume-builder',
//     category: 'AI & Tools',
//     tagline: 'Multi-template live preview with Gemini AI',
//     description:
//       'Component-based resume builder using Redux Toolkit and Tailwind CSS featuring 6 templates, tag-based skills, certifications, and Gemini AI content polish.',
//     techStack: ['React', 'Redux Toolkit', 'Express', 'Gemini 3.5'],
//     accentColor: '#A855F7',
//     githubUrl: 'https://github.com/subhro7264',
//     liveUrl: 'https://github.com/subhro7264',
//     order: 3,
//   },
//   {
//     title: 'Mini Test Exam App',
//     slug: 'mini-test',
//     category: 'EdTech',
//     tagline: 'Timed 10-min MCQ platform & analytics',
//     description:
//       'Online examination system with student auth, auto-submitting countdown timer, answer breakdowns, attempt history, and an admin question manager.',
//     techStack: ['React', 'Node.js', 'MongoDB', 'JWT'],
//     accentColor: '#F59E0B',
//     githubUrl: 'https://github.com/subhro7264',
//     liveUrl: 'https://github.com/subhro7264',
//     order: 4,
//   },
//   {
//     title: 'Furniture Store 3D',
//     slug: 'furniture-shop',
//     category: 'E-Commerce',
//     tagline: 'Category filtering & Redux cart pipeline',
//     description:
//       'Modern furniture catalog with price/category filtering, detailed product specifications, user authentication, and persistent shopping cart state.',
//     techStack: ['React', 'Redux Toolkit', 'Tailwind', 'Express'],
//     accentColor: '#EC4899',
//     githubUrl: 'https://github.com/subhro7264',
//     liveUrl: 'https://github.com/subhro7264',
//     order: 5,
//   },
//   {
//     title: 'MERN Blog Platform',
//     slug: 'mern-blog',
//     category: 'Full-Stack',
//     tagline: 'Search, pagination, likes & live comments',
//     description:
//       'Full-stack publishing platform built on React 19 and Redux Toolkit with category filtering, text search, pagination, and interactive live comments.',
//     techStack: ['React 19', 'Redux Toolkit', 'MongoDB', 'Tailwind'],
//     accentColor: '#38BDF8',
//     githubUrl: 'https://github.com/subhro7264',
//     liveUrl: 'https://github.com/subhro7264',
//     order: 6,
//   },
//   {
//     title: 'Expense Tracker',
//     slug: 'expense-tracker-react',
//     category: 'Frontend',
//     tagline: 'Daily expense logging & downloadable reports',
//     description:
//       'React expense tracker featuring Firebase Authentication, Realtime Database syncing, Redux Toolkit state management, REST API integration, and downloadable expense reports.',
//     techStack: ['React', 'Redux Toolkit', 'Firebase', 'REST APIs', 'Bootstrap'],
//     accentColor: '#14B8A6',
//     githubUrl: 'https://github.com/subhrohazra7',
//     liveUrl: 'https://expense-tracker-new-7d274.web.app/',
//     order: 7,
//   },
//   {
//     title: 'React E-Commerce',
//     slug: 'react-ecommerce-firebase',
//     category: 'E-Commerce',
//     tagline: 'Firebase auth with real-time cart store',
//     description:
//       'React e-commerce web app using Firebase Authentication and Realtime Database for user accounts and data, managed with Context API and REST APIs.',
//     techStack: ['React', 'Context API', 'Firebase', 'REST APIs', 'Bootstrap'],
//     accentColor: '#818CF8',
//     githubUrl: 'https://github.com/subhrohazra7',
//     liveUrl: 'https://react-1ee49.web.app/',
//     order: 8,
//   },
//   {
//     title: 'Table Booking App',
//     slug: 'table-booking-app',
//     category: 'Frontend',
//     tagline: 'Interactive dish ordering & table selection',
//     description:
//       'Simple restaurant table booking app built with React and Bootstrap where users can order dishes and choose a table number using lifted state management.',
//     techStack: ['React', 'Bootstrap', 'JavaScript', 'CSS'],
//     accentColor: '#FB923C',
//     githubUrl: 'https://github.com/subhrohazra7',
//     liveUrl: 'https://ordertable-3d543.web.app/',
//     order: 9,
//   },
//   {
//     title: 'Medicine Shop',
//     slug: 'medicine-shop-react',
//     category: 'E-Commerce',
//     tagline: 'Responsive pharmacy cart & billing view',
//     description:
//       'Responsive medicine shop built with React, Context API, Firebase, and REST APIs where users can add medicines to their cart and check the total bill.',
//     techStack: ['React', 'Context API', 'Firebase', 'REST APIs', 'Bootstrap'],
//     accentColor: '#22C55E',
//     githubUrl: 'https://github.com/subhrohazra7',
//     liveUrl: 'https://medicine-dashbord.web.app/',
//     order: 10,
//   },
// ];

// await mongoose.connect(process.env.MONGO_URI);
// await Project.deleteMany();
// await Project.insertMany(projects);
// console.log(`Seeded ${projects.length} projects successfully.`);
// process.exit(0);






import dns from 'node:dns';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Project from './models/Project.js';

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);

const projects = [
  {
    title: 'HealthTracking AI',
    slug: 'healthtracking-ai',
    category: 'AI & Tools',
    tagline: 'Smartwatch metrics & Gemini AI diet planner',
    description:
      'Full-stack MERN health tracker integrating Google OAuth, Google Health API fitness syncing, daily resetting agendas, and AI diet plan generation.',
    techStack: ['React 19', 'Node.js', 'MongoDB', 'Gemini API', 'Tailwind'],
    accentColor: '#10B981',
    githubUrl: 'https://github.com/subhro7264',
    liveUrl: 'https://github.com/subhro7264',
    order: 1,
  },
  {
    title: 'subcom E-Commerce',
    slug: 'subcom-ecommerce',
    category: 'E-Commerce',
    tagline: 'Monolithic MERN store with Razorpay checkout',
    description:
      'Production-ready e-commerce engine with Multer image uploads, JWT + Nodemailer verification, admin analytics dashboard, and Razorpay payment verification.',
    techStack: ['MongoDB', 'Express', 'React', 'Razorpay', 'Multer'],
    accentColor: '#6366F1',
    githubUrl: 'https://github.com/subhro7264',
    liveUrl: 'https://github.com/subhro7264',
    order: 2,
  },
  {
    title: 'MERN Resume Builder',
    slug: 'resume-builder',
    category: 'AI & Tools',
    tagline: 'Multi-template live preview with Gemini AI',
    description:
      'Component-based resume builder using Redux Toolkit and Tailwind CSS featuring 6 templates, tag-based skills, certifications, and Gemini AI content polish.',
    techStack: ['React', 'Redux Toolkit', 'Express', 'Gemini 3.5'],
    accentColor: '#A855F7',
    githubUrl: 'https://github.com/subhro7264',
    liveUrl: 'https://github.com/subhro7264',
    order: 3,
  },
  {
    title: 'Mini Test Exam App',
    slug: 'mini-test',
    category: 'EdTech',
    tagline: 'Timed 10-min MCQ platform & analytics',
    description:
      'Online examination system with student auth, auto-submitting countdown timer, answer breakdowns, attempt history, and an admin question manager.',
    techStack: ['React', 'Node.js', 'MongoDB', 'JWT'],
    accentColor: '#F59E0B',
    githubUrl: 'https://github.com/subhro7264',
    liveUrl: 'https://github.com/subhro7264',
    order: 4,
  },
  {
    title: 'Furniture Store 3D',
    slug: 'furniture-shop',
    category: 'E-Commerce',
    tagline: 'Category filtering & Redux cart pipeline',
    description:
      'Modern furniture catalog with price/category filtering, detailed product specifications, user authentication, and persistent shopping cart state.',
    techStack: ['React', 'Redux Toolkit', 'Tailwind', 'Express'],
    accentColor: '#EC4899',
    githubUrl: 'https://github.com/subhro7264',
    liveUrl: 'https://github.com/subhro7264',
    order: 5,
  },
  {
    title: 'MERN Blog Platform',
    slug: 'mern-blog',
    category: 'Full-Stack',
    tagline: 'Search, pagination, likes & live comments',
    description:
      'Full-stack publishing platform built on React 19 and Redux Toolkit with category filtering, text search, pagination, and interactive live comments.',
    techStack: ['React 19', 'Redux Toolkit', 'MongoDB', 'Tailwind'],
    accentColor: '#38BDF8',
    githubUrl: 'https://github.com/subhro7264',
    liveUrl: 'https://github.com/subhro7264',
    order: 6,
  },
  {
    title: 'Expense Tracker',
    slug: 'expense-tracker-react',
    category: 'Frontend',
    tagline: 'Daily expense logging & downloadable reports',
    description:
      'React expense tracker featuring Firebase Authentication, Realtime Database syncing, Redux Toolkit state management, REST API integration, and downloadable expense reports.',
    techStack: ['React', 'Redux Toolkit', 'Firebase', 'REST APIs', 'Bootstrap'],
    accentColor: '#14B8A6',
    githubUrl: 'https://github.com/subhrohazra7',
    liveUrl: 'https://expense-tracker-new-7d274.web.app/',
    order: 7,
  },
  {
    title: 'React E-Commerce',
    slug: 'react-ecommerce-firebase',
    category: 'E-Commerce',
    tagline: 'Firebase auth with real-time cart store',
    description:
      'React e-commerce web app using Firebase Authentication and Realtime Database for user accounts and data, managed with Context API and REST APIs.',
    techStack: ['React', 'Context API', 'Firebase', 'REST APIs', 'Bootstrap'],
    accentColor: '#818CF8',
    githubUrl: 'https://github.com/subhrohazra7',
    liveUrl: 'https://react-1ee49.web.app/',
    order: 8,
  },
  {
    title: 'Table Booking App',
    slug: 'table-booking-app',
    category: 'Frontend',
    tagline: 'Interactive dish ordering & table selection',
    description:
      'Simple restaurant table booking app built with React and Bootstrap where users can order dishes and choose a table number using lifted state management.',
    techStack: ['React', 'Bootstrap', 'JavaScript', 'CSS'],
    accentColor: '#FB923C',
    githubUrl: 'https://github.com/subhrohazra7',
    liveUrl: 'https://ordertable-3d543.web.app/',
    order: 9,
  },
  {
    title: 'Medicine Shop',
    slug: 'medicine-shop-react',
    category: 'E-Commerce',
    tagline: 'Responsive pharmacy cart & billing view',
    description:
      'Responsive medicine shop built with React, Context API, Firebase, and REST APIs where users can add medicines to their cart and check the total bill.',
    techStack: ['React', 'Context API', 'Firebase', 'REST APIs', 'Bootstrap'],
    accentColor: '#22C55E',
    githubUrl: 'https://github.com/subhrohazra7',
    liveUrl: 'https://medicine-dashbord.web.app/',
    order: 10,
  },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing in .env');
  }

  await mongoose.connect(process.env.MONGO_URI);
  await Project.deleteMany();
  await Project.insertMany(projects);
  console.log(`Seeded ${projects.length} projects successfully.`);
}

try {
  await seed();
} catch (err) {
  console.error('Seed failed:', err.code || '', err.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
}