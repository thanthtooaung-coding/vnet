# VNet Social Media App - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## Installation Steps

### 1. Install Dependencies

From the root directory, run:

```bash
npm run install:all
```

This will install dependencies for both the server and client.

### 2. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017` by default

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string

### 3. Configure Environment Variables

#### Server Configuration

Create a `.env` file in the `server/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/vnet
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vnet

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=4000
CLIENT_URL=http://localhost:3000
```

#### Client Configuration

Create a `.env.local` file in the `client/` directory:

```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
```

### 4. Run the Application

#### Development Mode (Both Server and Client)

From the root directory:

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:4000`
- GraphQL Playground on `http://localhost:4000/graphql`
- Frontend on `http://localhost:3000`

#### Run Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

## Project Structure

```
vnet/
├── server/                 # NestJS Backend
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/       # Authentication (login/register)
│   │   │   ├── user/       # User profiles & management
│   │   │   ├── post/       # Post management
│   │   │   ├── comment/    # Comment system
│   │   │   └── react/      # Like/React functionality
│   │   ├── common/         # Guards, decorators
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
├── client/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/            # Next.js app directory
│   │   ├── components/     # React components
│   │   ├── graphql/        # GraphQL queries & mutations
│   │   └── lib/            # Utilities (Apollo Client)
│   └── package.json
│
└── package.json           # Root package.json
```

## Features

### ✅ Implemented Features

1. **Authentication**
   - User registration
   - User login
   - JWT token-based authentication

2. **User Management**
   - User profiles
   - Profile updates (bio, avatar, cover image)
   - Follow/Unfollow users
   - View user profiles

3. **Post Management**
   - Create posts
   - View all posts (feed)
   - View posts by user
   - Update posts
   - Delete posts
   - Post images support

4. **Comment System**
   - Create comments on posts
   - View comments
   - Update comments
   - Delete comments
   - Nested comments support (replies)

5. **Reactions**
   - Like/Unlike posts
   - View like count
   - See who liked a post

## GraphQL API

### Authentication

```graphql
mutation Register($input: RegisterInput!) {
  register(input: $input) {
    token
    user {
      _id
      username
      email
    }
  }
}

mutation Login($input: LoginInput!) {
  login(input: $input) {
    token
    user {
      _id
      username
      email
    }
  }
}
```

### Posts

```graphql
query GetPosts {
  posts {
    _id
    content
    createdAt
    author {
      username
      avatar
    }
    likes {
      username
    }
    commentCount
  }
}

mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    _id
    content
  }
}
```

### Comments

```graphql
query GetCommentsByPost($postId: ID!) {
  commentsByPost(postId: $postId) {
    _id
    content
    author {
      username
    }
  }
}

mutation CreateComment($input: CreateCommentInput!) {
  createComment(input: $input) {
    _id
    content
  }
}
```

## Testing the Application

1. **Start the application** (see step 4 above)

2. **Access GraphQL Playground**: http://localhost:4000/graphql

3. **Test Registration**:
   ```graphql
   mutation {
     register(input: {
       email: "test@example.com"
       username: "testuser"
       password: "password123"
     }) {
       token
       user {
         _id
         username
       }
     }
   }
   ```

4. **Access Frontend**: http://localhost:3000
   - Register/Login
   - Create posts
   - Like posts
   - Comment on posts

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check your `MONGODB_URI` in `.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change `PORT` in server `.env`
- Update `NEXT_PUBLIC_GRAPHQL_URL` in client `.env.local`

### Authentication Errors
- Ensure JWT_SECRET is set in server `.env`
- Clear browser localStorage and try again

## Next Steps

- Add image upload functionality
- Implement real-time notifications
- Add search functionality
- Implement pagination
- Add user profile pages
- Add post editing UI
- Add comment editing UI

## Tech Stack

- **Backend**: NestJS, GraphQL, Apollo Server, MongoDB, Mongoose, JWT
- **Frontend**: Next.js 14, React, Apollo Client, TypeScript, Tailwind CSS
