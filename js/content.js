/*
  ALL SITE CONTENT LIVES HERE.

  To add something to the timeline:
  1. Put its pictures in images/
  2. Copy one { ... } block in `items` below and edit it

  slug       used in the link: project.html?p=slug
  kind       "project" | "activity" | "award" | "education"
  dateLabel  the date people see
  sortDate   only for ordering (newest first), never shown
  months     months of `plannerYear` to write it on in the front-page planner,
             e.g. [1, 2] for Jan and Feb. Leave out if the month is not confirmed.
  shortTitle optional shorter name for the planner
  hasPage    true = the timeline entry opens a project page
  images     the first one is the main picture. w and h (pixel size) are optional.
  sections   heading + any of: body, steps [{ name, note }], bullets [], after
*/
const CONTENT = {
  plannerYear: 2026,

  person: {
    name: "Thanita Thitakan",
    headline: "AI projects, from a chatbot to a computer vision app",
    study: "Year 2, Digital Science and Technology, Faculty of ICT, Mahidol University",
    about: "I build AI projects around everyday problems: recording habits without opening an app, staying focused while studying, and keeping track of internship deadlines. I decide what the product should do, then test it and fix what goes wrong.",
    email: "thanita.thitakan@gmail.com",
    links: [
      { label: "GitHub", url: "https://github.com/gusthanita" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/thanita-thitakan" }
    ],
    facts: [
      { label: "Degree", value: "Bachelor of Science in Digital Science and Technology, Faculty of Information and Communication Technology (ICT), Mahidol University, 2025 – Present" },
      { label: "GPAX", value: "4.00/4.00 (Year 1)" },
      { label: "Scholarship", value: "Merit Scholarship" },
      { label: "Languages", value: "Thai (native), English (MU-ELT 126/150)" },
      { label: "Relevant courses", value: "Advanced Programming (Java OOP), Data Structures and Algorithms, Database Systems, Computer Networks and Lab, Web Technologies, Software Engineering" },
      { label: "Next semester", value: "Machine Learning, IoT, Computer and Communication Security, Mobile Application Development" }
    ],
    skills: [
      { label: "AI", value: "Generative AI, AI agents, prompt engineering, Gemini API, YOLO, MediaPipe" },
      { label: "Web and backend", value: "TypeScript, JavaScript, Next.js, React, REST APIs, webhooks, SQL (PostgreSQL, MySQL), Supabase, Git" },
      { label: "Programming", value: "Python, Java (coursework)" },
      { label: "Devices and networking", value: "ESP32, Blynk, TCP/IP" },
      { label: "People", value: "Pitching, leading teams, hosting events as MC" }
    ]
  },

  items: [
    {
      slug: "internship-tracker",
      kind: "project",
      title: "Internship Tracker",
      dateLabel: "Dec 2026",
      sortDate: "2026-12",
      months: [12],
      summary: "A two-agent AI workflow that collects internship roles into one page",
      hasPage: true,
      role: "Workflow designer",
      tech: ["OpenBot", "CSV/JSON"],
      links: [],
      images: [
        { src: "images/tracker-dashboard.jpg", w: 1600, h: 1125, alt: "Dashboard titled Tech internships in Thailand, with role counts, search, filters and role cards", caption: "The finished page. The main tab lists 89 roles; 2 more, open only to Year 3–4 students, are in the second tab." },
        { src: "images/tracker-agents.jpg", w: 1379, h: 450, alt: "Agent messages: 22 new internships were added, two problems were found and fixed, and the dashboard was rebuilt", caption: "Scout reports 22 new roles; Ulider checks the data, fixes two problems it found and rebuilds the dashboard." }
      ],
      sections: [
        { heading: "Why I made it", body: "Internship details were spread over many company pages, each with its own deadline and required documents. I designed a workflow of two AI agents to collect them into one tracker." },
        { heading: "How the agents pass work", steps: [
          { name: "Scout", note: "finds open roles and adds their details" },
          { name: "CSV/JSON file", note: "shared handoff between the agents" },
          { name: "Ulider", note: "checks the data, then builds and tests the page" }
        ] },
        { heading: "What I did", bullets: ["Gave each agent its own role", "Wrote the rules for passing work between them"] },
        { heading: "Problem and fix", body: "Long messages between agents overloaded their context. I moved the data into CSV and JSON files that each agent reads." },
        { heading: "Result", body: "A searchable tracker of 91 roles at 13 companies, with filters for company, work mode and role type." }
      ]
    },
    {
      slug: "lifeflow",
      kind: "project",
      title: "LifeFlow",
      dateLabel: "Sep 2026 – Present",
      sortDate: "2026-09",
      months: [9, 10, 11, 12],
      summary: "A Thai LINE chatbot that updates a personal productivity web app",
      hasPage: true,
      role: "Developer, personal project",
      tech: ["Next.js", "TypeScript", "Supabase (PostgreSQL)", "Gemini API", "LINE Messaging API", "Vercel"],
      links: [{ label: "Code", url: "https://github.com/gusthanita/LifeFlow" }],
      images: [
        { src: "images/lifeflow-line-chat.jpg", w: 1282, h: 358, alt: "LINE chat in Thai: one message asks for a new habit, and the bot replies that it was created and checked in", caption: "“Create a Body Skincare habit with this emoji, light pink, and I already did it today.” The bot creates it and checks it in." },
        { src: "images/lifeflow-habits-web.jpg", w: 1600, h: 876, alt: "LifeFlow habit tracker web page with a weekly grid; Body Skincare is checked for Monday 28", caption: "The habit page in the web app, with Body Skincare checked in." }
      ],
      sections: [
        { heading: "Why I made it", body: "I wanted to record habits and plans while I was out without opening the web app. Now I type a normal Thai message in LINE and the bot updates the app for me." },
        { heading: "How one message travels", steps: [
          { name: "LINE", note: "Thai message" },
          { name: "Webhook", note: "checks signature and owner" },
          { name: "Gemini", note: "picks from a fixed set of commands" },
          { name: "Code", note: "validates the command" },
          { name: "Supabase", note: "saves, then the bot replies" }
        ], after: "The model never writes SQL or touches the database. If a message is unclear, the bot asks back. It has no delete command." },
        { heading: "What I did", bullets: [
          "Defined the problem, features and limits",
          "Wrote 10 of the 31 test messages with their expected results",
          "Set up LINE, Supabase and Vercel",
          "Use it daily; found a bug where finished items were added again, and fixed it by giving the model the current open items"
        ] },
        { heading: "Backend and database", bullets: [
          "PostgreSQL on Supabase with 13 tables, such as habits, tasks and homework",
          "Row-level security on every table, so a signed-in user reaches only their own rows",
          "Server functions check who is signed in before saving or deleting"
        ] },
        { heading: "Result", body: "31 of 31 Thai test messages led to the right command in the latest run (28 Dec 2026). The set is small, so this is a regression check and not an estimate of real-world accuracy." }
      ]
    },
    {
      slug: "open-house-2026",
      kind: "activity",
      title: "Deputy Head of Activities Team, MUICT Open House 2026",
      shortTitle: "Open House",
      dateLabel: "Aug – Sep 2026",
      sortDate: "2026-08",
      months: [8, 9],
      summary: "Helped lead and brief a 28-student team running interactive booths at a 2-day event with about 4,400 visitors.",
      hasPage: false
    },
    {
      slug: "learning-assistant",
      kind: "activity",
      title: "Learning Assistant, English Preparatory Course (ITLG001)",
      shortTitle: "English course assistant",
      dateLabel: "Jul 2026",
      sortDate: "2026-07",
      months: [7],
      summary: "Supported the instructor in an intensive summer English course for incoming ICT students.",
      hasPage: false
    },
    {
      slug: "welcome-freshy-2026",
      kind: "activity",
      title: "Head of Recreation Team and MC, Welcome Freshy 2026",
      shortTitle: "Welcome Freshy",
      dateLabel: "Jun – Aug 2026",
      sortDate: "2026-06",
      months: [6, 7, 8],
      summary: "Led a 20-student team that planned and ran orientation activities for about 290 first-year students, and was main-stage MC.",
      hasPage: false
    },
    {
      slug: "lunaria-cafe",
      kind: "project",
      title: "Lunaria Cafe",
      dateLabel: "2026",
      sortDate: "2026-05",
      summary: "A study-focus web app that notices when you pick up your phone",
      hasPage: true,
      award: "Honorable Mention, National Software Contest (NSC 2026)",
      awardNote: "One of 6 national finalist teams in its category",
      role: "Idea owner, AI prototype and presenter",
      team: "Team of 3",
      tech: ["Python", "OpenCV", "YOLO", "MediaPipe", "ONNX Runtime Web", "React"],
      links: [
        { label: "Demo", url: "https://lunaria-cafe.vercel.app", note: "guest mode, no sign-up" },
        { label: "Code", url: "https://github.com/Shad0wzzPudding/Lunaria-Cafe", note: "team repository" }
      ],
      images: [
        { src: "images/lunaria-phone-detection.jpg", w: 1600, h: 908, alt: "Lunaria Cafe during a focus session: the webcam view boxes a phone at 63% and a Phone detected warning is shown", caption: "The browser version during a live test: it finds the phone (63% confidence), marks me as distracted and shows a warning." },
        { src: "images/lunaria-cafe-interior.jpg", w: 1600, h: 900, alt: "Illustration of a warm wooden cafe with an open book, a coffee cup and hanging flowers", caption: "Cafe interior artwork used in the app, team asset." }
      ],
      sections: [
        { heading: "What it is", body: "Students look after a small virtual cafe while they study. The webcam checks whether they are facing the screen and whether a phone is in view, and the cafe reacts to their focus." },
        { heading: "From prototype to browser", steps: [
          { name: "Python prototype, by me", note: "MediaPipe for face and eyes, YOLOv8n for phones, on the user's computer" },
          { name: "Browser prototype, by me", note: "YOLOv8n in a web worker with ONNX Runtime Web" },
          { name: "Final version, by the team", note: "YOLO26n and tiered confidence thresholds" }
        ], after: "In the browser, there is no Python server to install and camera frames stay on the user's device." },
        { heading: "What I did", bullets: [
          "Proposed the concept",
          "Built the first AI camera in Python: it spots a phone or eyes turned away from the screen, updates a focus score and shows an alert",
          "Prototyped phone detection for the browser",
          "Tested it on a live webcam and reported false positives",
          "Wrote the pitch script, edited the demo video and presented"
        ] },
        { heading: "Problem", body: "Early versions mistook objects such as an air-conditioner remote or a mouse for a phone." },
        { heading: "Fix: threshold tuning", body: "I raised an early version's confidence threshold from 0.45 to 0.55. The team then tuned the levels further, counted an object only when “phone” was the model's top guess, and waited for repeated detections before a warning." },
        { heading: "Credit", body: "My teammates did most of the later web app development." }
      ]
    },
    {
      slug: "letter-to-you",
      kind: "project",
      title: "Letter to You",
      dateLabel: "Apr 2026",
      sortDate: "2026-04",
      months: [4],
      summary: "An interactive Thai story for quiet self-reflection, made for a General Education course. I was the web developer.",
      hasPage: false,
      links: [
        { label: "Demo", url: "https://letter-to-you-cyan.vercel.app" },
        { label: "Code", url: "https://github.com/gusthanita/letter-to-you" }
      ]
    },
    {
      slug: "wheelcare",
      kind: "project",
      title: "WheelCARE",
      dateLabel: "Jan – Feb 2026",
      sortDate: "2026-01",
      months: [1, 2],
      summary: "A small-scale prototype of a smart hospital wheelchair",
      hasPage: true,
      award: "First Runner-Up, Healthcare IoT Challenge, ICT CUP 2025",
      role: "Hardware and device code",
      team: "Team of 3",
      tech: ["ESP32", "IR and ultrasonic sensors", "RFID", "Blynk"],
      links: [{ label: "Code", url: "https://github.com/gusthanita/WheelCARE" }],
      images: [
        { src: "images/wheelcare-prototype.jpg", w: 1600, h: 1200, alt: "The WheelCARE robot car: a breadboard, jumper wires, ultrasonic and line sensors on a chassis with yellow wheels", caption: "The robot car we used to show the idea." },
        { src: "images/wheelcare-line-track.jpg", w: 1567, h: 1045, alt: "The robot car on a black line track beside a paper label that says Counter", caption: "On the line track, near the Counter stop." },
        { src: "images/wheelcare-blynk-app.jpg", w: 555, h: 1200, alt: "WheelCARE phone app with Auto and Manual modes, a destination menu, a joystick and an emergency switch", caption: "Blynk control app: mode, destination, joystick and emergency stop." }
      ],
      sections: [
        { heading: "What it is", body: "The idea is a wheelchair that takes a patient to a chosen point in the hospital, so staff have fewer trips to make. We showed it with a robot car on a budget of about 500 THB." },
        { heading: "How it is connected", steps: [
          { name: "Sensors", note: "line, distance, RFID" },
          { name: "ESP32", note: "reads sensors and drives the motors" },
          { name: "Blynk cloud", note: "status and commands over Wi-Fi" },
          { name: "Phone app", note: "control and monitoring" }
        ] },
        { heading: "What I did", bullets: ["Assembled the car and did the wiring", "Developed the device code", "Set up the Blynk backend", "Wrote the pitch script"] },
        { heading: "Limits", body: "It stops for an obstacle closer than 30 cm but does not steer around it, and only in Auto mode. The route logic is written for the competition map." }
      ]
    },
    {
      slug: "mahidol",
      kind: "education",
      title: "B.Sc. Digital Science and Technology, Mahidol University",
      dateLabel: "2025 – Present",
      sortDate: "2025-08",
      summary: "GPAX 4.00/4.00 in Year 1, with a Merit Scholarship.",
      hasPage: false
    }
  ],

  // Things from 2026 whose month is not confirmed, so they stay off the line.
  alsoHeading: "Also in 2026",
  also: [
    { title: "First Solver on 2 problems", note: "ICTPC26 programming contest" },
    { title: "Mentor, ICT Summer Camp", note: "Mentored a team that won first place in the camp hackathon" },
    { title: "Club Advisory Committee, ICT Student Association", note: "2026 – Present. Coordinate with 10 student clubs and manage club documents" },
    { title: "MC, DST Program Orientation", note: "Hosted the Faculty of ICT's orientation for new students in the program" },
    { title: "Vault.re", note: "A resell store built by a team for the Web Technologies course. I worked on the frontend of the admin side" }
  ]
};
