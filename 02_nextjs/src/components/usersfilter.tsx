"use client";

import { useMemo, useState, useDeferredValue } from "react";

type User = {
  id: number;
  name: string;
  username: string;
  email?: string;
  company?: {
    name: string;
  };
};

export default function UsersFilter({ users }: { users: User[] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const deferredSearch = useDeferredValue(searchTerm);

  const filteredUsers = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();

    if (!query) return users;

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.username.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query),
    );
  }, [users, deferredSearch]);

  return (
    <section className="w-full space-y-6">
      <div className="relative">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name, username or email..."
          aria-label="Search users"
          className="w-full rounded-xl border border-slate-700
          bg-slate-900 px-5 py-4 text-white outline-none
          placeholder:text-slate-500
          transition focus:border-blue-500 focus:ring-2
          focus:ring-blue-500/20"
        />

        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="absolute right-4 top-1/2
            -translate-y-1/2 text-sm text-blue-400
            hover:text-blue-300"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex items-center justify-between text-sm">
        <p className="text-slate-400">
          Showing{" "}
          <span className="font-semibold text-white">
            {filteredUsers.length}
          </span>{" "}
          of {users.length} users
        </p>

        {searchTerm !== deferredSearch && (
          <span className="text-blue-400">Updating results...</span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filteredUsers.map((user) => (
          <article
            key={user.id}
            className="group rounded-xl border border-slate-800
            bg-slate-900 p-5 transition duration-200
            hover:-translate-y-1 hover:border-blue-500/50
            hover:bg-slate-800"
          >
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center
                justify-center rounded-full bg-blue-500/10
                text-lg font-bold text-blue-400"
              >
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <h2 className="truncate font-semibold text-white">
                  {user.name}
                </h2>

                <p className="truncate text-sm text-slate-400">
                  @{user.username}
                </p>
              </div>
            </div>

            {user.email && (
              <p className="mt-4 truncate text-sm text-slate-400">
                {user.email}
              </p>
            )}

            {user.company?.name && (
              <p className="mt-2 truncate text-xs text-slate-500">
                {user.company.name}
              </p>
            )}
          </article>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div
          className="rounded-xl border border-dashed
        border-slate-700 py-16 text-center"
        >
          <p className="text-lg font-semibold text-white">No users found</p>

          <p className="mt-2 text-sm text-slate-400">
            Try searching with a different name.
          </p>

          <button
            onClick={() => setSearchTerm("")}
            className="mt-4 rounded-lg bg-blue-600
            px-5 py-2 text-sm font-medium text-white
            hover:bg-blue-500"
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}
