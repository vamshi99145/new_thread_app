// app/migrate-likes/page.tsx
// Create this temporary page to run the migration

"use client";

import { useState } from "react";

export default function MigrateLikesPage() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const runMigration = async () => {
    setLoading(true);
    setStatus("Running migration...");

    try {
      const response = await fetch("/api/migrate-likes", {
        method: "POST",
      });

      const result = await response.json();

      if (result.success) {
        setStatus(`✅ Success! Migrated ${result.migratedCount} threads`);
      } else {
        setStatus(`❌ Error: ${result.error}`);
      }
    } catch (error: any) {
      setStatus(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Migrate Likes to Array</h1>
      
      <button
        onClick={runMigration}
        disabled={loading}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Migrating..." : "Run Migration"}
      </button>

      {status && (
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-lg">{status}</p>
        </div>
      )}

      <p className="mt-8 text-gray-600 text-center max-w-md">
        This will update all existing threads in your database to use an array for likes instead of a string. 
        Run this once, then delete this page.
      </p>
    </div>
  );
}