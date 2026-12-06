# JANYX EDU HUB - Official Website

> **Learn Smarter. Grow Stronger. Succeed Globally.**  
> *Tagline: NEXT. YOUTH. EXCELLENCE*

Inspired by premium international educational portals like [Knowly Tutorials](https://knowlytutorials.com/), this website is custom-crafted for **JANYX EDU HUB** using the official logo, brand colors (Midnight Navy `#0B1B3D` & Metallic Gold `#D4AF37`), and core pedagogical promises.

---

## 🌟 Key Features

1. **Brand Identity & Aesthetics**
   - High-resolution JANYX EDU HUB logo with emblem (Lotus blossom, cerebral brain, open book).
   - Premium Midnight Navy & Royal Gold color palette.
   - Clean, modern typography using Google Fonts (`Outfit` & `Plus Jakarta Sans`).

2. **Core Promises & Methodology (5 Pillars)**
   - **1-on-1 Personalized Attention:** Tailored lesson plans designed around each student's strengths and areas for improvement.
   - **Global Curriculum Expertise:** International boards (IB, IGCSE, CBSE, ICSE, American, and UK curricula).
   - **Verified & Passionate Tutors:** Subject-matter experts who mentor, motivate, and inspire.
   - **Borderless Learning:** Live, one-on-one digital classrooms equipped with interactive tools for global students.
   - **Customized Pace:** No rushing through topics—we move forward only when the student is 100% confident.

3. **Curricula & Educational Programs**
   - **International Baccalaureate (IB):** PYP, MYP, IBDP, IBCP (Math AA/AI, Sciences, Economics, IA & EE).
   - **Cambridge Assessment (CAIE):** Checkpoint, IGCSE, and AS & A Levels.
   - **CBSE & ICSE Boards:** Grades 6 through 12 Board examination mastery.
   - **American Curriculum & AP:** US Common Core and Advanced Placement subjects (Calculus, Physics, Chem).
   - **UK National Curriculum:** Edexcel, AQA, OCR GCSE & A-Level prep.
   - **Test Prep & Olympiads:** Digital SAT, ACT, AMC, and Science Olympiads.

4. **Modes of Learning**
   - **Personalized Home Tuition:** Dedicated in-person tutors at your residence.
   - **Live 1-on-1 Online Classes:** Borderless virtual classrooms with interactive whiteboards and recorded sessions.
   - **Exam Booster Series:** Past 10-year question solving & exam technique bootcamps.

5. **Direct Leadership & Contact Integration**
   - **Founder:** JANGLESHWAR SAROJ
   - **Co-Founder:** ABHIJEET CHAUHAN
   - **Direct Phone:** [+91 90823 15311](tel:+919082315311)
   - **Official Email:** [janyxeduhub@gmail.com](mailto:janyxeduhub@gmail.com)
   - **Instant WhatsApp Integration:** Floating chat button and form submissions automatically format student inquiries directly into WhatsApp.

---

## 📁 File Structure

```
Prime_Tutors_Project/
├── index.html              # Full-featured Home & Conversion Landing Page
├── about.html              # Dedicated About Us, Mission, & Leadership Page
├── courses.html            # Curricula & Academic Programs Directory
├── contact.html            # Contact, Free Demo Booking & WhatsApp Connect
├── package.json            # Node project configuration
├── server.js               # Zero-dependency local development server
├── assets/
│   ├── css/
│   │   └── style.css       # Fully custom, responsive CSS with gold & navy theme
│   ├── js/
│   │   └── main.js         # Mobile drawer, FAQ accordion, modals, WhatsApp hook
│   └── images/
│       └── janyx-logo.jpg  # Official JANYX EDU HUB logo
└── README.md               # Documentation & setup guide
```

---

## 🚀 How to Run & Preview

### Option 1: Live on Firebase Hosting
- **Live Website:** https://janyx-edu-hub.web.app
- **Admin Portal:** https://janyx-edu-hub.web.app/admin/
- **Firebase Console:** https://console.firebase.google.com/project/janyx-edu-hub/overview

Deploy updates anytime via CLI:
```bash
npx -y firebase-tools@latest deploy --only hosting --project janyx-edu-hub
```

### Option 2: Connect Your Hostinger Custom Domain to Firebase Hosting
1. Open [Firebase Hosting Console](https://console.firebase.google.com/project/janyx-edu-hub/hosting/sites) and click **Add custom domain**.
2. Enter your Hostinger domain (e.g. `yourdomain.com` and `www.yourdomain.com`).
3. In Hostinger **hPanel → Domains → DNS / Nameservers → Manage DNS Records**, add the **TXT** verification record and **A** records provided by Firebase Hosting.
4. Once verified, Firebase automatically provisions free SSL (`https://`).

### Option 3: Using the Built-in Node Server (Local Preview)
```bash
npm start
```
Then open your browser at:
`http://localhost:3000`

### Option 2: Direct Browser Opening
Simply double-click `index.html` in your file explorer to open it directly in Google Chrome, Microsoft Edge, or any browser.
