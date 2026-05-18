export const PORTFOLIO_DATA = {
  personal: {
    name: "Xi ZHAO",
    title: "Software Engineer",
    email: "zhx9712@gmail.com",
    phone: "+61-431-267-992",
    linkedin: "https://linkedin.com/in/xi-zhao-9404ab273",
    website: "https://xi-zhao-portfolio.vercel.app",
    resume: "/Xi_Zhao_Resume.pdf",
    description: "Master of Software Engineering graduate with expertise in React, Node.js, Python, and Java. Experienced in building scalable web applications, microservices, and distributed systems.",
  },
  education: [
    {
      institution: "University of Melbourne",
      degree: "Master of Software Engineering",
      period: "March 2021 - Dec 2023",
      location: "VIC, Australia",
    },
    {
      institution: "Chongqing University",
      degree: "Bachelor of Information and Computer Science",
      period: "Sep 2016 - June 2020",
      location: "Chongqing, China",
    },
  ],
  projects: [
    {
      title: "Motivational Modelling Workflow",
      tech: ["Python", "Docker", "React.js", "PostgreSQL", "AWS"],
      period: "March 2023 - Dec 2023",
      description: "Engineered a visual modeling platform using React.js and Python, integrating the mxGraph library to enable an interactive drag-and-drop canvas for complex goal modeling. Implemented a comprehensive dashboard with soft-delete/recovery functionality and secured via JWT-based authentication. Containerized microservices using Docker and orchestrated deployment on AWS EC2.",
      github: "#",
      demo: "#",
    },
    {
      title: "Defence Science Institute (DSI)",
      tech: ["Node.js", "Express", "MongoDB", "Vue3", "ECharts"],
      period: "July 2022 - Dec 2022",
      description: "Architected a custom Parser Layer in Node.js to normalize deeply nested JSON data from the Scopus API. Engineered interactive network visualizations using Vue3 and ECharts mapping complex relationships between authors and citations. Optimized MongoDB schemas for graph-based data storage.",
      github: "#",
      demo: "#",
    },
    {
      title: "Marketplace",
      tech: ["Java", "React.js", "JUnit", "RBAC", "REST API"],
      period: "July 2022 - Dec 2022",
      description: "Designed a Role-Based Access Control (RBAC) system for Admin, Seller, and Customer roles. Developed a high-performance search engine utilizing database indexing and dynamic SQL generation. Implemented atomic transactions for order management.",
      github: "#",
      demo: "#",
    },
    {
      title: "Shared Whiteboard Application",
      tech: ["Java", "RMI", "Multi-threading", "Swing"],
      period: "March 2021 - June 2021",
      description: "Developed a distributed concurrent application in Java allowing multiple clients to draw simultaneously on a shared canvas. Implemented multi-threading and thread synchronization to handle concurrent client requests. Utilized Java RMI for Client-Server communication.",
      github: "#",
      demo: "#",
    },
  ],
  skills: [
    "JavaScript", "Python", "Java", "HTML/CSS", "C++",
    "React", "Node.js", "Express.js", "JUnit",
    "PostgreSQL", "MongoDB",
    "AWS", "Heroku", "Docker", "CI/CD", "Git",
    "Jira", "Confluence", "Slack", "Postman"
  ],
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/xi-zhao-9404ab273" },
    { label: "GitHub", href: "https://github.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Email", href: "mailto:zhx9712@gmail.com" },
    { label: "Portfolio", href: "https://xi-zhao-portfolio.vercel.app" },
  ],
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#what-i-do" },
    { label: "Contact", href: "#contact" },
  ],
};

