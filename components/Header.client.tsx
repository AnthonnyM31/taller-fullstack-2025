"use client";
import { User } from "next-auth";
import { signOut, signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

type HeaderClientProps = {
  user: User | null | undefined;
};

const HeaderClient = ({ user }: HeaderClientProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="w-full bg-white dark:bg-gray-900 shadow flex justify-between items-center px-6 py-4">
      <Link href="/">
        <div className="text-xl font-bold tracking-tight">Product Catalog</div>
      </Link>
      <div className="relative">
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Welcome, {user.name}
            </span>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 text-sm text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => signIn()}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
};

export default HeaderClient;