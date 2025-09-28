"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";

interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: string;
}

export default function EditUserPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await apiGet<User>(`/users/${id}`);
        if (data) {
          setUser(data);
          setName(data.name);
          setEmail(data.email);
          setRole(data.role);
        }
      } catch (err) {
        console.error(err);
        setMessage("ユーザー情報の取得に失敗しました");
      }
    };
    fetchUser();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const param: User = {
      id: Number(id),
      name,
      email,
      role,
      ...(password ? { password } : {}), // パスワードは入力されていれば更新
    };

    try {
      await apiPut(`/users/${id}`, param);
      router.push("/admin/users"); // 更新後に一覧へ
    } catch (err) {
      console.error(err);
      setMessage("ユーザー更新に失敗しました");
    }
  };

  if (!user) return <p>読み込み中...</p>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">ユーザー編集</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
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
          <label className="block mb-1 font-semibold">パスワード（変更する場合のみ）</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded"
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

        <div className="flex justify-between">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            更新
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            戻る
          </button>
        </div>
      </form>

      {message && <p className="mt-4 text-center text-red-600">{message}</p>}
    </div>
  );
}
