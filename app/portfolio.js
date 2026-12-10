export const profile = {
  name: "Sukalyan Roy",
  email: "sukalyanroy0002@gmail.com",
  github: "https://github.com/SUKALYANROY1",
  location: "Kolkata, India",
};

export const workflow = [
  {
    name: "Assignment",
    title: "Assign the inquiry",
    description: "A Kolkata travel agency receives a request for a three-day Darjeeling trip for six travelers.",
    detail: ["Lead owner", "Maya, travel agent"],
    engineering: "Tenant-scoped permissions keep the lead within the agency that received it.",
  },
  {
    name: "Follow-up",
    title: "Track the follow-up",
    description: "Maya calls the group and records their pickup point and room requirements on the lead.",
    detail: ["Call notes", "Pickup in Siliguri · Three twin rooms"],
    engineering: "The lead lifecycle keeps the team’s follow-up and updated requirements together.",
  },
  {
    name: "Quotation",
    title: "Send the quotation",
    description: "Maya prepares the itinerary and sends a quote for the hotel, transfers, and sightseeing.",
    detail: ["Quote sent", "₹48,000 total for six travelers"],
    engineering: "The itinerary and quotation modules turn the lead’s requirements into a proposal.",
  },
  {
    name: "Booking",
    title: "Confirm the booking",
    description: "The group accepts the quote, and Maya converts the lead to a confirmed booking.",
    detail: ["Booking status", "Confirmed · Three days in Darjeeling"],
    engineering: "The confirmed booking is the final state in the lead-to-booking workflow.",
  },
];

export const metrics = [
  ["258", "REST APIs developed"],
  ["15", "CRM modules built"],
  ["100", "Active CRM users"],
  ["5", "Companies served"],
];

export const travelCrm = {
    slug: "travel-crm",
    title: "Multi-tenant Travel CRM",
    type: "Full-stack engineering",
    context: "Trip and Event",
    summary: "A CRM for travel teams to manage leads, quotations, itineraries, bookings, and vendors in one place.",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    sections: [
      ["The problem", "Travel teams needed a shared workflow to take inquiries through to confirmed bookings while keeping each company’s data and permissions scoped to that tenant."],
      ["My contribution", "I developed 258 REST APIs and 15 application modules, including leads, customers, quotations, itineraries, bookings, and vendors. I implemented the lead lifecycle from assignment and follow-up through quotation and booking."],
      ["How access worked", "I implemented JWT authentication, role-based access control, and tenant-scoped permissions. I also designed PostgreSQL schemas and entity relationships and implemented database migrations."],
      ["Production usage", "The CRM served 100 active users across five companies and processed 9,977 leads monthly. I also contributed to travel microservices for authentication, users, bookings, payments, groups, chat, and notifications."],
    ],
};

