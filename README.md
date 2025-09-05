# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS v4.

## 🎨 Design

The portfolio follows a sidebar layout design with:
- **Left Sidebar**: Profile information, skills progress bars, contact details, and hobbies
- **Main Content**: Page-specific content with clean, modern design
- **Right Sidebar**: Icon-based navigation with tooltips for modern UX

## 🛠️ Tech Stack

- **React 19** - Latest React with modern features
- **TypeScript** - Type safety and better DX
- **Tailwind CSS v4** - Latest utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Modern icon system
- **Vite** - Fast build tool and dev server

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── LeftSidebar.tsx  # Profile & skills sidebar
│   ├── RightSidebar.tsx # Navigation sidebar
│   ├── ProgressBar.tsx  # Skill progress component
│   └── index.ts         # Component exports
├── layouts/             # Layout components
│   └── MainLayout.tsx   # Main app layout
├── pages/               # Page components
│   ├── ProfilePage.tsx  # Home/about page
│   ├── EducationPage.tsx# Education & courses
│   ├── ExperiencePage.tsx# Work experience
│   ├── ProjectsPage.tsx # Projects showcase
│   ├── ContactPage.tsx  # Contact form
│   └── index.ts         # Page exports
├── types/               # TypeScript definitions
│   └── index.ts         # All type definitions
├── constants/           # App constants
│   ├── theme.ts         # Color scheme & design tokens
│   └── data.ts          # Demo data & navigation
├── App.tsx              # Main app with routing
├── main.tsx             # App entry point
└── index.css            # Global styles & Tailwind
```

## 🎯 Features

- ✅ **Responsive Design** - Works on all device sizes
- ✅ **Modern UI** - Clean, professional interface
- ✅ **Smooth Navigation** - Icon-based sidebar navigation
- ✅ **Progress Bars** - Animated skill level indicators  
- ✅ **Dark Theme** - Professional dark color scheme
- ✅ **TypeScript** - Full type safety
- ✅ **Modular Structure** - Well-organized codebase

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Color Recommendations

The current green theme can be easily customized. Recommended alternatives:

1. **Professional Blue**: `#3b82f6` (current blue-600)
2. **Modern Purple**: `#8b5cf6` (purple-500)
3. **Elegant Teal**: `#14b8a6` (teal-500)
4. **Warm Orange**: `#f97316` (orange-500)

Update colors in `src/constants/theme.ts` and component classes.

## 📝 Customization

1. **Update Profile Info**: Edit `src/constants/data.ts`
2. **Change Colors**: Modify `src/constants/theme.ts`
3. **Add Pages**: Create new pages in `src/pages/`
4. **Update Skills**: Edit the `demoSkills` array
5. **Modify Navigation**: Update `navigationItems` array

## 🖼️ Images

Using Unsplash for demo images. Replace with actual images:
- Profile photo in `LeftSidebar.tsx`
- Project images in `ProjectsPage.tsx`
- About section image in `ProfilePage.tsx`

The foundation is now ready for content updates and customization!
