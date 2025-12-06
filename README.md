# Sabarinathan A - Portfolio Website

A premium, fully responsive portfolio website built with Next.js, Tailwind CSS, Framer Motion, GSAP, and Lenis Smooth Scroll.

## 🚀 Features

- **Glassmorphism Design**: Modern glassmorphic UI with neon glow effects
- **Smooth Animations**: GSAP ScrollTrigger and Framer Motion animations
- **Smooth Scrolling**: Lenis smooth scroll implementation
- **Fully Responsive**: Mobile-first design that works on all devices
- **Dark Theme**: Beautiful dark theme with neon gradients
- **Interactive Components**: 3D hover effects, animated cards, and more

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

## 🛠️ Running the Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🏗️ Building for Production

Build the production version:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles and utilities
│   ├── layout.tsx           # Root layout with smooth scroll provider
│   └── page.tsx             # Main page with all sections
├── components/
│   ├── Navbar.tsx           # Glassmorphic navigation bar
│   ├── Footer.tsx           # Footer component
│   ├── SmoothScrollProvider.tsx  # Lenis smooth scroll wrapper
│   └── sections/
│       ├── Hero.tsx         # Hero/Home section
│       ├── Education.tsx    # Education timeline
│       ├── Skills.tsx       # Skills grid with 3D effects
│       ├── Certifications.tsx  # Certifications cards
│       ├── Experience.tsx   # Experience section
│       ├── Projects.tsx     # Projects showcase
│       ├── Contact.tsx      # Contact information
│       └── GetInTouch.tsx   # Contact form
├── lib/
│   └── utils.ts             # Utility functions (cn helper)
└── public/                  # Static assets
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import your repository to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure the build settings

3. **Deploy**:
   - Click "Deploy"
   - Your site will be live in minutes!

### Deploy to Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder, or
   - Connect your GitHub repository and set build command: `npm run build` and publish directory: `.next`

### Deploy to Other Platforms

The project can be deployed to any platform that supports Next.js:
- **AWS Amplify**
- **Railway**
- **Render**
- **DigitalOcean App Platform**

## 🎨 Customization

### Update Personal Information

Edit the following files to update your information:

- **Hero Section**: `components/sections/Hero.tsx`
- **Education**: `components/sections/Education.tsx`
- **Skills**: `components/sections/Skills.tsx`
- **Certifications**: `components/sections/Certifications.tsx`
- **Experience**: `components/sections/Experience.tsx`
- **Projects**: `components/sections/Projects.tsx`
- **Contact**: `components/sections/Contact.tsx`

### Update Colors and Theme

Edit `tailwind.config.ts` to customize colors, gradients, and theme settings.

### Add Resume PDF

1. Place your resume PDF in the `public` folder
2. Update the resume link in `components/sections/Hero.tsx`:
   ```tsx
   <a href="/resume.pdf" download>
   ```

## 📝 Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations with ScrollTrigger
- **Lenis** - Smooth scrolling
- **Lucide React** - Icon library

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

Built with ❤️ by Sabarinathan A