// Work projects from Trip and Event and Microace Software. Shown on the
// homepage with the personal projects below; the résumé lists only those.
export const workProjects = [
  {
    slug: "travel-microservices",
    title: "Travel Microservices",
    type: "Backend engineering",
    context: "Trip and Event",
    summary: "Services for authentication, users, bookings, payments, groups, chat, and notifications behind an API gateway.",
    stack: ["Kafka", "Redis", "Prisma", "API Gateway"],
    sections: [
      ["What I worked on", "I contributed to travel microservices for authentication, users, bookings, payments, groups, chat, and notifications."],
      ["How they are built", "The services use Kafka, Redis, and Prisma, with requests routed through an API gateway."],
    ],
  },
  {
    slug: "ai-travel-tools",
    title: "AI Itinerary & Interpreter",
    type: "Generative AI",
    context: "Trip and Event",
    summary: "AI-powered itinerary generation with hotel and flight APIs, and a multilingual interpreter with real-time transcription and translated audio.",
    stack: ["Generative AI", "Hotel & flight APIs", "Transcription", "Translation"],
    sections: [
      ["Itinerary generation", "I worked on AI-powered itinerary generation and on the hotel and flight API integrations."],
      ["Multilingual interpreter", "I worked on a multilingual AI interpreter that supports real-time transcription and translated audio."],
    ],
  },
  {
    slug: "containerized-deployment",
    title: "Containerized Deployment",
    type: "DevOps",
    context: "Trip and Event",
    summary: "Containerized infrastructure that cut deployment time from 17 to 8 minutes, a 52.9% reduction.",
    stack: ["Docker", "AWS EC2", "Nginx", "Linux", "SSL/TLS"],
    sections: [
      ["The result", "Moving to containerized infrastructure reduced deployment time from 17 minutes to 8, a 52.9% reduction."],
      ["How it runs", "I deployed applications on AWS EC2 using Docker, Nginx, Linux, and SSL/TLS."],
      ["Production support", "I resolved 50 bugs and production issues involving APIs, databases, containers, application functionality, and server deployments."],
    ],
  },
  {
    slug: "loan-management",
    title: "Loan Management System",
    type: "MERN full-stack",
    context: "Microace Software · Sep 2024 – Oct 2025",
    summary: "A loan management web application I developed and maintained at Microace Software.",
    stack: ["React", "Next.js", "Node.js", "Express", "SQL", "MongoDB"],
    sections: [
      ["What I built", "I developed and maintained the loan management application using React, Next.js, Node.js, Express, SQL, and MongoDB."],
      ["Frontend and APIs", "I built responsive frontend components and REST APIs supporting authentication, authorization, CRUD operations, and business workflows."],
    ],
  },
  {
    slug: "customer-support",
    title: "Customer Support System",
    type: "MERN full-stack",
    context: "Microace Software · Sep 2024 – Oct 2025",
    summary: "A customer support web application I developed and maintained at Microace Software.",
    stack: ["React", "Next.js", "Node.js", "Express", "SQL", "MongoDB"],
    sections: [
      ["What I built", "I developed and maintained the customer support application using React, Next.js, Node.js, Express, SQL, and MongoDB."],
      ["Frontend and APIs", "I built responsive frontend components and REST APIs supporting authentication, authorization, CRUD operations, and business workflows."],
    ],
  },
  {
    slug: "hotel-management",
    title: "Hotel Management System",
    type: "MERN full-stack",
    context: "Microace Software · Sep 2024 – Oct 2025",
    summary: "A hotel management web application I developed and maintained at Microace Software.",
    stack: ["React", "Next.js", "Node.js", "Express", "SQL", "MongoDB"],
    sections: [
      ["What I built", "I developed and maintained the hotel management application using React, Next.js, Node.js, Express, SQL, and MongoDB."],
      ["Frontend and APIs", "I built responsive frontend components and REST APIs supporting authentication, authorization, CRUD operations, and business workflows."],
    ],
  },
];

export const projects = [
  {
    slug: "document-chatbot",
    title: "AI-Powered Document Chatbot",
    type: "Generative AI",
    date: "2026",
    context: "Personal project · 2026",
    summary: "A document question-answering app that retrieves relevant passages before generating an answer.",
    stack: ["Next.js", "Node.js", "Python", "LangChain", "Vector search"],
    sections: [
      ["The problem", "Finding a specific answer in a document can take longer than asking the question. I built an application that lets people query document content in natural language."],
      ["My contribution", "I built the document question-answering application using Next.js, Node.js, Python, and LangChain, with embeddings, a vector database, and a language model."],
      ["How retrieval worked", "The document content is indexed for semantic search. When someone asks a question, the application finds related passages and passes them to the model as context for its answer."],
    ],
  },
  {
    slug: "digital-voting-system",
    title: "Digital Voting System",
    type: "Web & Android development",
    date: "2022–2023",
    context: "Personal project · 2022–2023",
    summary: "Web and Android voting applications with authentication and a controlled voting workflow.",
    stack: ["React", "Node.js", "Java", "Android Studio"],
    sections: [
      ["What I built", "I built web and Android applications for digital voting, with authentication and a controlled workflow for casting a vote."],
      ["Technology", "I used React and Node.js for the web application and Java in Android Studio for the Android application."],
    ],
  },
];

