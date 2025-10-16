# Security Camera Service - Frontend

A modern, responsive React application built with Create React App, Tailwind CSS, and shadcn/ui components.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- Yarn package manager

### Local Development

1. Install dependencies:
```bash
yarn install
```

2. Start the development server:
```bash
yarn start
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
yarn build
```

## 🌐 Vercel Deployment

This project is optimized for Vercel deployment.

### Deploy to Vercel

1. **Using Vercel CLI:**
```bash
npm i -g vercel
vercel
```

2. **Using GitHub Integration:**
   - Push your code to GitHub
   - Import the repository in Vercel dashboard
   - Vercel will automatically detect the configuration from `vercel.json`

### Environment Variables

If your app requires environment variables, add them in the Vercel dashboard:
- Go to Project Settings → Environment Variables
- Add variables prefixed with `REACT_APP_`

## 📁 Project Structure

```
/
├── public/          # Static assets
├── src/
│   ├── components/  # React components
│   ├── pages/       # Page components
│   ├── hooks/       # Custom React hooks
│   ├── lib/         # Utility functions
│   ├── App.js       # Main app component
│   └── index.js     # Entry point
├── plugins/         # CRACO plugins
├── package.json     # Dependencies
├── vercel.json      # Vercel configuration
├── tailwind.config.js
└── craco.config.js  # Create React App configuration
```

## 🛠️ Tech Stack

- **React** 18.2.0
- **React Router** v7
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable components built with Radix UI
- **Framer Motion** - Animation library
- **CRACO** - Create React App Configuration Override

## 📦 Key Features

- Modern, responsive UI with Tailwind CSS
- Component library with shadcn/ui
- Smooth page transitions with Framer Motion
- React Router for navigation
- Form handling with React Hook Form
- Type-safe forms with Zod validation

## 🔧 Configuration

### Tailwind CSS
Configuration can be found in `tailwind.config.js`

### CRACO Configuration
Custom webpack configuration in `craco.config.js` includes:
- Path aliases (`@` for `/src`)
- Optional hot reload disable
- Optional visual editing features
- Optional health check endpoints

### Vercel Configuration
`vercel.json` is pre-configured with:
- Framework detection (Create React App)
- Build and install commands
- Output directory settings
- Environment variables

## 📝 Scripts

- `yarn start` - Start development server
- `yarn build` - Build for production
- `yarn test` - Run tests

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request
