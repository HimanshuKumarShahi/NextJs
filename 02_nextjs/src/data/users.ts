export type User = {
  id: number;
  name: string;
  email: string;
  bio: string;
  company: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
};

export const users: User[] = [
    {
      id: 1,
      name: "AaravSharma",
      email: "aarav@example.com",
      bio: "Frontend developer passionate about React and modern UI design.",
      company: "Google",
      level: "Advanced",
    },
    {
      id: 101,
      name: "Himanshu",
      email: "Himanshu@example.com",
      bio: "Frontend developer passionate about React and modern UI design.",
      company: "Googleei",
      level: "Advanced",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@example.com",
      bio: "UI/UX designer who loves creating user-friendly experiences.",
      company: "Adobe",
      level: "Expert",
    },
    {
      id: 3,
      name: "Rahul Kumar",
      email: "rahul@example.com",
      bio: "Backend developer working with Node.js, Python and databases.",
      company: "Microsoft",
      level: "Intermediate",
    },
    {
      id: 4,
      name: "Ananya Singh",
      email: "ananya@example.com",
      bio: "Full-stack developer exploring Next.js and cloud technologies.",
      company: "Amazon",
      level: "Advanced",
    },
    {
      id: 5,
      name: "Rohan Gupta",
      email: "rohan@example.com",
      bio: "Computer science student learning data structures and algorithms.",
      company: "Student",
      level: "Beginner",
    },
    {
      id: 6,
      name: "Sneha Patel",
      email: "sneha@example.com",
      bio: "Data analyst interested in Python, SQL and machine learning.",
      company: "Deloitte",
      level: "Intermediate",
    },
    {
      id: 7,
      name: "Vikram Joshi",
      email: "vikram@example.com",
      bio: "DevOps engineer building scalable cloud infrastructure.",
      company: "Amazon Web Services",
      level: "Expert",
    },
    {
      id: 8,
      name: "Neha Mishra",
      email: "neha@example.com",
      bio: "Mobile app developer specializing in React Native.",
      company: "Flipkart",
      level: "Advanced",
    },
    {
      id: 9,
      name: "Arjun Mehta",
      email: "arjun@example.com",
      bio: "Cybersecurity enthusiast exploring ethical hacking and network security.",
      company: "Cisco",
      level: "Intermediate",
    },
    {
      id: 10,
      name: "Kavya Reddy",
      email: "kavya@example.com",
      bio: "Software engineer passionate about open-source contributions.",
      company: "GitHub",
      level: "Advanced",
    },
  ];