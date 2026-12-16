import Link from "next/link";

type ProfilePageProps = {
  params: Promise<{ name: string }>;
};

type User = {
  id: number;
  name: string;
  email: string;
  bio: string;
  company: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
};

export default async function ProfilePage({ params }: ProfilePageProps) {
  const users: User[] = [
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

  const pageParams = await params;
  const username = pageParams.name;

  const user = users.find(
    (user) => user.name.toLocaleLowerCase() === username.toLocaleLowerCase(),
  );

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">
        <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-2xl sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 text-4xl">
            !
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight">
            User Not Found
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Sorry, we couldn't find a user with the username
            <span className="mx-1 font-semibold text-red-400">
              "{username}"
            </span>
            . Please check the URL and try again.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/profile"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Back to Users
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800"
            >
              Go Home
            </Link>
          </div>

          <p className="mt-8 border-t border-slate-800 pt-5 text-xs text-slate-500">
            Error 404 · Page not found
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="h-36 bg-gradient-to-r bg-blue-200" />

          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-14 flex h-28 w-28 items-center justify-center rounded-2xl border-4 border-slate-900 bg-blue-500 text-4xl font-bold text-white shadow-xl">
              {user.name.charAt(0)}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Welcome, {user.name}!
                </h1>

                <p className="mt-2 text-sm text-slate-400">{user.email}</p>
              </div>

              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
                {user.level}
              </span>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-6">
              <h2 className="text-lg font-semibold">About Me</h2>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {user.bio}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Company
                </p>

                <p className="mt-2 text-lg font-semibold">{user.company}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Experience Level
                </p>

                <p className="mt-2 text-lg font-semibold">{user.level}</p>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-6">
              <Link
                href="/profile/"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                <span>←</span>
                Back to Users
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
