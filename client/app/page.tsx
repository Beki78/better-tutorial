"use client";

import React from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-80">
        <h1 className="text-2xl font-semibold mb-6">Welcome</h1>

        <button
          onClick={() => router.push("/login")}
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Login
        </button>

        <button
          onClick={() => router.push("/signup")}
          className="w-full mt-4 border border-black py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Page;
