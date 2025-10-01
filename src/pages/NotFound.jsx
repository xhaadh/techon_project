import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div className="bg-white p-8 rounded shadow max-w-md">
        <h2 className="text-2xl font-bold mb-4">Oops — page not found</h2>
        <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
        <Link to="/" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded">Go home</Link>
      </div>
    </div>
  );
}
