# Mac Auth UI

A beautiful Mac-style authentication UI built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Mac-style Design**: Glassmorphism panels, smooth animations, and macOS-inspired UI elements
- 🌓 **Dark/Light Theme**: Automatic theme detection and manual toggle
- 📱 **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- ✅ **Form Validation**: Client-side validation using Zod and React Hook Form
- 🎭 **Loading States**: Beautiful loading animations and error handling
- ♿ **Accessible**: Proper ARIA labels and keyboard navigation
- 🧪 **Tested**: Unit tests for critical components
- 🔧 **Reusable Components**: Modular components for easy integration

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Mac theme
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Testing**: Jest with React Testing Library
- **Icons**: Inline SVG icons

## Pages

- `/` - Redirects to login
- `/login` - Mac-style login form
- `/register` - Mac-style registration form
- `/auth` - Unified authentication with login/register toggle
- `/demo` - Component showcase and testing

## Components

### UI Components

- `GlassPanel` - Glassmorphism container with backdrop blur
- `SegmentedControl` - Mac-style segmented control
- `InputField` - Animated input field with validation states
- `Button` - Mac-style button with loading states
- `StatusIndicator` - Success/error/warning/info alerts
- `Checkbox` - Mac-style checkbox
- `ResponsiveContainer` - Responsive wrapper component

### Auth Components

- `LoginForm` - Complete login form with validation
- `RegisterForm` - Complete registration form with validation

### Utility Components

- `ThemeProvider` - Dark/light theme management
- `ThemeToggle` - Animated theme switcher

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Unified auth page with toggle
│   ├── demo/              # Component demo page
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── auth/              # Authentication components
│   ├── ui/                # UI components
│   ├── theme-provider.tsx # Theme context
│   └── theme-toggle.tsx   # Theme switcher
├── lib/                   # Utility functions
│   ├── utils.ts           # Helper functions
│   └── validations.ts     # Zod schemas
├── types/                 # TypeScript type definitions
│   └── auth.ts            # Auth-related types
└── __tests__/             # Test files
    └── components/         # Component tests
```

## Styling

The project uses a custom Mac-inspired color palette:

- `mac-blue`: Primary blue (#007AFF)
- `mac-gray`: Text gray (#8E8E93)
- `mac-light-gray`: Light gray (#C7C7CC)
- `mac-background`: Background color (#F2F2F7)
- `mac-surface`: Surface color (#FFFFFF)
- `mac-border`: Border color (#D1D1D6)

## Features Implemented

### Authentication Forms
- Email and password validation
- Remember me checkbox
- Password confirmation for registration
- Loading states during submission
- Error message display
- Form navigation between login/register

### UI/UX
- Glassmorphism design with backdrop blur
- Smooth animations and transitions
- Hover and focus states
- Responsive design for all screen sizes
- Dark/light theme support
- Loading spinners
- Status indicators

### Validation
- Email format validation
- Password length validation
- Password confirmation matching
- Real-time validation feedback
- Custom error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License