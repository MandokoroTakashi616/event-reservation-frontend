"use client";

import Link from "next/link";

export default function ReservationCompletePage() {
  return (
    <div className="p-6 max-w-xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4 text-green-600">
        予約が完了しました！
      </h1>
      <p className="text-gray-700 mb-6">
        ご予約ありがとうございます。マイページで予約状況を確認できます。
      </p>

      <Link href="/#">
        <button className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
          マイ予約一覧を見る
        </button>
      </Link>
    </div>
  );
}
