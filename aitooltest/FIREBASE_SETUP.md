# Firebase Setup Guide

This guide will help you set up Firebase for the AI Image Generator app to enable user authentication and data storage.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select an existing project
3. Enter a project name (e.g., "ai-image-generator")
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Add a Web App

1. In your Firebase project, click the web icon (</>) to add a web app
2. Enter an app nickname (e.g., "ai-image-generator-web")
3. Check "Also set up Firebase Hosting" if you plan to deploy
4. Click "Register app"
5. Copy the configuration object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

## Step 3: Enable Authentication

1. In the Firebase Console, go to "Authentication" in the left sidebar
2. Click "Get started"
3. Go to the "Sign-in method" tab
4. Click on "Google" in the list of providers
5. Click "Enable" and configure:
   - Project support email (your email)
   - Authorized domains (add your domain or localhost for development)
6. Click "Save"

## Step 4: Set Up Firestore Database

1. In the Firebase Console, go to "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in test mode" for development (you can secure it later)
4. Select a location for your database (choose the closest to your users)
5. Click "Done"

## Step 5: Update Environment Variables

Add your Firebase configuration to your `.env.local` file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

## Step 6: Security Rules (Optional)

For production, you should set up proper Firestore security rules. In the Firestore Database section:

1. Go to the "Rules" tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /userImages/{imageId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

These rules ensure that users can only access their own images.

## Step 7: Test the Setup

1. Restart your development server
2. Go to your app and try to sign in with Google
3. Generate an image and verify it's saved to your account
4. Check the Firebase Console to see the data being stored

## Troubleshooting

### Authentication Issues
- Make sure Google sign-in is enabled in Firebase Authentication
- Check that your domain is authorized in the Google provider settings
- Verify all environment variables are correctly set

### Database Issues
- Ensure Firestore is created and in test mode
- Check that the collection name matches `userImages` in the code
- Verify your Firebase project ID is correct

### Environment Variables
- All Firebase variables must start with `NEXT_PUBLIC_` to be accessible in the browser
- Make sure there are no extra spaces or quotes in your `.env.local` file
- Restart your development server after changing environment variables

## Next Steps

Once Firebase is set up, your app will have:
- ✅ User authentication with Google
- ✅ Personal image galleries for each user
- ✅ Cross-device image synchronization
- ✅ Secure data storage
- ✅ User profile information display

Your AI Image Generator is now fully functional with user accounts and data persistence! 🎉 