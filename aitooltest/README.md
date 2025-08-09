# Multi-App Template

A comprehensive template featuring multiple AI-powered applications built with Next.js 14, TypeScript, and Tailwind CSS. This template includes four main applications:

## Available Apps

### 🎨 AI Image Generation App
Generate stunning images from text prompts using the Stable Diffusion model via Replicate API.

### 💬 AI Chat App  
An intelligent conversational app powered by AI models with real-time responses.

### 📱 Social Media App
A feature-rich social platform with user profiles, posts, and interactions using Firebase.

### 🎤 Voice Notes App
A voice-based note-taking app with real-time transcription using Deepgram API and Firebase integration.

## Features

### AI Image Generation App
- 🎨 **Text-to-Image Generation**: Create images from detailed text prompts
- 🔐 **User Authentication**: Sign in with Google to save your images
- 💾 **Cloud Storage**: Images are saved to your personal account in Firebase
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🖼️ **Personal Gallery**: Browse and manage all your generated images with pagination
- 📥 **Download Functionality**: Download generated images in high quality
- 🔍 **Full-Size View**: View images in full resolution with detailed metadata
- 🎯 **Negative Prompts**: Specify what to avoid in your generated images
- ⚡ **Real-time Loading**: Beautiful loading states and progress indicators
- 🔄 **Cross-Device Sync**: Access your images from any device

### Multi-App Navigation
- 🏠 **Central Hub**: Main page with links to all available applications
- 🔗 **Seamless Navigation**: Easy switching between different apps
- 📱 **Responsive Layout**: Works perfectly on all devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Service**: Replicate API (Seedream-3)
- **Authentication**: Firebase Auth (Google Sign-in)
- **Database**: Firebase Firestore
- **State Management**: React Hooks & Context
- **Storage**: Firebase Cloud Storage

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Replicate API account
- Firebase project (for authentication and data storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd template-2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   REPLICATE_API_TOKEN=your_replicate_api_token_here
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
   ```

   To get your Replicate API token:
   1. Sign up at [replicate.com](https://replicate.com)
   2. Go to your account settings
   3. Copy your API token

   To get your Firebase configuration:
   1. Go to [Firebase Console](https://console.firebase.google.com/)
   2. Create a new project or select existing one
   3. Go to Project Settings → General
   4. Scroll down to "Your apps" and add a web app
   5. Copy the configuration values

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Getting Started

1. **Visit the main page** to see all available applications
2. **Click on any app** to navigate to that specific application
3. **Use the "Back to Apps" button** to return to the main hub

### AI Image Generation App

1. **Click "AI Image Generation App"** from the main page
2. **Enter a detailed prompt** describing the image you want to generate
3. **Optional**: Click "Show Advanced Options" to customize:
   - Image dimensions (512x512, 768x768, 1024x1024)
   - Inference steps (20-100, higher = better quality but slower)
   - Guidance scale (1-20, higher = more precise to prompt)
   - Scheduler (different algorithms for image generation)
   - Negative prompt (what to avoid in the image)
4. **Click "Generate Image"** and wait for the result

### Managing Images

- **View**: Click on any image in the gallery to see full details
- **Download**: Use the download button to save images locally
- **Delete**: Remove images you no longer need
- **Browse**: Navigate through pages if you have many images

## API Configuration

The app uses the Replicate API with the Stable Diffusion model. The API route is located at:
```
src/app/api/replicate/generate-image/route.ts
```

### Supported Parameters

- `prompt` (required): Text description of the image
- `image_dimensions`: Image size (default: "512x512")
- `num_inference_steps`: Generation steps (default: 50)
- `guidance_scale`: How closely to follow the prompt (default: 7.5)
- `scheduler`: Generation algorithm (default: "DPMSolverMultistep")
- `negative_prompt`: What to avoid in the image

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── anthropic/                # Anthropic API endpoints
│   │   ├── deepgram/                 # Deepgram API endpoints
│   │   ├── openai/                   # OpenAI API endpoints
│   │   └── replicate/
│   │       └── generate-image/
│   │           └── route.ts          # Replicate API endpoint
│   ├── image-generation/
│   │   └── page.tsx                  # AI Image Generation app
│   ├── globals.css                   # Global styles
│   ├── layout.tsx                    # Root layout
│   └── page.tsx                      # Main hub page
├── components/
│   ├── ImageGenerationForm.tsx       # Form for image generation
│   ├── ImageDisplay.tsx              # Display current image
│   ├── ImageGallery.tsx              # Gallery of all images
│   ├── SignInWithGoogle.tsx          # Google authentication
│   ├── VoiceRecorder.tsx             # Voice recording component
│   └── ImageUpload.tsx               # Image upload component
└── lib/
    ├── contexts/                     # React contexts
    ├── firebase/                     # Firebase configuration
    ├── hooks/                        # Custom hooks
    └── types.ts                      # TypeScript interfaces
```

## Customization

### Adding New Models

To use different AI models, modify the `src/app/api/replicate/generate-image/route.ts` file:

```typescript
const output = await replicate.run(
  "your-model-identifier",
  {
    input: {
      // your model parameters
    },
  }
);
```

### Styling

The app uses Tailwind CSS for styling. Custom styles can be added to `src/app/globals.css`.

### Storage

Images are currently stored in browser localStorage. For production, consider:
- Database storage (PostgreSQL, MongoDB)
- Cloud storage (AWS S3, Google Cloud Storage)
- User authentication for personal galleries

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Troubleshooting

### Common Issues

1. **"REPLICATE_API_TOKEN not set"**
   - Ensure your `.env.local` file exists and contains the correct token
   - Restart your development server after adding environment variables

2. **Images not generating**
   - Check your Replicate API token is valid
   - Verify your Replicate account has sufficient credits
   - Check the browser console for error messages

3. **Slow generation**
   - Reduce inference steps for faster generation
   - Use smaller image dimensions
   - Check your internet connection

### Performance Tips

- Use appropriate image dimensions for your needs
- Balance inference steps between quality and speed
- Clear old images from localStorage if you have many

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support, please open an issue on GitHub or contact the development team.