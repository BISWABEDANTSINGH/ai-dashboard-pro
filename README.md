# 📊 AI Insights PRO

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)

**AI Insights PRO** is an enterprise-grade, full-stack business intelligence dashboard. It allows users to upload raw, messy CSV data and instantly transforms it into a highly interactive, beautifully visualized dashboard powered by artificial intelligence.

[🎥 Watch the Video Demo Here](#) 

[🚀 View Live Project Here](#) 

---

## ✨ Key Features

* **🧠 AI-Powered Data Engine:** Integrates the Google Generative AI SDK (Gemini) to process natural language queries, automatically filtering, sorting, and generating actionable insights from raw data.
* **📈 Dynamic Grid Dashboard:** Features a responsive widget grid utilizing `recharts` to render simultaneous perspectives of the data (Performance Bar Charts, Distribution Pie Charts, and Trend Area Charts).
* **✉️ Automated Email Reporting:** A Node.js/Express microservice utilizing `nodemailer` that generates and delivers branded, high-resolution HTML data reports directly to user inboxes.
* **📸 1-Click Export:** Integrated `html2canvas` allows users to capture and download high-resolution PNG snapshots of individual dashboard widgets.
* **🎨 Premium UI/UX:** Built with Tailwind CSS v4 and Framer Motion for a modern glassmorphism aesthetic, continuous ambient animations, and a seamless floating AI chat interface.

---

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS v4
* Framer Motion (Animations)
* Recharts (Data Visualization)
* Zustand (Global State Management)
* Lucide React (Icons)

**Backend:**
* Node.js & Express.js
* Google Generative AI SDK (Gemini 2.5)
* Nodemailer (SMTP Email Service)
* Multer & CSV-Parser (Memory-safe file handling)

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### 1. Clone the Repository
```bash
git clone [https://github.com/BISWABEDANTSINGH/ai-dashboard-pro.git](https://github.com/BISWABEDANTSINGH/ai-dashboard-pro.git)
cd ai-dashboard-pro
2. Install Dependencies
You will need to install dependencies for both the client and the server.

For the Backend:

Bash
cd server
npm install
For the Frontend:

Bash
cd ../client
npm install
3. Environment Variables
You must create .env files in both the client and server directories to connect the APIs.

In server/.env:

Code snippet
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_google_gemini_api_key
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_APP_PASSWORD=your_16_digit_google_app_password
In client/.env:

Code snippet
VITE_API_URL=http://localhost:5000
4. Run the Application
Open two separate terminal windows.

Start the Backend Server:

Bash
cd server
npm run dev
Start the Frontend Client:

Bash
cd client
npm run dev
The application will now be running on http://localhost:5173.

📂 Project Structure
Plaintext
ai-dashboard-pro/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components (UploadZone, DataVisualizer, AIChatBox)
│   │   ├── store/          # Zustand State Management
│   │   ├── utils/          # Data parsing logic
│   │   └── App.jsx         # Main Dashboard Layout
│   └── package.json
└── server/                 # Node.js Backend
    ├── controllers/        # API Logic (AI & Emailing)
    ├── routes/             # Express Routes
    ├── server.js           # Entry point
    └── package.json
👨‍💻 Author
Biswabedant Singh

GitHub: @BISWABEDANTSINGH

Email: biswabedantsingh001@gmail.com
