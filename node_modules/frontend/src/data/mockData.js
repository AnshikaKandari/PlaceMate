// Generate mock internships (150 total)
const generateInternships = () => {
  const companies = [
    "Google", "Microsoft", "Apple", "Amazon", "Meta", "Netflix", "Uber",
    "Tesla", "Adobe", "Salesforce", "IBM", "Intel", "Oracle", "Cisco",
    "Nvidia", "AMD", "Qualcomm", "Broadcom", "VMware", "Splunk"
  ];
  
  const roles = [
    "Software Engineer", "Data Scientist", "Product Manager", 
    "UX Designer", "DevOps Engineer", "Machine Learning", "Frontend Developer",
    "Backend Developer", "Full Stack Developer", "QA Engineer"
  ];

  const internships = [];
  let id = 1;
  
  for (let i = 0; i < 150; i++) {
    const company = companies[i % companies.length];
    const role = roles[i % roles.length];
    
    internships.push({
      id: id++,
      title: `${role} Intern`,
      company: company,
      type: "internship",
      location: `${["San Francisco", "New York", "Seattle", "Bangalore", "London"][i % 5]}, ${["CA", "NY", "WA", "India", "UK"][i % 5]}`,
      duration: "3-6 months",
      description: `Join ${company}'s internship program and gain hands-on experience in ${role.toLowerCase()}. Work with industry experts and cutting-edge technologies.`,
      requirements: ["Python/JavaScript", "Problem Solving", "Communication"],
      deadline: new Date(2025, 11 + Math.floor(i / 50), 1 + (i % 28)).toISOString().split('T')[0],
      posted: new Date(2025, 10, 1 + (i % 30)).toISOString().split('T')[0],
      salary: `₹${15000 + (i % 10) * 2000}/month`,
      remote: i % 2 === 0,
      trending: i < 5,
      applicants: Math.floor(Math.random() * 5000),
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
    });
  }
  return internships;
};

// Generate mock hackathons (45 total)
const generateHackathons = () => {
  const hackathons = [];
  let id = 1000;
  
  for (let i = 0; i < 45; i++) {
    hackathons.push({
      id: id++,
      title: `TechFest ${2025 + Math.floor(i / 15)}`,
      company: `Hackathon ${i + 1}`,
      type: "hackathon",
      location: `${["San Francisco", "New York", "Bangalore", "Toronto", "Berlin"][i % 5]}`,
      duration: "24-48 hours",
      description: `Build innovative solutions and compete with talented developers. Win prizes, network, and showcase your skills.`,
      requirements: ["Any Language", "Teamwork", "Creativity"],
      deadline: new Date(2025, 11, 1 + (i % 30)).toISOString().split('T')[0],
      posted: new Date(2025, 10, 15 - (i % 15)).toISOString().split('T')[0],
      salary: "Free to attend",
      remote: i % 3 === 0,
      trending: i < 3,
      participants: Math.floor(Math.random() * 2000) + 100,
      image: "https://images.pexels.com/photos/8370608/pexels-photo-8370608.jpeg?auto=compress&cs=tinysrgb&w=800",
    });
  }
  return hackathons;
};

// Generate mock courses (230 total)
const generateCourses = () => {
  const courses = [];
  let id = 2000;
  
  const platforms = ["Coursera", "Udemy", "edX", "LinkedIn Learning", "Pluralsight"];
  const topics = [
    "Python", "JavaScript", "React", "Node.js", "AWS", "Docker", "Kubernetes",
    "Machine Learning", "Data Science", "Web Development", "Mobile Development",
    "Cloud Computing", "DevOps", "Cybersecurity", "AI/ML", "Blockchain"
  ];
  
  for (let i = 0; i < 230; i++) {
    const topic = topics[i % topics.length];
    const platform = platforms[i % platforms.length];
    
    courses.push({
      id: id++,
      title: `${topic} Mastery Course`,
      company: platform,
      type: "course",
      location: "Online",
      duration: `${4 + (i % 12)} weeks`,
      description: `Learn ${topic} from industry experts. Complete hands-on projects and build a portfolio.`,
      requirements: ["Basic Programming", "Dedication"],
      deadline: new Date(2026, 0, 1).toISOString().split('T')[0],
      posted: new Date(2025, 10, 1 + (i % 30)).toISOString().split('T')[0],
      salary: `$${49 + (i % 50)}`,
      remote: true,
      trending: i < 5,
      enrolled: Math.floor(Math.random() * 50000) + 1000,
      image: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800",
    });
  }
  return courses;
};

