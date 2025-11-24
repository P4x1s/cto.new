# cto.new - Authentication Platform

A modern authentication platform built with Next.js 14, TypeScript, and modern auth patterns.

## Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with Mac-inspired design tokens
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL with Prisma ORM
- **Password Security**: bcrypt
- **Theme Management**: next-themes
- **Code Quality**: ESLint, Prettier

## Features

- ✅ Email/Password authentication with bcrypt
- ✅ Google OAuth integration (configured, ready to use)
- ✅ Email-based authentication provider (configured, ready to use)
- ✅ Database-backed session management
- ✅ User account management with Prisma
- ✅ Mac-inspired UI design tokens
- ✅ Responsive components (Button, Input, Card)
- ✅ Login and registration pages
- ✅ Form validation
- ✅ Dark mode support

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+ (or Prisma Postgres cloud database)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables by copying `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

4. Configure your environment variables:

```env
# Database (PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/ctonew"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
# Generate with: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Email Provider (optional)
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT="587"
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-specific-password"
EMAIL_FROM="noreply@ctonew.app"
```

5. Generate the Prisma client:

```bash
npx prisma generate
```

6. Run database migrations:

```bash
npx prisma migrate dev --name init
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Create a production build:

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint with fixes
- `npm run format` - Format code with Prettier
- `npm run type-check` - Type check with TypeScript

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── auth/[...nextauth]/    # NextAuth API route
│   ├── auth/
│   │   ├── login/                 # Login page
│   │   ├── register/              # Registration page
│   │   └── layout.tsx             # Auth layout
│   ├── globals.css                # Global styles with design tokens
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── components/
│   └── ui/
│       ├── Button.tsx             # Button component
│       ├── Input.tsx              # Input component
│       ├── Card.tsx               # Card component
│       └── index.ts               # Component exports
└── lib/
    ├── auth.ts                    # NextAuth configuration
    └── prisma.ts                  # Prisma client instance

prisma/
└── schema.prisma                  # Database schema
```

## Design System

### Colors (Mac-inspired)

- **Primary**: `#0071e3` (Mac Blue)
- **Light**: `#f5f5f7` (Mac Light)
- **Dark**: `#1d1d1f` (Mac Black)
- **Accent Red**: `#ff3b30`
- **Accent Green**: `#34c759`
- **Accent Orange**: `#ff9500`

### Typography

- **Font Family**: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue"
- **Monospace**: Menlo, Monaco, "Courier New"

## Database Schema

### User
- `id`: Unique identifier
- `name`: User's name
- `email`: Unique email address
- `password`: Hashed password (for credentials auth)
- `emailVerified`: Email verification timestamp
- `image`: User avatar/image URL
- `createdAt`: Account creation timestamp
- `updatedAt`: Last update timestamp

### Account (OAuth)
- Stores OAuth provider credentials
- Linked to User via userId

### Session
- Manages user sessions
- Stores session tokens and expiration

### VerificationToken
- Email verification tokens
- Password reset tokens (extensible)

## Next Steps

1. **Database Setup**: Configure your PostgreSQL database
2. **OAuth Providers**: Set up Google OAuth credentials
3. **Email Sending**: Configure SMTP provider
4. **Authentication Logic**: Implement password hashing and registration
5. **API Routes**: Create user creation and profile endpoints
6. **Protected Routes**: Add middleware for authenticated pages

## License

MIT
