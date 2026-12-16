import UsersFilter from "@/components/usersfilter";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: {
    name: string;
  };
};

async function getUsers(): Promise<User[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

export default async function PythonPage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-3xl space-y-10">
        <header className="space-y-3 text-center">
          <span
            className="inline-block rounded-full
            bg-blue-500/10 px-4 py-1 text-sm
            font-medium text-blue-400"
          >
            USER DIRECTORY
          </span>

          <h1
            className="text-3xl font-bold tracking-tight
            sm:text-4xl"
          >
            Find Your People
          </h1>

          <p className="text-slate-400">
            Search and explore users from our directory.
          </p>
        </header>

        <UsersFilter users={users} />
      </div>
    </main>
  );
}
