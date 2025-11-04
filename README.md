 <div align="center">
   <img src="public/hirelensebanner.png" alt="HireLens" width="800" style="border-radius: 2rem;" />
 </div>
 
 # HireLens — AI-Powered Hiring Verification Platform
 Trust your hiring process again.
 
 HireLens is an intelligent hiring verification and candidate screening platform that helps you analyze resumes, LinkedIn profiles, and GitHub activity, then computes an overall credibility signal to support better decisions.
 
 🌐 Live Demo: [hirelens-beta.netlify.app](https://hirelens-beta.netlify.app/)
 
 ✨ Features
 - **Multi‑Source Profile Analysis**
   - CV Processing: Upload and summarize resumes with the File Uploader and CV Summary modules (`ResumeUpload`, `CVSummary`).
   - LinkedIn Import: Attach profile links or data via the LinkedIn uploader (`LinkdinUpload`).
   - GitHub Analysis: Summarize activity and repositories (`GitHubProfileSummary`).
   - Credibility Scoring: Aggregate indicators into a simple signal (`CredibilityAnalysis`).
 - **Candidate Management**
   - Shortlist and Wishlist management for quick comparisons (`Wishlist`).
   - Dashboard view of candidate states and flags (`Dashboard`).
 - **Modern UI/UX**
   - Tailwind CSS 4 styling, responsive layouts, icons via Lucide and Tabler, smooth motion with Framer Motion/Motion, and silky scrolling via Lenis.
 - **Productivity Enhancements**
   - Client routing with React Router, toast notifications with React Hot Toast, and polished skeletons/placeholders.
 
 🛠️ Technology Stack
 - **Frontend**
   React 19, Vite, React Router, Tailwind CSS 4, Lucide React, Tabler Icons, Framer Motion, Motion, Lenis, clsx, class‑variance‑authority, tailwind‑merge
 - **Backend & Storage**
   Firebase (Auth/Firestore/Storage as configured by your app)
 
 🚀 Quick Start
 - **Prerequisites**
   - Node.js 18+
   - Firebase project (optional, if using auth/data/storage)
 
 - **Install**
   ```bash
   npm install
   ```
 
 - **Development**
   ```bash
   npm run dev
   ```
   Starts the Vite dev server with HMR.
 
 - **Build**
   ```bash
   npm run build
   ```
   Generates a production build in `dist/`.
 
 - **Preview (Serve Production Build Locally)**
   ```bash
   npm run preview
   ```
 
 📦 Scripts
 - **dev** — Start the development server
 - **build** — Create a production build
 - **preview** — Preview the production build locally
 - **lint** — Run ESLint on the project
 
 📘 Usage Guide
 - **Adding a New Candidate**
   - Navigate to the dashboard: `/board`
   - Click "Add New Applicant"
   - Upload required documents:
     - CV (PDF, DOC, DOCX) — Required
     - LinkedIn Profile (PDF, HTML, TXT) — Optional
     - GitHub Profile URL — Optional
   - Submit and wait for processing
 
 - **Automated Reference Calling**
   - Open the reference call interface: `/call`
   - Fill in reference details:
     - Phone number (with country code)
     - Candidate name
     - Reference name
     - Company context (optional)
     - Role and duration (optional)
   - Initiate the call
   - Review transcript and AI summary
 
 - **Interview Support**
   - Navigate to candidate profile
   - Click "Start Interview"
   - Use real-time suggestions during the call
   - Review flagged inconsistencies
 
 🔧 Configuration
 - **AI Model Configuration**
   - Primary Analysis: DeepSeek models (fast reasoning and analysis)
   - Summarization: Google Gemini (cost-efficient summaries)
   - Additional NLP/Scoring: Hugging Face models (task-specific pipelines)
 
 - **Processing Limits**
   - GitHub Repositories: 50 per analysis
   - Content Analysis: up to 3 repositories
   - File Size: 10MB per document
   - Concurrent Processing: 3 applicants
 
 - **Security Features**
   - Environment variable validation
   - File type restrictions
   - Input sanitization
   - Rate limiting on API endpoints
 
 🔐 Environment Setup (Firebase)
 Create a `.env` file at the project root and add your Firebase web app config (Firebase Console → Project Settings → General):
 ```bash
 VITE_FIREBASE_API_KEY=your_api_key
 VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
 VITE_FIREBASE_PROJECT_ID=your_project_id
 VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
 VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
 VITE_FIREBASE_APP_ID=your_app_id
 VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id   # optional
 ```
 Ensure you reference env vars via `import.meta.env`. Only keys prefixed with `VITE_` are exposed to the client in Vite.
 
 🧩 Create Firebase init file
 Create the initialization file and paste your own credentials (or use the env vars above):
 
 - Path: `src/firebase/firebase.init.js`
 - Example using env variables:
   ```js
   import { initializeApp } from 'firebase/app';
   import { getAnalytics } from 'firebase/analytics';
   
   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
     storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
     messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
     appId: import.meta.env.VITE_FIREBASE_APP_ID,
     measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
   };
   
   const app = initializeApp(firebaseConfig);
   const analytics = getAnalytics(app);
   export { app };
   ```
 - Or paste raw credentials directly by replacing the `import.meta.env.VITE_*` values with your Firebase config values.
 
 🔒 Git ignore
 Keep secrets out of version control. Ensure `.gitignore` includes:
 ```
 src/firebase/firebase.init.js
 firebase.init.js
 .env
 .env.local
 .env.*.local
 ```
 
 🧭 Project Structure (high‑level)
 ```
 src/
   Components/
     FileUpload/ (ResumeUpload, LinkdinUpload, FileUploader)
     CVSummary/
     CredibilityAnalysis/
     GitHubProfileSummary/
     Dashboard/
     Wishlist/
   Pages/
   Routes/
   firebase/
 ```
 
 📓 Notes
 - Tailwind CSS 4 is wired via `@tailwindcss/vite`.
 - Icons from `lucide-react` and `@tabler/icons-react`.
 - Motion via `framer-motion` and `motion`; smooth scroll via `lenis`.
 
 📜 License
 MIT — use and adapt for your team’s needs.
