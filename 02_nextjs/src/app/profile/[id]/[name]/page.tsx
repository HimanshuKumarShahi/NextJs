import Link from "next/link";
import { users } from "@/data/users";

type ProfilePageProps = {
  params: Promise<{
    id: string;
    name: string;
  }>;
};

export default async function ProfilePage({ params }: ProfilePageProps) {
  

  const { id, name } = await params;

  const UserID = Number(id);
  const username = decodeURIComponent(name);

  const user = users.find(
    (user) =>
      user.id === UserID && user.name.toLowerCase() === username.toLowerCase(),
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
