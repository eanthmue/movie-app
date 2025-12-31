# Latest Channel - Video Streaming Platform

A modern, responsive video streaming application built with React, TypeScript, and Vite. This platform offers a seamless viewing experience for movies, series, and short-form content, complete with a comprehensive admin dashboard.

## 🚀 Features

### User Experience
- **Home**: Curated content rows (Trending, Action, Drama, etc.).
- **Movies & Series**: Dedicated pages for browsing specific content types.
- **Shorts**: Vertical, short-form video feed similar to popular social platforms.
- **Search**: Real-time content search functionality.
- **Watch**: Full-screen video player experience.
- **Profile**: User profile management.
- **Authentication**: Secure login and signup flows.

### Admin Dashboard
- **Dashboard**: Overview of platform metrics.
- **Video Manager**: Tools to manage the video content library.
- **Analytics**: Insights into user engagement and platform performance.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS (via CDN)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context API

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd latest-channel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The application will start at `http://localhost:3000`.

## 📂 Project Structure

```
e:\React\latest-channel\
├── components/       # Reusable UI components
├── context/          # React Context providers (Auth, Content)
├── pages/            # Page components
│   ├── admin/        # Admin dashboard pages
│   ├── Auth.tsx
│   ├── Home.tsx
│   └── ...
├── services/         # API and data services
├── App.tsx           # Main application component & Routing
└── index.tsx         # Application entry point
```