export const mockOpportunities = [
  ...generateInternships(),
  ...generateHackathons(),
  ...generateCourses(),
  {
    id: 1,
    title: "Software Engineer - Backend",
    company: "Amazon",
    type: "job",
    location: "Seattle, WA / Remote",
    duration: "Full-time",
    description:
      "Build scalable cloud infrastructure and backend systems serving millions of AWS customers. Work with cutting-edge technologies in a fast-paced environment.",
    requirements: ["Java/Python/C++", "AWS", "Distributed Systems", "REST APIs"],
    deadline: "2025-12-31",
    posted: "2025-11-14",
    salary: "$180,000-$220,000/year",
    remote: true,
    trending: true,
    applicants: 4200,
    image:
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    title: "Machine Learning Engineer",
    company: "Google",
    type: "job",
    location: "Mountain View, CA / Remote",
    duration: "Full-time",
    description:
      "Develop and deploy ML models that impact billions of users. Work with TensorFlow, PyTorch, and Google's proprietary ML frameworks.",
    requirements: ["Python", "Machine Learning", "TensorFlow/PyTorch", "SQL"],
    deadline: "2025-12-20",
    posted: "2025-11-15",
    salary: "$190,000-$250,000/year",
    remote: true,
    trending: true,
    applicants: 3850,
    image:
      "https://images.pexels.com/photos/8846388/pexels-photo-8846388.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    title: "Full Stack Web Developer",
    company: "Microsoft",
    type: "job",
    location: "Redmond, WA / New York",
    duration: "Full-time",
    description:
      "Build next-generation cloud products and services. Contribute to Azure, Office 365, and other flagship Microsoft products.",
    requirements: ["React/Vue", "Node.js/.NET", "TypeScript", "Cloud Technologies"],
    deadline: "2026-01-15",
    posted: "2025-11-12",
    salary: "$160,000-$210,000/year",
    remote: true,
    trending: true,
    applicants: 2950,
    image:
      "https://images.pexels.com/photos/8370608/pexels-photo-8370608.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 4,
    title: "Product Engineer",
    company: "Meta",
    type: "job",
    location: "Menlo Park, CA / London",
    duration: "Full-time",
    description:
      "Shape the future of social media and metaverse. Work on billions of users and cutting-edge AR/VR technologies.",
    requirements: ["React Native", "JavaScript", "System Design", "C++"],
    deadline: "2025-12-10",
    posted: "2025-11-13",
    salary: "$200,000-$280,000/year",
    remote: true,
    trending: true,
    applicants: 5200,
    image:
      "https://images.pexels.com/photos/8567532/pexels-photo-8567532.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 5,
    title: "Platform Engineer",
    company: "Apple",
    type: "job",
    location: "Cupertino, CA",
    duration: "Full-time",
    description:
      "Build infrastructure and tools for iOS, macOS, and watchOS development. Work on world-class hardware and software integration.",
    requirements: ["Swift", "Objective-C", "UNIX/Linux", "Performance Optimization"],
    deadline: "2025-12-25",
    posted: "2025-11-11",
    salary: "$170,000-$240,000/year",
    remote: false,
    trending: true,
    applicants: 2100,
    image:
      "https://images.pexels.com/photos/8370599/pexels-photo-8370599.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 6,
    title: "Cloud Solutions Architect",
    company: "Accenture",
    type: "job",
    location: "New York / Chicago / Remote",
    duration: "Full-time",
    description:
      "Design enterprise cloud solutions for Fortune 500 clients. Lead digital transformation initiatives across industries.",
    requirements: ["AWS/Azure/GCP", "Enterprise Architecture", "Project Management"],
    deadline: "2025-12-05",
    posted: "2025-11-14",
    salary: "$140,000-$180,000/year",
    remote: true,
    trending: true,
    applicants: 1850,
    image:
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 7,
    title: "Software Development Engineer",
    company: "Goldman Sachs",
    type: "job",
    location: "New York / London / Remote",
    duration: "Full-time",
    description:
      "Build high-frequency trading systems and financial platforms. Work with real-time data processing and ultra-low latency systems.",
    requirements: ["Java/C++/Python", "Finance Knowledge", "Algorithms", "Systems Design"],
    deadline: "2026-01-10",
    posted: "2025-11-15",
    salary: "$200,000-$300,000/year",
    remote: true,
    trending: true,
    applicants: 1250,
    image:
      "https://images.pexels.com/photos/8566852/pexels-photo-8566852.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 8,
    title: "Data Scientist",
    company: "Netflix",
    type: "job",
    location: "Los Gatos, CA / Remote",
    duration: "Full-time",
    description:
      "Build recommendation algorithms that drive content discovery for 260 million members. Work with petabyte-scale datasets.",
    requirements: ["Python", "Machine Learning", "Big Data", "Statistics"],
    deadline: "2025-12-15",
    posted: "2025-11-12",
    salary: "$180,000-$240,000/year",
    remote: true,
    trending: true,
    applicants: 3100,
    image:
      "https://images.pexels.com/photos/8846388/pexels-photo-8846388.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 9,
    title: "Senior Software Engineer",
    company: "Infosys",
    type: "job",
    location: "Bangalore, India / Global",
    duration: "Full-time",
    description:
      "Lead software development projects for multinational clients. Build enterprise solutions and manage teams across geographies.",
    requirements: ["Java/.NET", "Project Leadership", "Enterprise Solutions", "Agile"],
    deadline: "2025-12-31",
    posted: "2025-11-15",
    salary: "₹20-30 LPA",
    remote: true,
    trending: true,
    applicants: 4500,
    image:
      "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 10,
    title: "Java Developer Intern",
    company: "Infosys",
    type: "internship",
    location: "Bangalore, India",
    duration: "6 months",
    description:
      "Join Infosys' global software development team. Work on enterprise-level applications serving Fortune 500 companies.",
    requirements: ["Java", "Spring Boot", "SQL", "Problem Solving"],
    deadline: "2025-12-31",
    posted: "2025-11-14",
    salary: "₹25,000/month",
    remote: false,
    trending: true,
    applicants: 3200,
    image:
      "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 11,
    title: "Frontend Engineer - React",
    company: "Uber",
    type: "job",
    location: "San Francisco, CA / Remote",
    duration: "Full-time",
    description:
      "Build user-facing platforms for millions of Uber users worldwide. Create responsive and performant React applications.",
    requirements: ["React", "JavaScript/TypeScript", "CSS", "Web Performance"],
    deadline: "2025-12-20",
    posted: "2025-11-13",
    salary: "$170,000-$220,000/year",
    remote: true,
    trending: true,
    applicants: 2850,
    image:
      "https://images.pexels.com/photos/8370608/pexels-photo-8370608.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 12,
    title: "Cybersecurity Engineer",
    company: "JPMorgan Chase",
    type: "job",
    location: "New York / Jersey City / Remote",
    duration: "Full-time",
    description:
      "Protect financial systems and customer data. Build security infrastructure for one of the world's largest financial institutions.",
    requirements: ["Security", "Linux/Windows", "Network Security", "Compliance"],
    deadline: "2026-01-05",
    posted: "2025-11-11",
    salary: "$160,000-$220,000/year",
    remote: true,
    trending: true,
    applicants: 1680,
    image:
      "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export const categories = [
  {
    name: "Internships",
    count: 150,
    icon: "💼",
    color: "bg-blue-100 text-blue-800",
  },
  {
    name: "Hackathons",
    count: 45,
    icon: "🚀",
    color: "bg-purple-100 text-purple-800",
  },
  {
    name: "Courses",
    count: 230,
    icon: "📚",
    color: "bg-green-100 text-green-800",
  },
];