export const experiences = [
  {
    title: "Full Stack Developer & DevOps Engineer",
    company: "Trip and Event",
    initials: "TE",
    date: "Nov 2025 – Present · Kolkata",
    points: [
      "Developed a multi-tenant Travel CRM with Next.js, NestJS, and PostgreSQL, serving 100 active users across five companies.",
      "Designed and developed 258 REST APIs and 15 modules, including leads, customers, quotations, itineraries, bookings, and vendors.",
      "Implemented lead lifecycle workflows for 9,977 leads a month, plus JWT authentication, RBAC, tenant-scoped permissions, schemas, and migrations.",
      "Contributed to travel microservices for authentication, bookings, payments, groups, chat, and notifications using Kafka, Redis, Prisma, and an API gateway.",
      "Worked on AI itinerary generation, hotel and flight API integrations, and a multilingual AI interpreter with real-time transcription and translated audio.",
      "Cut deployment time from 17 to 8 minutes (52.9%) with containers, deploying to AWS EC2 with Docker, Nginx, Linux, and SSL/TLS, and resolved 50 bugs and production issues.",
    ],
  },
  {
    title: "MERN Full Stack Developer",
    company: "Microace Software",
    initials: "MS",
    date: "Sep 2024 – Oct 2025 · Kolkata",
    points: [
      "Developed and maintained three web applications — Loan Management, Customer Support, and Hotel Management — using React, Next.js, Node.js, Express, SQL, and MongoDB.",
      "Built responsive frontend components and REST APIs for authentication, authorization, CRUD operations, and business workflows.",
      "Developed the company website with Next.js and contributed to testing, debugging, and Git-based collaboration.",
    ],
  },
];

export const technologies = [
  { name: "JavaScript", icon: "/tech/javascript.png" },
  { name: "TypeScript", icon: "/tech/typescript.png" },
  { name: "React", icon: "/tech/reactjs.png" },
  { name: "Next.js", icon: "/tech/nextjs.png" },
  { name: "Node.js", icon: "/tech/nodejs.png" },
  { name: "NestJS", icon: "/tech/nestjs.png" },
  { name: "PostgreSQL", icon: "/tech/postgresql.png" },
  { name: "MongoDB", icon: "/tech/mongodb.png" },
  { name: "Redis", icon: "/tech/redis.png" },
  { name: "Kafka", icon: "/tech/kafka.png" },
  { name: "Python", icon: "/tech/python.png" },
  { name: "AWS", icon: "/tech/aws.png" },
  { name: "Docker", icon: "/tech/docker.png" },
  { name: "Nginx", icon: "/tech/nginx.png" },
  { name: "Linux", icon: "/tech/linux.png" },
];

export const skills = [
  ["Programming", "JavaScript, TypeScript, Python, C++, C, Java, SQL"],
  ["Frontend", "React, Next.js, React Native, HTML5, CSS3, Tailwind CSS, Bootstrap"],
  ["Backend", "Node.js, NestJS, Express.js, REST APIs, WebSocket, Microservices, Kafka"],
  ["Databases & ORMs", "PostgreSQL, MongoDB, Redis, vector databases, TypeORM, Prisma"],
  ["AI & LLMs", "Generative AI, RAG, LangChain, LlamaIndex, embeddings, semantic search, prompt engineering, OpenAI API, Gemini API, Claude API"],
  ["Cloud & DevOps", "AWS EC2, AWS S3, AWS IAM, Docker, Docker Compose, Nginx, Linux, Jenkins, CI/CD, PM2, SSL/TLS"],
  ["Tools & Concepts", "Git, GitHub, Postman, JWT, RBAC, API Gateway, data structures and algorithms, OOP, DBMS, system design"],
];

// Every project on the homepage, in display order.
export const allProjects = [travelCrm, projects[0], ...workProjects, projects[1]];
