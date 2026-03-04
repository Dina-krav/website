/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen
const splashScreen = {
  enabled: false,
  animation: splashAnimation,
  duration: 1800
};


// Summary And Greeting Section
const illustration = {
  animated: true
};

const greeting = {
  username: "Dina Kravchik",
  title: "Hi, I'm Dina 👋",
  subTitle: emoji(
    "Turning raw data into structured models, dashboards & decision-ready insights"
  ),
  resumeLink: "/Dina_Kravchik_CV.pdf",
  displayGreeting: true
};

// Social media links
const socialMediaLinks = {
  github: "https://github.com/Dina-krav",      // add later
  linkedin: "https://www.linkedin.com/in/dina-kravchik/",    // add later
  gmail: "Dina.kravchik@gmail.com",       // add later
  //gitlab: "",
  facebook: "",
  //medium: "",
  //stackoverflow: "",
  display: false   // hide until ready
};

// Skills Section
const skillsSection = {
  title: "Analytics Stack",
  subTitle: "End-to-end analytics: cleaning → modeling → dashboards → business insight",
  skills: [
    emoji("⚡ Data cleaning, feature engineering & EDA in Python"),
    emoji("⚡ SQL analytics: modeling, joins, aggregations, CTEs"),
    emoji("⚡ Power BI: star schema modeling, DAX measures, interactive dashboards"),
    emoji("⚡ ETL pipelines with SSIS + structured datasets for BI consumption"),
    emoji("⚡ KPI thinking & business context from hands-on operations experience")
  ],

  /* Font Awesome icons: https://fontawesome.com/icons?d=gallery */
  softwareSkills: [
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "SQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Power BI", fontAwesomeClassname: "fas fa-chart-bar" },
    { skillName: "ETL / SSIS", fontAwesomeClassname: "fas fa-project-diagram" },
    { skillName: "Excel", fontAwesomeClassname: "fas fa-table" },
    { skillName: "Power Query", fontAwesomeClassname: "fas fa-exchange-alt" }
  ],
  display: true
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Experis Academy Israel",
      logo: require("./assets/images/expereis_logo.png"),
      subHeader: "BI Developer Bootcamp",
      duration: "2025 – 2026",
      desc: "Intensive hands-on training in end-to-end BI development.",
      descBullets: [
        "SQL Server (T-SQL, complex queries, CTEs, window functions)",
        "SSIS - ETL development and data pipeline implementation",
        "Power BI - data modeling, DAX, interactive dashboards",
        "Power Query (M language) for data transformation",
        "Python (Pandas) for analysis and automation",
        "Advanced Excel for reporting and analysis"
      ]
    },
    {
      schoolName: "Tel Aviv University",
      logo: require("./assets/images/tel-aviv_logo.png"),
      subHeader: "M.A. in Social Psychology",
      duration: "2021 – 2023",
      desc: "Quantitative and behavioral research focus.",
      descBullets: [
        "Advanced Statistics and Data Analysis",
        "R Studio for statistical modeling",
        "SPSS for quantitative research",
        "Qualtrics – survey design and data collection",
        "Research Methods & Advanced Research Methodology",
        "Experimental design and behavioral data interpretation"
      ]
    },
    {
      schoolName: "The Academic College of Tel Aviv–Yaffo",
      logo: require("./assets/images/academic_logo.png"),
      subHeader: "B.A. in Behavioral Sciences",
      duration: "2017 – 2020",
      desc: "Foundation in behavioral science and research.",
      descBullets: [
        "Statistics",
        "SPSS",
        "Research Methods",
        "Advanced Research Methods",
        "Psychology and Sociology foundations"
      ]
    }
  ]
};

// Tech stack bars (optional). You can hide or keep.
const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "BI & Dashboards (Power BI)", progressPercentage: "85%" },
    { Stack: "SQL Analytics & Modeling", progressPercentage: "80%" },
    { Stack: "Python (Pandas) for Analysis", progressPercentage: "70%" },
    { Stack: "ETL (SSIS / pipelines)", progressPercentage: "60%" }
  ],
  displayCodersrank: false
};

// Work experience section (optional)
const workExperiences = {
  display: false, // Set to true later if you want to add roles
  experience: []
};

/* GitHub pinned projects section */
const openSource = {
  showGithubProfile: "false", // avoid showing empty github profile until you add link
  display: false
};

// Big Projects (your single case study lives here nicely)
const bigProjects = {
  title: "Case Study",
  subtitle: "Olist e-commerce performance analysis — category strategy & revenue drivers",
  projects: [
    {
      image: require("./assets/images/nextuLogo.webp"), // TODO: replace with your project screenshot
      projectName: "Olist E-Commerce Case Study",
      projectDesc:
        "End-to-end BI project: Python analysis + SQL modeling + Power BI dashboard + business narrative.",
      footerLink: [
        { name: "Python Code + Documentation (Datalore)", url: "" }, // TODO add later
        { name: "Presentation (Canva)", url: "" }, // TODO add later
        { name: "Power BI Dashboard", url: "" } // TODO add later
      ]
    }
  ],
  display: true
};

// Achievements (hide for now)
const achievementSection = {
  title: emoji("Highlights 🏆"),
  subtitle: "Key milestones and deliverables",
  achievementsCards: [
    {
      title: "Olist Case Study (End-to-End BI)",
      subtitle:
        "From raw e-commerce data to structured insights: modeling, dashboards, and a clear business narrative.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Project highlight",
      footerLink: [
        { name: "Case Study Assets", url: "" } // TODO optional
      ]
    }
  ],
  display: false
};

// Blogs / Talks / Podcast / Twitter (hide so it doesn’t look like a generic dev template)
const blogSection = { title: "Blogs", subtitle: "", displayMediumBlogs: "false", blogs: [], display: false };
const talkSection = { title: "Talks", subtitle: "", talks: [], display: false };
const podcastSection = { title: emoji("Podcast 🎙️"), subtitle: "", podcast: [], display: false };
const twitterDetails = { userName: "twitter", display: false };

// Resume Section (keep)
const resumeSection = {
  title: "Resume",
  subtitle: "Download my CV (PDF)",
  display: true
};

// Contact Section
const contactInfo = {
  title: emoji("Contact ☎️"),
  subtitle: "Want to collaborate or talk data? Reach out.",
  number: "", // optional
  email_address: "" // TODO: add later
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};