"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "../../lib/hooks/useAuth";

export default function UserDropdown() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClick);
    } else {
      document.removeEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  if (!user) return null;

  // Debug logging to see what user data we have
  console.log('UserDropdown - User data:', {
    displayName: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    uid: user.uid
  });

  // Get the best available initial for the fallback
  const getInitial = () => {
    if (user.displayName && user.displayName.trim()) {
      return user.displayName.trim()[0].toUpperCase();
    }
    if (user.email && user.email.trim()) {
      return user.email.trim()[0].toUpperCase();
    }
    return "U";
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-2 focus:outline-none"
        onClick={() => setOpen((v) => !v)}
        aria-label="User menu"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt="Profile"
            className="w-9 h-9 rounded-full border border-gray-200 shadow-sm"
          />
        ) : (
          <span className="w-9 h-9 rounded-full bg-purple-200 flex items-center justify-center text-lg font-bold text-purple-700">
            {getInitial()}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
          <Link
            href="/profile"
            className="block px-4 py-3 text-gray-800 hover:bg-purple-50 rounded-t-lg"
            onClick={() => setOpen(false)}
          >
            Profile
          </Link>
          <button
            onClick={() => {
              setOpen(false);
              signOut();
            }}
            className="w-full text-left px-4 py-3 text-gray-800 hover:bg-purple-50 rounded-b-lg border-t"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
} 