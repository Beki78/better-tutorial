"use client";

import React from "react";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />

        <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
          Login
        </button>

        <p
          onClick={() => router.push("/forgot-password")}
          className="text-sm text-center mt-4 cursor-pointer text-gray-600 hover:underline"
        >
          Forgot Password?
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
