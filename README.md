# Avyakt App Notification Sending Admin Site

A simple admin interface for sending push notifications to Avyakt App users via Firebase Cloud Messaging (FCM).

## Features

- **Send to All Users**: Send notifications to all registered users using their latest FCM tokens
- **Send to Specific User**: Target a specific user by their email address
- **Simple React UI**: Clean, responsive interface with real-time validation using shadcn/ui
- **Firebase Integration**: Uses Firebase Admin SDK for secure server-side operations
- **Token Management**: Automatically picks the latest FCM token from Firestore for each user

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Frontend**: React + TypeScript + shadcn/ui + Tailwind CSS
- **Backend**: Next.js API Routes + Firebase Admin SDK
- **Database**: Firebase Firestore
- **Notifications**: Firebase Cloud Messaging (FCM)

## Firestore Structure

\`\`\`
users (Collection)
   └── userId (Document)
         ├── userId: "2zbsawBnFuc2t1LyV6w16e8PlRq2"
         ├── email: "user@example.com"
         ├── lastTokenUpdate: "September 13, 2025 at 9:40:45 AM UTC+5:30"
         ├── 0: "oldToken1"
         ├── 1: "oldToken2"
         ├── 2: "latestToken"
\`\`\`

The system automatically picks the token with the highest numeric index (latest token).

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Firebase Configuration

1. Download your Firebase service account JSON file from Firebase Console
2. Go to Project Settings → Service Accounts → Generate New Private Key
3. Add environment variables in Vercel dashboard or create `.env.local` for local development:

\`\`\`env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-private-key\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_CLIENT_CERT_URL=your-client-cert-url
\`\`\`

### 3. Run the Application

**Development:**
\`\`\`bash
npm run dev
\`\`\`

**Production Build:**
\`\`\`bash
npm run build
npm start
\`\`\`

The application will be available at `http://localhost:3000`

## API Endpoints

### POST /api/sendToAll
Send notification to all users with valid FCM tokens.

**Request Body:**
\`\`\`json
{
  "title": "Notification Title",
  "body": "Notification message",
  "imageUrl": "https://example.com/image.jpg" // optional
}
\`\`\`

### POST /api/sendToUser
Send notification to a specific user by email.

**Request Body:**
\`\`\`json
{
  "title": "Notification Title",
  "body": "Notification message",
  "imageUrl": "https://example.com/image.jpg", // optional
  "email": "user@example.com"
}
\`\`\`

## Deployment to Vercel (Recommended)

### Step 1: Push to GitHub
1. Download your code from v0 (click three dots → Download ZIP)
2. Create a new GitHub repository
3. Upload all files to your GitHub repo

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project" → Import your GitHub repo
3. Keep default settings and click "Deploy"

### Step 3: Add Environment Variables
1. In Vercel dashboard → Settings → Environment Variables
2. Add all Firebase credentials from your service account JSON:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_PRIVATE_KEY_ID`
   - `FIREBASE_PRIVATE_KEY` (include quotes and \n characters)
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_CLIENT_ID`
   - `FIREBASE_CLIENT_CERT_URL`

### Step 4: Redeploy
1. Go to Deployments tab
2. Click "Redeploy" on latest deployment
3. Your app will be live at `https://your-project-name.vercel.app`

## Security Notes

- This version has no authentication (as requested)
- In production, consider adding admin authentication
- Ensure your Firebase service account credentials are secure
- Use environment variables for all sensitive data

## Usage

1. Open your deployed Vercel URL
2. Fill in the notification title and body (required)
3. Optionally add an image URL
4. Leave email empty to send to all users, or enter a specific email
5. Click "Send Notification"
6. View success/error messages in real-time

## Troubleshooting

- **Server Offline**: Check your Firebase credentials and network connection
- **No Users Found**: Ensure your Firestore has a `users` collection with proper structure
- **Invalid Tokens**: Old or invalid FCM tokens will be skipped automatically
- **Email Not Found**: Verify the email exists in your Firestore users collection
