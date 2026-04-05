"use client"; // 1. คำสั่ง บอกให้รันหน้านี้ฝั่ง Client (เบราว์เซอร์) เพราะต้องรับค่าจากฟอร์ม

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewOrderPage() {
  const router = useRouter(); // ตัวช่วยสำหรับเปลี่ยนหน้าเว็บ

  // 2. ใช้ useState (State) เพื่อสร้างตัวแปรมาเก็บค่าที่ลูกค้าพิมพ์ในช่องต่างๆ
  const [formData, setFormData] = useState({
    customerName: "",
    teamName: "",
    shirtNumber: "",
    screenName: "",
  });

  // ตัวแปรเก็บสถานะตอนกำลังโหลดเซฟข้อมูล
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. ฟังก์ชันนี้จะทำงานตอนที่ลูกค้ากดปุ่ม "ยืนยันออเดอร์"
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // ป้องกันไม่ให้หน้าเว็บรีเฟรชตัวเองตอนกด Submit
    setIsSubmitting(true);

    try {
      // 4. ยิง API (POST) ไปหาหลังบ้าน (เหมือนที่ทำใน Thunder Client เลย!)
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          shirtNumber: parseInt(formData.shirtNumber), // แปลงเบอร์เสื้อจากข้อความเป็นตัวเลข
        }),
      });

      if (response.ok) {
        alert("🎉 บันทึกออเดอร์สำเร็จ!");
        router.push("/orders"); // สั่งเด้งกลับไปหน้าตารางออเดอร์
        router.refresh(); // สั่งให้หน้าตารางดึงข้อมูลใหม่ล่าสุดมาโชว์
      } else {
        alert("เกิดข้อผิดพลาดในการบันทึก");
      }
    } catch (error) {
      console.error(error);
      alert("ระบบมีปัญหา กรุณาลองใหม่");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 5. ส่วนหน้าตา UI ฟอร์ม (วาดด้วย HTML + Tailwind CSS)
  return (
    <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-800 mb-6 text-center">
          ✍️ สั่งทำสกรีนเสื้อฟุตบอล
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* ช่องกรอกชื่อลูกค้า */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              ชื่อลูกค้า
            </label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.customerName}
              onChange={(e) =>
                setFormData({ ...formData, customerName: e.target.value })
              }
            />
          </div>

          {/* ช่องกรอกชื่อทีม */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              ทีมฟุตบอล (เช่น Arsenal, Real Madrid)
            </label>
            <input
              type="text"
              required
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.teamName}
              onChange={(e) =>
                setFormData({ ...formData, teamName: e.target.value })
              }
            />
          </div>

          <div className="flex gap-4">
            {/* ช่องกรอกชื่อสกรีน (กินพื้นที่ 2 ส่วน) */}
            <div className="flex-2 w-full">
              <label className="block text-gray-700 font-semibold mb-1">
                ชื่อที่จะสกรีน
              </label>
              <input
                type="text"
                required
                className="w-full border p-2 rounded uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.screenName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    screenName: e.target.value.toUpperCase(),
                  })
                }
              />
            </div>

            {/* ช่องกรอกเบอร์เสื้อ (กินพื้นที่ 1 ส่วน) */}
            <div className="flex-1">
              <label className="block text-gray-700 font-semibold mb-1">
                เบอร์
              </label>
              <input
                type="number"
                required
                min="1"
                max="99"
                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.shirtNumber}
                onChange={(e) =>
                  setFormData({ ...formData, shirtNumber: e.target.value })
                }
              />
            </div>
          </div>

          {/* ปุ่ม Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full text-white font-bold py-3 rounded-lg mt-6 ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting ? "กำลังบันทึก..." : "✅ ยืนยันออเดอร์"}
          </button>
        </form>
      </div>
    </div>
  );
}
