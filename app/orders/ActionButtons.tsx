"use client"; // บอกให้ชิ้นส่วนนี้ทำงานบนเบราว์เซอร์ เพื่อรอรับการคลิกเมาส์

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function ActionButtons({
  id,
  currentStatus,
}: {
  id: number;
  currentStatus: string;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // ฟังก์ชันอัปเดตสถานะ
  const handleUpdate = async () => {
    setIsLoading(true);
    // สลับสถานะ ถ้าเป็น Pending ให้เปลี่ยนเป็น Completed ถ้าเป็นอย่างอื่นให้กลับมา Pending
    const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";

    await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    router.refresh(); // สั่งให้หน้าเว็บโหลดข้อมูลตารางใหม่
    setIsLoading(false);
  };

  // ฟังก์ชันลบข้อมูล
  const handleDelete = async () => {
    // โชว์หน้าต่างยืนยันก่อนลบ
    if (confirm("คุณแน่ใจหรือไม่ที่จะลบออเดอร์นี้?")) {
      setIsLoading(true);
      await fetch(`/api/orders/${id}`, {
        method: "DELETE",
      });
      router.refresh();
      setIsLoading(false);
    }
  };

  return (
    <div className="flex gap-2">
      <Link
        href={`/orders/edit/${id}`}
        className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm flex items-center"
      >
        แก้ไข
      </Link>
      <button
        onClick={handleUpdate}
        disabled={isLoading}
        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm disabled:opacity-50"
      >
        เปลี่ยนสถานะ
      </button>
      <button
        onClick={handleDelete}
        disabled={isLoading}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm disabled:opacity-50"
      >
        ลบ
      </button>
    </div>
  );
}
