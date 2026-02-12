-- =============================================================
-- Seed data — mirrors the static constants in the codebase
-- Run AFTER schema.sql in the Supabase SQL Editor
-- =============================================================

-- -----------------------------------------------
-- Project Categories
-- -----------------------------------------------
INSERT INTO project_categories (id, name, icon, description, color, sort_order) VALUES
('software', 'Software Development', 'Code', 'Web applications, mobile apps, and software solutions', 'from-blue-500 to-cyan-500', 1),
('design', 'UI/UX Design', 'Palette', 'User interfaces, branding, and visual design projects', 'from-purple-500 to-pink-500', 2),
('game', 'Game Development', 'Gamepad2', 'Game projects, prototypes, and interactive experiences', 'from-orange-500 to-red-500', 3),
('academic', 'Academic Projects', 'GraduationCap', 'University assignments and research projects', 'from-green-500 to-emerald-500', 4)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------
-- Projects
-- -----------------------------------------------
INSERT INTO projects (id, title, description, short_description, category, images, technologies, live_url, github_url, orientation, year, status, featured) VALUES
(
  'portfolio-v2',
  'Personal Portfolio Website',
  'A modern, responsive portfolio website built with React 19, TypeScript, and Tailwind CSS v4. Features include responsive design, smooth animations, 3D globe visualization, command palette, lazy loading, and optimized performance. The site showcases my work, skills, and experience in an interactive and visually appealing way with structured data for SEO.',
  'Modern portfolio website with React 19 and TypeScript',
  'software',
  ARRAY['https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'],
  ARRAY['React 19','TypeScript','Tailwind CSS v4','Vite','Three.js','Lucide React'],
  'https://quayedna-portfolio.vercel.app',
  'https://github.com/QuayeDNA/myportfolio',
  'landscape', '2024', 'completed', TRUE
),
(
  'elms-examination-system',
  'ELMS - Exams Logistic Management System',
  'A comprehensive platform for managing examination logistics, featuring real-time scheduling, automated notifications, and secure data handling. Built with React, Node.js, and Firebase. Currently in active development with focus on exam scheduling, incident reporting, real-time monitoring, resource allocation, and detailed analytics for educational institutions.',
  'Comprehensive examination logistics management platform',
  'software',
  ARRAY['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop'],
  ARRAY['React','Node.js','Firebase','TypeScript','Material-UI','Express.js'],
  NULL,
  'https://github.com/QuayeDNA/ELMS_WORKSPACE',
  'landscape', '2024', 'in-progress', TRUE
),
(
  'ecommerce-mobile-data',
  'Mobile Data E-commerce Platform',
  'A comprehensive e-commerce platform designed for mobile data trading at affordable costs. Features admin management for agents, user-friendly interface for buying and selling mobile data, real-time pricing, transaction management, and agent performance tracking. Built with intuitive design prioritizing user experience and operational efficiency.',
  'E-commerce platform for mobile data trading with admin management',
  'software',
  ARRAY['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'],
  ARRAY['React','Tailwind CSS','Node.js','MongoDB'],
  'https://brytelinks.com/home',
  'https://github.com/QuayeDNA/saas-ecommerce',
  'landscape', '2025', 'in-progress', TRUE
),
(
  'guidance-counseling-app',
  'Guidance & Counseling Platform',
  'A comprehensive platform connecting users with professional counselors for personalized counseling sessions. Features include counselor matching, appointment scheduling, secure video calls, session notes, progress tracking, and resource library.',
  'Platform for connecting users with professional counselors',
  'software',
  ARRAY['https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop'],
  ARRAY['React','Headless UI','Video SDK','REST API'],
  'https://counseling-platform.example.com',
  'https://github.com/QuayeDNA/CyberGuidance',
  'landscape', '2024', 'completed', FALSE
),
(
  'digital-business-card',
  'Digital Business Card Generator',
  'A modern solution for creating, managing, and sharing digital business cards. Features include customizable templates, QR code generation, contact sharing, analytics tracking, team management, and integration with popular CRM systems.',
  'Platform for creating and sharing digital business cards',
  'software',
  ARRAY['https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop'],
  ARRAY['React','Java','PostgreSQL','QR Code API'],
  'https://digital-cards.example.com',
  'https://github.com/QuayeDNA/e-business-card',
  'landscape', '2024', 'completed', FALSE
),
(
  'financial-literacy-app',
  'Financial Literacy Mobile App',
  'A comprehensive mobile application designed to improve financial literacy through interactive lessons, budget tracking, investment guidance, and financial goal setting.',
  'Mobile app for financial education and budget management',
  'software',
  ARRAY['https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=800&fit=crop','https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=800&fit=crop'],
  ARRAY['Kotlin','Android Studio','Firebase','Material Design'],
  'https://play.google.com/store/apps/details?id=com.example.finlit',
  'https://github.com/QuayeDNA/Financial-Litracy-App',
  'portrait', '2024', 'in-progress', FALSE
),
-- Design projects
(
  'coffee-shop-mobile-ui',
  'Mobile Coffee Shop UI Design',
  'A comprehensive UI/UX design for a mobile coffee shop application built for coffee lovers to discover cozy coffee shops around them.',
  'Mobile app UI for discovering local coffee shops',
  'design',
  ARRAY['/assets/projects/javagem-coffee-shop-design.png','/assets/projects/Mockup.png','/assets/projects/screen-preview.png'],
  ARRAY['Figma','Adobe XD','Principle'],
  NULL, NULL,
  'portrait', '2024', 'completed', TRUE
),
(
  'vector-art-nature',
  'Nature-Inspired Vector Art Collection',
  'A stunning collection of vector art pieces inspired by natural landscapes and wildlife.',
  'Creative vector art collection inspired by nature',
  'design',
  ARRAY['/assets/projects/nature-1.jpg','/assets/projects/nature-2.jpg','/assets/projects/nature-3.jpg','/assets/projects/nature-4.jpg','/assets/projects/nature-5.jpg','/assets/projects/nature-6.jpg'],
  ARRAY['Inkscape','Adobe Illustrator','Vector Graphics'],
  NULL, NULL,
  'landscape', '2024', 'completed', FALSE
),
(
  'food-flyer-branding',
  'Food Restaurant Flyer Design',
  'A vibrant and enticing flyer design for a food restaurant, showcasing the menu items, special offers, and inviting atmosphere.',
  'Vibrant flyer design for food restaurant promotion',
  'design',
  ARRAY['/assets/projects/food-flyer-1.jpg','/assets/projects/food-flyer-2.jpg','/assets/projects/food-flyer-3.jpg'],
  ARRAY['Adobe Photoshop','Adobe Illustrator','Canva'],
  NULL, NULL,
  'portrait', '2024', 'completed', FALSE
),
(
  'event-poster-design',
  'Music Festival Poster Design',
  'Eye-catching poster design for a major music festival featuring bold typography, vibrant color schemes, and dynamic layouts.',
  'Bold and vibrant music festival promotional poster',
  'design',
  ARRAY['/assets/projects/event-poster.jpg'],
  ARRAY['Adobe Photoshop','Adobe Illustrator','Typography'],
  NULL, NULL,
  'portrait', '2024', 'completed', FALSE
),
(
  'photoshop-composition',
  'Digital Art Composition',
  'A complex digital art composition created in Photoshop, combining multiple photographic elements, digital painting techniques, and advanced compositing.',
  'Advanced Photoshop composition blending technology and nature',
  'design',
  ARRAY['/assets/projects/digital-art-1.jpg','/assets/projects/digital-art-2.jpg','/assets/projects/digital-art-3.jpg','/assets/projects/digital-art-4.jpg'],
  ARRAY['Adobe Photoshop','Digital Painting','Photo Manipulation'],
  NULL, NULL,
  'landscape', '2024', 'completed', FALSE
),
(
  'restaurant-branding',
  'Restaurant Brand Identity',
  'Complete brand identity design for a modern restaurant chain. Includes logo design, brand guidelines, menu design, packaging, and marketing materials.',
  'Complete brand identity for restaurant chain',
  'design',
  ARRAY['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop'],
  ARRAY['Adobe Illustrator','Adobe Photoshop','InDesign'],
  NULL, NULL,
  'landscape', '2024', 'completed', FALSE
),
(
  'social-media-designs',
  'Social Media Campaign',
  'Design assets for a comprehensive social media campaign including Instagram posts, Stories, Facebook covers, and promotional materials.',
  'Social media campaign design assets',
  'design',
  ARRAY['https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=600&fit=crop','https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop'],
  ARRAY['Adobe Creative Suite','Canva'],
  NULL, NULL,
  'square', '2024', 'completed', FALSE
),
(
  'web-ui-dashboard',
  'Analytics Dashboard UI Design',
  'Modern dashboard interface design for business analytics platform. Features clean layouts, intuitive data visualization, responsive design principles, and user-friendly navigation.',
  'Clean and modern analytics dashboard interface',
  'design',
  ARRAY['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'],
  ARRAY['Figma','Sketch','Adobe XD'],
  NULL, NULL,
  'landscape', '2024', 'completed', FALSE
),
(
  'mobile-app-icons',
  'Mobile App Icon Design Collection',
  'A comprehensive collection of mobile app icons designed for various categories including productivity, entertainment, lifestyle, and business apps.',
  'Professional mobile app icon design collection',
  'design',
  ARRAY['/assets/projects/icon-collection.jpg','https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=600&fit=crop','https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=600&fit=crop'],
  ARRAY['Adobe Illustrator','Sketch','Icon Design'],
  NULL, NULL,
  'square', '2024', 'completed', FALSE
),
-- Game projects
(
  'unity-prefabs-collection',
  'Unity Prefabs Library',
  'A comprehensive collection of reusable Unity prefabs designed for various game genres.',
  'Reusable Unity prefabs for game development',
  'game',
  ARRAY['https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=600&fit=crop'],
  ARRAY['Unity','C#','Blender','3D Modeling'],
  NULL, NULL,
  'landscape', '2024', 'completed', TRUE
),
(
  'colonial-africa-roguelike',
  'Colonial Africa Roguelike Game',
  'An ambitious roguelike game set in a colonial African setting, currently in the ideation and planning stage.',
  'Roguelike game with colonial African setting and cultural narratives',
  'game',
  ARRAY['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop'],
  ARRAY['Unity','C#','Procedural Generation','Game Design'],
  NULL, NULL,
  'landscape', '2025', 'concept', FALSE
),
-- Academic projects
(
  'campus-guide-mobile',
  'Campus Guide Mobile App',
  'A comprehensive mobile application developed using React Native to help students and visitors navigate university campuses efficiently.',
  'React Native app for university campus navigation',
  'academic',
  ARRAY['https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=800&fit=crop','https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=800&fit=crop'],
  ARRAY['React Native','JavaScript','Maps API','Firebase'],
  NULL,
  'https://github.com/QuayeDNA/CampusGuide',
  'portrait', '2024', 'completed', TRUE
),
(
  'classroom-booking-system',
  'Classroom Booking Management System',
  'A full-stack web application for managing classroom reservations and scheduling.',
  'Full-stack classroom reservation and scheduling system',
  'academic',
  ARRAY['https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop'],
  ARRAY['React','Express.js','SQLite','Node.js'],
  'https://classroom-booking.example.com',
  NULL,
  'landscape', '2024', 'completed', FALSE
),
(
  'examination-logistics-system',
  'Examination Logistics & Incident Management System',
  'A comprehensive cross-platform system for managing examination logistics and handling incidents during exams.',
  'Cross-platform exam management and incident handling system',
  'academic',
  ARRAY['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop','https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop'],
  ARRAY['Electron','React Native','Express.js','PostgreSQL'],
  NULL,
  'https://github.com/QuayeDNA/ELMS_WORKSPACE',
  'landscape', '2024', 'completed', TRUE
)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------
-- Blog Posts
-- -----------------------------------------------
INSERT INTO blog_posts (id, title, excerpt, content, date, read_time, tags, author) VALUES
(
  'getting-started-with-react',
  'Getting Started with React: A Beginner''s Guide',
  'Learn the fundamentals of React and build your first component in this comprehensive guide.',
  E'# Getting Started with React: A Beginner''s Guide\n\nReact is a powerful JavaScript library for building user interfaces. In this post, we''ll explore the basics and get you started with your first React application.\n\n## What is React?\n\nReact is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called \"components.\"\n\n## Setting Up Your Environment\n\nFirst, make sure you have Node.js installed. Then, create a new React app:\n\n```bash\nnpx create-react-app my-first-app\ncd my-first-app\nnpm start\n```\n\n## Your First Component\n\nHere''s a simple React component:\n\n```jsx\nfunction Welcome(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}\n```\n\nThis is just the beginning. React has much more to offer!',
  '2024-09-10',
  '5 min read',
  ARRAY['React','JavaScript','Frontend'],
  'David Quaye'
),
(
  'ui-ux-design-principles',
  'Essential UI/UX Design Principles for Developers',
  'Discover key design principles that every developer should know to create better user experiences.',
  E'# Essential UI/UX Design Principles for Developers\n\nAs developers, understanding UI/UX principles can significantly improve the quality of our applications.\n\n## 1. Hierarchy and Visual Weight\n\nUse size, color, and typography to guide users'' attention to the most important elements first.\n\n## 2. Consistency\n\nMaintain consistent patterns throughout your application to reduce cognitive load.\n\n## 3. Feedback\n\nAlways provide clear feedback for user actions, whether it''s a button click or form submission.\n\n## 4. Accessibility\n\nDesign with accessibility in mind from the start, not as an afterthought.\n\nRemember, good design is invisible. When done right, users don''t notice the design - they just enjoy using the product.',
  '2024-09-05',
  '7 min read',
  ARRAY['UI/UX','Design','Accessibility'],
  'David Quaye'
),
(
  'game-development-with-unity',
  'Building Your First Game with Unity',
  'Step into the world of game development with Unity. Learn the basics and create your first interactive game.',
  E'# Building Your First Game with Unity\n\nUnity is a powerful game development platform that makes it easy to create games for multiple platforms.\n\n## Getting Started\n\n1. Download and install Unity Hub\n2. Create a new 3D project\n3. Explore the Unity Editor interface\n\n## Creating Your First Scene\n\n- Add a plane for the ground\n- Add a sphere as your player character\n- Add basic movement with C# scripts\n\n## Adding Interactivity\n\nLearn about:\n- Physics components\n- Collision detection\n- Input handling\n- Basic AI for enemies\n\nGame development is incredibly rewarding. Start small, experiment often, and most importantly - have fun!',
  '2024-08-30',
  '10 min read',
  ARRAY['Unity','Game Development','C#'],
  'David Quaye'
)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------
-- Skills
-- -----------------------------------------------
INSERT INTO skills (id, name, level, category, sort_order) VALUES
-- Design
('photoshop',    'Photoshop',     70, 'design',    1),
('adobe-xd',    'Adobe XD',      85, 'design',    2),
('figma',        'Figma',         88, 'design',    3),
('inkscape',     'InkScape',      95, 'design',    4),
('illustrator',  'Illustrator',   60, 'design',    5),
-- Software
('javascript',   'JavaScript',    75, 'software',  1),
('react',        'React',         90, 'software',  2),
('angular',      'Angular',       80, 'software',  3),
('typescript',   'TypeScript',    85, 'software',  4),
('nodejs',       'Node.js',       80, 'software',  5),
('tailwind',     'Tailwind CSS',  95, 'software',  6),
-- Technical
('git',          'Git',           90, 'technical', 1),
('aws',          'AWS',           55, 'technical', 2),
-- Game Dev
('unity',        'Unity',         75, 'gamedev',   1),
('godot',        'Godot',         70, 'gamedev',   2),
('gdevelop',     'GDevelop',      80, 'gamedev',   3),
('aseprite',     'Aseprite',      85, 'gamedev',   4),
('csharp',       'C# (Unity)',    70, 'gamedev',   5)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------
-- Services
-- -----------------------------------------------
INSERT INTO services (id, title, description, icon, color, sort_order) VALUES
('ui-ux-design',          'UI/UX Design',          'Creating intuitive and beautiful user interfaces with great user experience using Figma, Adobe XD, and modern design principles.', 'Palette',  'from-purple-500 to-pink-500',  1),
('frontend-development',  'Frontend Development',  'Building responsive and interactive web applications using React, TypeScript, and modern frontend technologies.',                 'Code',     'from-blue-500 to-cyan-500',    2),
('graphic-design',        'Graphic Design',        'Designing visual content for branding, marketing, and digital media using industry-standard tools.',                              'Image',    'from-orange-500 to-red-500',   3),
('game-development',      'Game Development',      'Creating engaging games and interactive experiences using Unity, Godot, and GDevelop with pixel art and animation.',              'Gamepad2', 'from-green-500 to-emerald-500',4)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------
-- Navigation Items
-- -----------------------------------------------
INSERT INTO navigation_items (id, label, icon, path, tooltip, sort_order) VALUES
('profile',    'Profile',    'User',          '/',           'Profile & About',        1),
('education',  'Education',  'GraduationCap', '/education',  'Education & Courses',    2),
('experience', 'Experience', 'Briefcase',     '/experience', 'Work Experience',        3),
('projects',   'Projects',   'Code',          '/projects',   'Projects & Portfolio',   4),
('resume',     'Resume',     'FileText',      '/resume',     'Download Resume',        5),
('contact',    'Contact',    'Mail',          '/contact',    'Get In Touch',           6),
('blog',       'Blog',       'BookOpen',      '/blog',       'Articles & Insights',    7)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------
-- Contact Info
-- -----------------------------------------------
INSERT INTO contact_info (key, value) VALUES
('phone',    '+233 592 078 372'),
('email',    'quayedavid245@gmail.com'),
('github',   'https://github.com/QuayeDNA'),
('linkedin', 'https://linkedin.com/in/david-quaye-dna')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- -----------------------------------------------
-- Experience
-- -----------------------------------------------
INSERT INTO experience (title, company, location, duration, responsibilities, type, is_current, sort_order) VALUES
(
  'Freelance Full-Stack Developer',
  'Self-Employed',
  'Ghana (Remote)',
  '2025 - Present',
  ARRAY['Developed 10+ responsive web applications using React.js and Angular serving 500+ users','Built Campus Guide mobile app with React Native for TTU, achieving 95% user satisfaction','Increased application performance by 40% through optimization and code refactoring','Implemented RESTful APIs and database solutions reducing data retrieval time by 60%','Created UI/UX designs for 8+ projects resulting in 25% increase in user engagement'],
  'work', TRUE, 1
),
(
  'Frontend Developer',
  'Amalitech Ghana',
  'Takoradi, Ghana',
  '2024 - 2025',
  ARRAY['Worked largely on front-end using Angular, React, and various CMS tools','Developed responsive user interfaces and optimized web applications for performance','Implemented best practices for accessibility and SEO','Collaborated with cross-functional teams to deliver high-quality web solutions'],
  'work', FALSE, 2
),
(
  'Teaching Assistant, Software Engineering',
  'IPMC',
  'Accra, Ghana',
  '2022 - 2023',
  ARRAY['Mentored 50+ students in software engineering principles improving success rate by 25%','Provided technical guidance on frontend and backend development concepts','Graded assignments and conducted code reviews for programming projects','Assisted with curriculum development for React.js and Node.js courses'],
  'work', FALSE, 3
),
(
  'Graphic Design Teaching Assistant',
  'Kids Seminar Program',
  'Accra, Ghana',
  '2021 - 2022',
  ARRAY['Taught 30+ children basic graphic design principles using Adobe Creative Suite','Developed engaging educational materials increasing student retention by 40%','Supervised design projects and provided constructive feedback','Collaborated with instructors to improve teaching methodologies'],
  'work', FALSE, 4
);

