# Walid Habibi - Portfolio Website

A modern, professional portfolio website for Full Stack Web Developer Walid Habibi.

## Features

- 🌓 Dark/Light mode toggle with smooth transitions
- 🌍 Internationalization (English/French) with language switcher
- 📱 Fully responsive design for mobile, tablet, and desktop
- ⚡ Fast loading with Vite
- 🎨 Modern, clean UI with elegant typography
- 📧 Contact form with Gmail integration via EmailJS
- ✨ Smooth animations and transitions with Framer Motion
- ♿ Accessible design

## Tech Stack

- React 18
- Vite
- Framer Motion (animations)
- React i18next (internationalization)
- EmailJS (contact form)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Contact Form Setup

The contact form uses EmailJS to send emails directly to your Gmail inbox.

### Quick Setup

1. **Create EmailJS Account**
   - Sign up at [https://www.emailjs.com/](https://www.emailjs.com/)

2. **Configure EmailJS**
   - Add Gmail service and get your Service ID
   - Create an email template and get your Template ID
   - Get your Public Key from Account settings

3. **Set Environment Variables**
   - Copy `.env.example` to `.env`
   - Fill in your EmailJS credentials:
     ```
     VITE_EMAILJS_SERVICE_ID=your_service_id
     VITE_EMAILJS_TEMPLATE_ID=your_template_id
     VITE_EMAILJS_PUBLIC_KEY=your_public_key
     VITE_EMAILJS_TO_EMAIL=walid.habibi@gmail.com
     ```

4. **Email Template Variables**
   Make sure your EmailJS template includes these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{message}}` - Message content

For detailed instructions, see [EMAILJS_SETUP.md](./EMAILJS_SETUP.md)

## Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.jsx      # Navigation with theme toggle & language switcher
│   ├── Hero.jsx        # Hero section
│   ├── About.jsx       # About section
│   ├── Skills.jsx      # Skills section
│   ├── Experience.jsx  # Experience section
│   ├── Education.jsx   # Education section
│   ├── Certifications.jsx # Certifications section
│   └── Contact.jsx    # Contact form
├── contexts/           # React contexts
│   └── ThemeContext.jsx # Theme management
├── locales/           # Translation files
│   ├── en.json        # English translations
│   └── fr.json        # French translations
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Customization

### Colors
Edit CSS variables in `src/index.css`:
- Light mode colors in `:root`
- Dark mode colors in `[data-theme="dark"]`

### Content
- Update translations in `src/locales/en.json` and `src/locales/fr.json`
- Modify component data arrays in respective component files

### Styling
Each component has its own CSS file in `src/components/`

## License

This project is private and personal.
