import ecoHome from "../assets/images/projects/ecotrackify/home.png";
import ecoDashboard from "../assets/images/projects/ecotrackify/dashboard.png";
import ecoActivity from "../assets/images/projects/ecotrackify/activity-tracker.png";
import ecoAnalytics from "../assets/images/projects/ecotrackify/analytics.png";
import ecoNotifications from "../assets/images/projects/ecotrackify/notifications.png";
import ecoLogin from "../assets/images/projects/ecotrackify/login.png";

import talentDashboard from "../assets/images/projects/talentmatch-ai/dashboard.png";
import talentLogin from "../assets/images/projects/talentmatch-ai/login.png";
import talentUpload from "../assets/images/projects/talentmatch-ai/upload-resume.png";
import talentScore from "../assets/images/projects/talentmatch-ai/ats-score.png";
import talentReport from "../assets/images/projects/talentmatch-ai/pdf-report.png";

import wordHome from "../assets/images/projects/wordpulse/home.png";
import wordLogin from "../assets/images/projects/wordpulse/login.png";

const projects = [
  {
    id: 1,
    category: "FULL STACK",
    title: "EcoTrackify",

    description:
      "A sustainability platform that helps users track eco-friendly activities and monitor their environmental impact.",

    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],

    github: "https://github.com/DChandana317/EcoTrackify",

    live: "#",

    image: ecoHome,

    screenshots: [
      ecoHome,
      ecoDashboard,
      ecoActivity,
      ecoAnalytics,
      ecoNotifications,
      ecoLogin
    ]
  },

  {
    id: 2,
    category: "AI PROJECT",
    title: "TalentMatch AI",

    description:
      "An AI-powered resume scanner that analyzes resumes and provides ATS-based feedback.",

    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Python",
      "Streamlit",
      "Pandas",
      "Matplotlib",
      "Plotly"
    ],

    github: "https://github.com/DChandana317/talentmatch-ai",

    live: "#",

    image: talentDashboard,

    screenshots: [
      talentDashboard,
      talentLogin,
      talentUpload,
      talentScore,
      talentReport
    ]
  },

  {
    id: 3,
    category: "WEB APPLICATION",
    title: "WordPulse",

    description:
      "A typing speed and word counter application with a clean and responsive interface.",

    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Vite"
    ],

    github: "https://github.com/DChandana317/word-counter-typing-speed",

    live: "#",

    image: wordHome,

    screenshots: [
      wordHome,
      wordLogin
    ]
  }
];

export default projects;