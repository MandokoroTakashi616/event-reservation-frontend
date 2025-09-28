"use client";

import { useEffect, useState } from "react";
import { apiGet, apiDelete } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default function AdminUserListPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await apiGet<User[]>("/users"); // GET /users
        console.log("取得したユーザー一覧:", data);
        setUsers(data);
      } catch (err) {
        console.error(err);
        setError("ユーザー一覧の取得に失敗しました");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p className="p-6">読み込み中...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  const handleDelete = async (id: number) => {
    if (!confirm("本当に削除しますか？")) return;
    await apiDelete(`/users/${id}`);
    router.push("/admin/users");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">ユーザー管理</h1>
            <button
            onClick={() => router.push("/admin/users/create")}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
            新規作成
            </button>
        </div>

        <table className="w-full border-collapse border border-gray-300">
            <thead>
            <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">ID</th>
                <th className="border px-4 py-2 text-left">名前</th>
                <th className="border px-4 py-2 text-left">メール</th>
                <th className="border px-4 py-2 text-left">役割</th>
                <th className="border px-4 py-2 text-left">操作</th>
            </tr>
            </thead>
            <tbody>
            {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{user.id}</td>
                <td className="border px-4 py-2">{user.name}</td>
                <td className="border px-4 py-2">{user.email}</td>
                <td className="border px-4 py-2">{user.role}</td>
                <td className="border px-4 py-2 space-x-2">
                  <Link href={`/admin/users/${user.id}/edit`}>
                    <button className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                    編集
                    </button>
                  </Link>
                  <button onClick={() => handleDelete(user.id)} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                  削除
                  </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
  );
}
