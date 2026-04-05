"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";

export default function EditOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params); // แกะ id จาก URL (กฎของ Next 15)

  const [formData, setFormData] = useState({
    customerName: "",
    teamName: "",
    shirtNumber: "",
    screenName: "",
  });
  const [isLoading, setIsLoading] = useState(true);

  // ดึงข้อมูลเดิมมาใส่ฟอร์มตอนเปิดหน้าเว็บ
  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setFormData({
            customerName: data.customerName,
            teamName: data.teamName,
            shirtNumber: data.shirtNumber.toString(),
            screenName: data.screenName,
          });
        }
        setIsLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ส่งข้อมูลไปอัปเดตที่ API
    const response = await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert("✅ อัปเดตข้อมูลสำเร็จ!");
      router.push("/orders");
      router.refresh();
    }
  };

  if (isLoading)
    return <div className="p-8 text-center">กำลังโหลดข้อมูล...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-800 mb-6 text-center">
          ✏️ แก้ไขออเดอร์ #{id}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">ชื่อลูกค้า</label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded"
              value={formData.customerName}
              onChange={(e) =>
                setFormData({ ...formData, customerName: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">ทีมฟุตบอล</label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded"
              value={formData.teamName}
              onChange={(e) =>
                setFormData({ ...formData, teamName: e.target.value })
              }
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-2 w-full">
              <label className="block font-semibold mb-1">ชื่อสกรีน</label>
              <input
                type="text"
                required
                className="w-full border p-2 rounded uppercase"
                value={formData.screenName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    screenName: e.target.value.toUpperCase(),
                  })
                }
              />
            </div>
            <div className="flex-1">
              <label className="block font-semibold mb-1">เบอร์</label>
              <input
                type="number"
                required
                min="1"
                max="99"
                className="w-full border p-2 rounded"
                value={formData.shirtNumber}
                onChange={(e) =>
                  setFormData({ ...formData, shirtNumber: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button
              type="button"
              onClick={() => router.push("/orders")}
              className="w-1/3 bg-gray-300 py-3 rounded-lg font-bold hover:bg-gray-400"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="w-2/3 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
            >
              บันทึกการแก้ไข
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
