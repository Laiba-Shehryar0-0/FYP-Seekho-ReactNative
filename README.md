# Seekho — AI-Powered Educational Platform

> A full-stack, cross-platform educational application built with React Native featuring AI-assisted learning, real-time collaboration, 3D data-structure visualization, video calling, and a dedicated admin dashboard.

---

## Repository Description

**Seekho** is a smart study companion mobile application developed as a Final Year Project (FYP). It brings together AI chatbots, interactive 3D visualizations of computer-science data structures, group study rooms, discussion forums, quizzes, document management, and live video calls — all under one roof, targeting students and teachers in a role-based environment.

---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Apps](#running-the-apps)
- [Environment Variables](#environment-variables)
- [Firebase Setup](#firebase-setup)
- [3D Model Generator](#3d-model-generator)
- [Admin Panel](#admin-panel)
- [Python Backend](#python-backend)
- [Contributing](#contributing)

---

## Features

### Study-Hub (Main App)

| Feature                 | Description                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| **Role-Based Auth**     | Students, Teachers, and Admins with Firebase Authentication + Google Sign-In                      |
| **AI Chatbot**          | Conversational AI powered by the GROQ API (LLaMA)                                                 |
| **3D Data Structures**  | Interactive 3D visualizations of Linked Lists, Queues, Stacks, and Arrays via Three.js            |
| **Quiz System**         | Easy / Medium / Hard difficulty quizzes with per-user score tracking on Firestore                 |
| **Group Study Rooms**   | Real-time group messaging and collaboration                                                       |
| **Discussion Forum**    | Threaded community discussions                                                                    |
| **Video & Voice Calls** | Peer-to-peer video/voice calls via WebRTC (react-native-webrtc) with Firebase Firestore signaling |
| **Notes & Slides**      | Upload, view, and share PDFs and presentation slides                                              |
| **Push Notifications**  | Firebase Cloud Messaging for real-time alerts                                                     |
| **PowerPoint Export**   | Server-side PPTX generation via a Flask backend                                                   |
| **Onboarding**          | Animated onboarding screens for first-time users                                                  |
| **Profile Management**  | User profile with image picker and account settings                                               |

### Admin Panel

| Feature                | Description                                             |
| ---------------------- | ------------------------------------------------------- |
| **Dashboard**          | Real-time platform stats (students, activities, scores) |
| **Student Management** | View, search, and delete student records                |
| **Activity Logs**      | Audit trail of all platform actions                     |
| **Analytics**          | Quiz performance trends, engagement metrics             |
| **Feedback**           | Aggregated user feedback and ratings                    |

### 3D Model Generator

- Interactive 3D canvas with OrbitControls
- Renders Singly Linked Lists, Doubly Linked Lists, Queues, Stacks, and Arrays
- Color-coded nodes (active, highlighted, normal)
- Pointer/arrow animations between nodes
- Express.js server for caching image descriptions
- Firebase integration for persistent data

---

## Project Structure

```
fyp002/
├── Study-Hub/                   # Main React Native application
│   ├── App.js                   # Root entry point
│   ├── UserContext.js           # Global auth context (Firebase)
│   ├── firebase.js              # Firebase initialization
│   ├── app.py                   # Flask backend (PPTX generation)
│   ├── seedDatabase.mjs         # Firestore seed script
│   ├── src/
│   │   ├── screens/             # All app screens
│   │   │   ├── 3DModel/
│   │   │   ├── Accounts/
│   │   │   ├── Call/
│   │   │   ├── ChatBot/
│   │   │   ├── Community/
│   │   │   ├── Discussion Forum/
│   │   │   ├── Group Study/
│   │   │   ├── login&SignUp/
│   │   │   ├── Notes&Slides/
│   │   │   ├── Onboarding Screens/
│   │   │   ├── Profile/
│   │   │   └── Quizzes and Assessments/
│   │   ├── navigations/         # Navigation stacks & tabs
│   │   ├── components/          # Shared UI components
│   │   ├── context/             # React Context (LoginContext)
│   │   ├── config/              # API key configuration
│   │   ├── utils/               # Firebase notification helpers
│   │   ├── theme/               # Colors & design tokens
│   │   ├── Tabs/                # Tab screens (Setting.js, Users.js)
│   │   └── assets/              # Static assets
│   │       ├── Icons/           # SVG icon set
│   │       ├── fonts/           # Poppins font family (18 variants)
│   │       └── images/          # App images & illustrations
│   ├── android/                 # Android native project
│   └── ios/                     # iOS native project (CocoaPods)
│
├── Admin-Panel/                 # React Native admin application
│   ├── App.js
│   └── src/
│       ├── screens/             # Admin screens (Dashboard, Students, Analytics…)
│       ├── navigation/          # Bottom tab navigator
│       ├── api/                 # Firebase service layer & mock data
│       └── context/             # AdminContext (token management)
│
└── 3D-Model-Generator/          # Web-based 3D data structure visualizer
    └── 3D-Model-Generator/
        ├── App.js               # R3F canvas entry point
        ├── server.js            # Express.js caching server
        ├── 3DLinkedList.js      # Linked list 3D renderer
        ├── VerticalStackBox.js  # Stack renderer
        ├── QueueBox.js          # Queue renderer
        ├── ArrayBox.js          # Array renderer
        └── SpriteText.js        # 3D text label renderer
```

---

## Tech Stack

### Mobile (Study-Hub & Admin Panel)

| Category               | Technology                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Framework              | React Native 0.72.7                                                                 |
| Language               | JavaScript (JSX)                                                                    |
| Navigation             | React Navigation v6 (Stack, Bottom Tabs, Drawer)                                    |
| State Management       | React Context API                                                                   |
| Authentication         | Firebase Authentication, Google Sign-In                                             |
| Database               | Firebase Firestore, Firebase Realtime Database                                      |
| Push Notifications     | Firebase Cloud Messaging (FCM)                                                      |
| Video / Voice Calls    | react-native-webrtc (RTCPeerConnection + Firebase Firestore signaling, Google STUN) |
| AI / LLM               | GROQ API (LLaMA 3)                                                                  |
| HTTP Client            | Axios                                                                               |
| Chat UI                | react-native-gifted-chat                                                            |
| PDF Handling           | react-native-pdf, react-native-html-to-pdf                                          |
| File Handling          | react-native-document-picker, react-native-blob-util                                |
| Media                  | react-native-image-picker                                                           |
| UI Components          | react-native-elements, react-native-paper, react-native-vector-icons                |
| Animations             | react-native-animatable, react-native-reanimated                                    |
| Gestures               | react-native-gesture-handler                                                        |
| Gradients              | react-native-linear-gradient                                                        |
| OTP Input              | react-native-otp-inputs                                                             |
| WebView                | react-native-webview                                                                |
| Typography             | Poppins (custom font, 18 variants bundled)                                          |
| Bundler                | Metro                                                                               |
| Build System (Android) | Gradle                                                                              |
| Build System (iOS)     | Xcode + CocoaPods                                                                   |
| Testing                | Jest                                                                                |
| Linting                | ESLint + Prettier                                                                   |
| Type Checking          | TypeScript (tsconfig.json)                                                          |

### 3D Model Generator

| Category        | Technology                                     |
| --------------- | ---------------------------------------------- |
| Framework       | Expo 50 + React Native Web                     |
| 3D Rendering    | Three.js                                       |
| React Renderer  | @react-three/fiber (R3F) v8                    |
| 3D Helpers      | @react-three/drei (OrbitControls, Sprite Text) |
| XR/AR Support   | @react-three/xr                                |
| GL Context      | expo-gl, expo-three                            |
| Vision / AI     | @mediapipe/tasks-vision, OpenAI API            |
| BVH Raycasting  | three-mesh-bvh                                 |
| Image Picker    | expo-image-picker                              |
| Backend Server  | Express.js (Node.js)                           |
| Database        | Firebase Firestore                             |

### Backends

| Service                 | Technology              |
| ----------------------- | ----------------------- |
| Cloud Database          | Firebase Firestore      |
| Auth                    | Firebase Authentication |
| Presentation Generation | Python (Flask)          |
| 3D Asset Caching        | Node.js (Express)       |

### DevOps & Tooling

| Tool     | Purpose                                             |
| -------- | --------------------------------------------------- |
| Firebase | BaaS (Auth, Firestore, Realtime DB, FCM)            |
| Babel    | JS transpilation (react-native-dotenv for env vars) |
| dotenv   | Environment variable management                     |
| uuid     | Unique ID generation                                |
| base-64  | Data encoding                                       |

---

## Screenshots

### Study-Hub

| Login | Dashboard | Quiz | Group Study | AI Chatbot |
| --- | --- | --- | --- | --- |
| ![Login](./assets/screenshots/login.jpeg) | ![Dashboard](./assets/screenshots/dashboard.jpeg) | ![Quiz](./assets/screenshots/quiz.jpeg) | ![Groups](./assets/screenshots/groups.jpeg) | ![Chatbot](./assets/screenshots/chatbot.jpeg) |

| Notes & Slides | Community | Video Call | Settings | Change Password |
| --- | --- | --- | --- | --- |
| ![Slides](./assets/screenshots/slides.jpeg) | ![Community](./assets/screenshots/community.jpeg) | ![Call](./assets/screenshots/call.jpeg) | ![Settings](./assets/screenshots/settings.jpeg) | ![Change Password](./assets/screenshots/changepassword.jpeg) |

### Admin Panel Screens

| Admin Login | Dashboard | Students | Activity Logs | Analytics | Feedback |
| --- | --- | --- | --- | --- | --- |
| ![Admin Login](./assets/screenshots/adminlogin.jpeg) | ![Admin Dashboard](./assets/screenshots/admin-dashboard.jpeg) | ![Students](./assets/screenshots/admin-students.jpeg) | ![Activity Logs](./assets/screenshots/admin-activity.jpeg) | ![Analytics](./assets/screenshots/admin-analytics.jpeg) | ![Feedback](./assets/screenshots/admin-feedback.jpeg) |

---

## Getting Started

### Prerequisites

- Node.js >= 16
- npm or Yarn
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)
- Python 3.x (for Flask backend)
- Firebase project

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/<your-username>/seekho.git
cd seekho
```

**2. Install Study-Hub dependencies**

```bash
cd Study-Hub
npm install
```

**3. Install iOS pods (macOS only)**

```bash
cd ios && pod install && cd ..
```

**4. Install Admin-Panel dependencies**

```bash
cd ../Admin-Panel
npm install
```

**5. Install 3D-Model-Generator dependencies**

```bash
cd ../3D-Model-Generator/3D-Model-Generator
npm install
```

**6. Install Python dependencies (Flask backend)**

```bash
cd ../../Study-Hub
pip install flask python-pptx
```

### Running the Apps

**Study-Hub — Android**

```bash
cd Study-Hub
npx react-native run-android
```

**Study-Hub — iOS**

```bash
cd Study-Hub
npx react-native run-ios
```

**Admin-Panel — Android**

```bash
cd Admin-Panel
npx react-native run-android
```

**3D Model Generator (Expo Web)**

```bash
cd 3D-Model-Generator/3D-Model-Generator
npx expo start --web
```

**3D Model Generator — Express caching server**

```bash
node server.js
```

**Flask backend (PowerPoint generation)**

```bash
cd Study-Hub
python app.py
```

**Seed Firestore with sample data**

```bash
cd Study-Hub
node seedDatabase.mjs
```

---

## Environment Variables

Create a `.env` file inside `Study-Hub/`:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> The project uses `babel-plugin-react-native-dotenv` to inject env vars at build time (configured in `babel.config.js`).

---

## Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Authentication** (Email/Password + Google)
3. Create a **Firestore** database
4. Enable **Realtime Database**
5. Enable **Cloud Messaging**
6. Download `google-services.json` → place in `Study-Hub/android/app/`
7. Download `GoogleService-Info.plist` → place in `Study-Hub/ios/`
8. Replace the Firebase config in `Study-Hub/firebase.js` and `Admin-Panel/src/api/firebaseService.js` with your own credentials

### Firestore Collections

| Collection         | Description                                       |
| ------------------ | ------------------------------------------------- |
| `users`            | User profiles with role (`student` / `teacher`)   |
| `EasyQuizScores`   | Easy difficulty quiz results per user             |
| `MediumQuizScores` | Medium difficulty quiz results per user           |
| `HardQuizScores`   | Hard difficulty quiz results per user             |
| `groups`           | Study groups with nested `messages` subcollection |
| `threadData`       | Discussion forum threads and replies              |
| `feedback`         | User feedback and star ratings                    |

---

## 3D Model Generator

The 3D Model Generator is a standalone Expo web app that renders interactive computer-science data structures in a Three.js canvas.

**Supported structures:**

- Singly Linked List
- Doubly Linked List
- Queue
- Stack
- Array

Nodes are color-coded:

- **Yellow/Gold** — highlighted
- **Red** — active/selected
- **Light Grey** — default

OrbitControls allow rotation, pan, and zoom on the 3D scene.

---

## Admin Panel

A lightweight React Native app for platform administrators.

**Screens:**
| Screen | Description |
|---|---|
| Login | Admin authentication |
| Dashboard | Live stats: total students, active sessions, quiz scores |
| Students | Browse, search, and remove student accounts |
| Activity Logs | Full audit trail of platform events |
| Analytics | Quiz performance trends and user engagement charts |
| Feedback | Aggregated student feedback and ratings |

---

## Python Backend

`Study-Hub/app.py` is a Flask server (with CORS enabled) that generates `.pptx` PowerPoint presentations on demand.

### Install dependencies

```bash
pip install flask python-pptx flask-cors
```

### Start the server

```bash
cd Study-Hub
python app.py
# Runs on http://0.0.0.0:5000
```

### Endpoints

| Method | Route        | Description                                              |
| ------ | ------------ | -------------------------------------------------------- |
| GET    | `/`          | Health check — returns "Flask server is running!"        |
| POST   | `/create_ppt`| Accepts JSON slide data, returns a `.pptx` file download |

### Request body for `/create_ppt`

```json
{
  "slides": [
    { "content": ["Slide Heading", "Paragraph 1", "Paragraph 2"] }
  ]
}
```

> **Note:** `app.py` has a hardcoded template path (`C:/Users/Khadija/Desktop/...`). Update the `template_path` variable to point to your own `Presentation.pptx` before running.

---

## Express Backend (3D Model Generator)

`3D-Model-Generator/3D-Model-Generator/server.js` is a lightweight Express server that caches image descriptions for the 3D visualizer.

### Start the Express server

```bash
cd 3D-Model-Generator/3D-Model-Generator
node server.js
# Runs on http://localhost:3000
```

### Express Endpoints

| Method | Route                 | Description                                            |
| ------ | --------------------- | ------------------------------------------------------ |
| POST   | `/receive-description`| Receives an image description and stores it in memory  |
| GET    | `/get-cached-data`    | Returns the last cached description data               |

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

<p align="center">Built with dedication as a Final Year Project · Powered by React Native, Firebase & Three.js</p>
