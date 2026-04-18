"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type DbUser = {
  id: string;
  name: string;
  nameTamil: string | null;
  email: string;
  role: string;
  subscription: string;
  isVerified: boolean;
  createdAt: string;
  profile: { id: string; status: string } | null;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<DbUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then((r) => r.json())
      .then((d) => { setUsers(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const tierColor = (t: string) => {
    if (t === "GOLD") return "bg-yellow-100 text-yellow-700";
    if (t === "PLATINUM") return "bg-purple-100 text-purple-700";
    if (t === "SILVER") return "bg-gray-100 text-gray-700";
    return "bg-blue-50 text-blue-700";
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">👥 பயனர் நிர்வாகம்</h1>
        {loading ? (
          <div className="text-center py-12 text-[var(--color-muted)]">⏳ Loading users from database...</div>
        ) : (
          <div className="bg-white rounded-xl border border-[var(--color-border)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[var(--color-bg)]">
                  <tr>
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-center py-3 px-4">Role</th>
                    <th className="text-center py-3 px-4">Tier</th>
                    <th className="text-center py-3 px-4">Profile</th>
                    <th className="text-center py-3 px-4">Verified</th>
                    <th className="text-center py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-t border-[var(--color-border)]">
                      <td className="py-3 px-4">
                        <div className="font-medium">{u.name}</div>
                        {u.nameTamil && <div className="text-xs text-[var(--color-muted)]">{u.nameTamil}</div>}
                      </td>
                      <td className="py-3 px-4 text-[var(--color-muted)]">{u.email}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${u.role === "ADMIN" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${tierColor(u.subscription)}`}>
                          {u.subscription}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-xs px-2 py-1 rounded-full ${u.profile ? (u.profile.status === "APPROVED" ? "bg-green-100 text-green-700" : u.profile.status === "PENDING" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700") : "bg-gray-100 text-gray-500"}`}>
                          {u.profile ? u.profile.status : "No Profile"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">{u.isVerified ? "✅" : "❌"}</td>
                      <td className="py-3 px-4 text-center">
                        <Link
                          href={`/admin/users/${u.id}/edit`}
                          className="text-xs px-3 py-1.5 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 inline-block"
                        >
                          ✏️ Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
