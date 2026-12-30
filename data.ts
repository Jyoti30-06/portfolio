// Edit your content here.
export const profile = { email: "jyotibug16@gmail.com", github: "https://github.com/Jyoti30-06", linkedin: "https://linkedin.com/in/jyoti-kumari", resume: "/Jyoti_Kumari_Resume_Updated.pdf" };
export const roles = ["Software Developer", "Flutter Developer", "Computer Science Engineer", "Application Developer", "Problem Solver"];

export const skills: Record<string, [string, string?][]> = {
  "Programming languages": [["C","c"],["C++","cplusplus"],["JavaScript","javascript"],["Python","python"],["Dart","dart"]],
  "Web technologies": [["HTML5","html5"],["CSS3","css3"],["JavaScript","javascript"],["DOM Manipulation"],["Responsive UI Design"]],
  Databases: [["MySQL","mysql"],["PostgreSQL","postgresql"],["SQLite","sqlite"],["Firebase","firebase"]],
  "Application development": [["Flutter","flutter"],["React Native","react"],["REST API Integration"],["Firebase","firebase"]],
  "Tools and platforms": [["Git","git"],["GitHub","github"],["VS Code","vscode"],["Jupyter Notebook","jupyter"],["Arduino","arduino"],["Raspberry Pi","raspberrypi"]],
  "Data and business intelligence": [["Power BI"],["MS Excel"],["Dashboard Development"],["Data Visualization"]],
};

export const experience = [
  { role: "Flutter Developer Intern", org: "Ranjan Technovate Private Limited", date: "June 2026 – July 2026, West Champaran, Bihar", points: ["Collaborated with a development team to build and support cross-platform mobile applications using Flutter and Dart.","Integrated RESTful APIs and Firebase services.","Debugged and tested application features to improve reliability and performance.","Designed and optimized responsive user interfaces.","Used Git and GitHub for collaborative development and issue tracking."] },
  { role: "IoT Lab Trainee", org: "Panipat Institute of Engineering & Technology (PIET)", date: "August 2023 – August 2024, Panipat, Haryana", points: ["Diagnosed hardware-software integration issues in embedded systems and IoT prototypes.","Worked with Arduino and Raspberry Pi.","Tested and debugged temperature, motion and webcam-based sensor systems.","Worked on real-time data collection.","Documented technical findings and troubleshooting steps."] },
];

// Add `repo` / `live` URLs to show the buttons. Replace placeholder text with real details.
export type Project = { title: string; text: string[]; tech: string[]; art: "park"|"learn"|"safe"; repo?: string; live?: string };
export const projects: Project[] = [
  { title: "SmartPark AI – Smart Parking System", art: "park", tech: ["Flutter","Dart","Firebase","Google Maps","Razorpay"], text: ["Developed a smart parking application to discover nearby parking locations and check availability.","Integrated Google Maps.","Implemented Firebase authentication and Cloud Firestore.","Worked on real-time parking data, booking management, QR-code verification, payment integration and booking history."] },
  { title: "Skillora – Learning Platform", art: "learn", tech: ["React Native","TypeScript","Firebase"], text: ["Developed a digital learning platform for an organized and accessible learning experience.","Worked on the application interface and learning-platform workflow.","Focused on making educational resources easier to access."] },
  { title: "Raksha – Women Safety App", art: "safe", tech: ["Flutter","Firebase","Dart"], text: ["Developed and tested mobile application features for women's safety.","Worked on real-time location-sharing functionality.","Implemented and validated emergency-contact notification features.","Debugged integration issues during testing."] },
];

export const achievements: [string, string][] = [
  ["Certificate of Participation – HackWars Hackathon","Participated in a national-level hackathon developing technical solutions."],
  ["Python Developer Internship – AlFido Tech","August 2025"],
  ["Web Development Internship – Techyvibe Technology","Developed foundational skills in HTML, CSS and web application development."],
  ["Power BI Micro Course – Skill Course","March 2026. Learned data visualization, dashboard creation and analysis."],
];
