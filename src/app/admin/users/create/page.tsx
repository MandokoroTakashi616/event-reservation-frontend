"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "@/lib/api";

export default function AdminCreateUserPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState<string>("");

  type User = {
    name: string;
    email: string;
    password: string;
    role: string;
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const param: User = { name, email, password, role };

    try {
      await apiPost("/users", param);
      setMessage("ユーザーを作成しました！");
      router.push("/admin/users"); // 作成後に一覧へ
    } catch (err) {
      console.error(err);
      setMessage("ユーザー作成に失敗しました");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">ユーザー作成</h1>

      <form onSubmit={handleCreateUser} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">名前</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">メールアドレス</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">役割</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 border rounded"
          >
            <option value="USER">ユーザー</option>
            <option value="ADMIN">管理者</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          作成
        </button>
      </form>

      {message && <p className="mt-4 text-center text-red-600">{message}</p>}
    </div>
  );
}
