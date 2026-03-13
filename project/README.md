# Dinesh A - Premium Developer Portfolio

A super premium full-stack portfolio website built with modern web technologies, featuring advanced UI animations, glassmorphism design, and dynamic content management.

## Features

### Premium UI/UX

- **Dark Mode Design** with neon gradients and glassmorphism effects
- **Custom Animated Cursor** that responds to interactive elements
- **Scroll Progress Indicator** showing reading progress
- **Particle Background** with interconnected animated particles
- **Smooth Scroll Animations** using Framer Motion
- **Interactive Tech Stack Grid** with animated skill bars
- **Typing Effect** in hero section with rotating roles
- **3D Hover Effects** on cards and buttons

### Sections

1. **Hero Section** - Animated introduction with typing effect and social links
2. **About Me** - Professional story with highlighted achievements
3. **Skills** - Interactive tech stack grid with animated progress bars
4. **Projects** - Dynamic project showcase with filtering by category
5. **Experience** - Timeline view of professional experience
6. **Achievements** - Display of awards and recognitions
7. **Research & Publications** - Academic publications and research papers
8. **Certifications** - Professional certifications showcase
9. **GitHub Stats** - Live GitHub statistics and contribution graphs
10. **Contact** - Working contact form with database integration

### Technical Features

- **Full Stack Architecture** using React + Supabase
- **Real-time Database** with Supabase PostgreSQL
- **Type-Safe** with TypeScript
- **Responsive Design** works on all devices
- **SEO Optimized** with proper meta tags
- **Performance Optimized** with lazy loading and code splitting

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons

### Backend & Database

- Supabase (PostgreSQL)
- Row Level Security (RLS)
- Real-time subscriptions
- Supabase Edge Functions (AI chat endpoint)

### Tools

- Git & GitHub
- VS Code
- ESLint

## Project Structure

```
portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Achievements.tsx
│   │   ├── Publications.tsx
│   │   ├── Certifications.tsx
│   │   ├── GitHubStats.tsx
│   │   ├── Contact.tsx
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── ParticleBackground.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useTypingEffect.ts
│   │   ├── useScrollProgress.ts
│   │   └── useSupabaseData.ts
│   ├── lib/                 # Utilities and configurations
│   │   └── supabase.ts
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── public/                  # Static assets
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (already configured)

### Installation

1. Clone the repository

```bash
git clone https://github.com/adinesh-lab/portfolio.git
cd portfolio
```

2. Install dependencies

```bash
npm install
```

3. Environment variables are already configured in `.env`

4. Run the development server

```bash
npm run dev
```

5. Build for production

```bash
npm run build
```

## Database Schema

The portfolio uses Supabase with the following tables:

### Tables

- **projects** - Portfolio projects with technologies, features, and links
- **experiences** - Work experience and internships
- **achievements** - Awards and recognitions
- **certifications** - Professional certifications
- **publications** - Research papers and publications
- **contact_messages** - Messages from contact form

### Security

All tables have Row Level Security (RLS) enabled:

- Public read access for content tables
- Authenticated admin access for modifications
- Contact form allows anonymous submissions

## Features in Detail

### AI Portfolio Chat (Edge Function)

The "Ask Me Anything" section now uses a backend-powered chat flow:

- Frontend invokes `portfolio-chat` Supabase Edge Function
- Edge function sends portfolio context + prompt to OpenAI
- Response is returned to the portfolio UI as assistant text

#### Deploy AI chat function

1. Login and link project:

```bash
supabase login
supabase link --project-ref <YOUR_PROJECT_REF>
```

2. Set required secret:

```bash
supabase secrets set OPENAI_API_KEY=<YOUR_OPENAI_API_KEY>
```

3. (Optional) Set model override:

```bash
supabase secrets set OPENAI_MODEL=gpt-4o-mini
```

4. Deploy function:

```bash
supabase functions deploy portfolio-chat
```

5. Test from Supabase dashboard or the portfolio UI.

If the function is not deployed or secret is missing, the UI displays a helpful fallback error.

### Custom Cursor

A custom animated cursor that follows mouse movement and scales when hovering over interactive elements.

### Particle Background

An animated canvas background with interconnected particles that move randomly across the screen.

### Typing Effect

The hero section features a typing animation that cycles through different roles:

- MERN Stack Developer
- Full Stack Problem Solver
- AI Research Enthusiast
- Tech Mentor & Educator

### GitHub Integration

Live GitHub statistics including:

- GitHub stats card
- Top languages
- Contribution activity graph

### Contact Form

A working contact form that:

- Validates input
- Stores messages in Supabase
- Provides success/error feedback
- Shows loading states

## Customization

### Update Personal Information

Edit the content in components to update:

- Hero section text
- About section story
- Skills and technologies
- Social media links

### Add/Edit Database Content

Use Supabase dashboard or execute SQL to:

- Add new projects
- Update experience
- Add certifications
- Manage achievements

### Modify Theme

Update Tailwind configuration in `tailwind.config.js` to change:

- Colors
- Fonts
- Spacing
- Breakpoints

## Performance

The portfolio is optimized for performance:

- Lazy loading of images
- Code splitting
- Optimized animations
- Minimal dependencies
- Tree shaking enabled

## Browser Support

Works on all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contact

**Dinesh A**

- Email: dineshk11239@gmail.com
- Phone: +91 7708969064
- LinkedIn: [linkedin.com/in/dinesh-a-503221313](https://linkedin.com/in/dinesh-a-503221313)
- GitHub: [github.com/adinesh-lab](https://github.com/adinesh-lab)

## License

This project is open source and available for educational purposes.

---

Built with passion by Dinesh A