-- -----------------------------------------------
-- Education
-- -----------------------------------------------
INSERT INTO education (degree, institution, duration, grade, status, sort_order) VALUES
('Bachelor of Science in Information Technology', 'Takoradi Technical University (TTU)', '2024 - 2025', NULL, 'In Progress (Final Year)', 1),
('Higher National Diploma in Information Technology', 'Takoradi Technical University (TTU)', '2021 - 2024', 'Second Class Upper (GPA: 3.4/4.0)', NULL, 2);

-- -----------------------------------------------
-- Certifications
-- -----------------------------------------------
INSERT INTO certifications (name, issuer, year, description, sort_order) VALUES
('AWS Certified Cloud Practitioner', 'Amazon Web Services', '2025', 'Credential ID: Badge verified on Credly platform', 1),
('Python Essentials',                'Cisco Networking Academy', '2024', 'Programming fundamentals and problem-solving with Python', 2),
('React Developer Certification',   'FreeCodeCamp', '2023', 'Advanced React concepts, hooks, and state management', 3);

-- -----------------------------------------------
-- Resume Config
-- -----------------------------------------------
INSERT INTO resume_config (key, value) VALUES
('name',         'QUAYE DAVID NII AYITEY'),
('title',        'Full-Stack Developer & UI/UX Designer'),
('location',     'Greater Accra, Ghana'),
('phone',        '+233 59 207 8372'),
('email',        'quayedavid245@gmail.com'),
('github',       'github.com/QuayeDNA'),
('linkedin',     'linkedin.com/in/quayedna'),
('profile_image', '/assets/profile.png'),
('summary',      'Results-driven Full-Stack Developer with 3+ years of experience building responsive web applications using React.js, Angular, and Node.js. Currently pursuing Bachelor''s degree in Information Technology while delivering high-quality digital solutions. AWS Certified Cloud Practitioner with expertise in modern frontend frameworks, mobile development (React Native), and UI/UX design. Increased application performance by 40% through optimization techniques and delivered 10+ successful projects serving 500+ users. Passionate about creating intuitive user experiences and scalable web solutions.'),
('languages',    'English (Native/Fluent)'),
('interests',    'UI/UX design and user experience optimization,Open-source contributions and community building,Game development with Unity and Godot engines,Mobile app development and cross-platform solutions'),
('tools',        'Git/GitHub,Figma/Adobe XD,Jira/Confluence,Docker,Postman')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
