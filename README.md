# VNet - Social Media Application

A full-stack social media application built with:
- **Backend**: NestJS + GraphQL + Apollo Server + MongoDB
- **Frontend**: Next.js + TypeScript + Apollo Client
- **Features**: User profiles, Posts, Comments, Reactions (Likes)

## Project Structure

```
vnet/
├── server/          # NestJS backend
├── client/          # Next.js frontend
└── package.json     # Root package.json
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

2. Set up environment variables:

**Server** (`server/.env`):
```env
MONGODB_URI=mongodb://localhost:27017/vnet
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
PORT=4000
```

**Client** (`client/.env.local`):
```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
```

### Running the Application

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:
```bash
# Terminal 1 - Backend
npm run dev:server

# Terminal 2 - Frontend
npm run dev:client
```

- Backend GraphQL Playground: http://localhost:4000/graphql
- Frontend: http://localhost:3000

## Features

- ✅ User authentication (Register/Login)
- ✅ User profile management
- ✅ Post creation and management
- ✅ Comment system
- ✅ Like/React functionality
- ✅ GraphQL API with Apollo Server
- ✅ TypeScript throughout

## Tech Stack

### Backend
- NestJS
- GraphQL (Code-first approach)
- Apollo Server
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

### Frontend
- Next.js 14+
- TypeScript
- Apollo Client
- React Hooks
- Tailwind CSS (optional styling)
