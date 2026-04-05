import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link"; // 1. นำเข้า Link สำหรับทำปุ่มเปลี่ยนหน้า

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Football Shirt Screen",
  description: "ระบบจัดการออเดอร์สกรีนเสื้อฟุตบอล",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${inter.className} bg-gray-50`}>
        {/* 🟢 ส่วนที่ 1: แถบเมนู Navbar (จะโผล่ทุกหน้า) */}
        <nav className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center max-w-5xl">
            {/* ลบ style สีขาวตรงนี้ออกด้วย เพราะกรอบนอก (nav) มี text-white คลุมให้แล้ว */}
            <Link
              href="/orders"
              className="text-2xl font-bold flex items-center gap-2 hover:text-yellow-400 transition-colors"
            >
              ⚽ NARA Screen
            </Link>

            <div className="flex gap-6 font-semibold">
              {/* ลบ style สีขาวออก ใช้แค่ hover:text-yellow-400 ก็พอครับ */}
              <Link
                href="/orders"
                className="hover:text-yellow-400 transition-colors"
              >
                📦 ออเดอร์ทั้งหมด
              </Link>
              <Link
                href="/orders/new"
                className="hover:text-yellow-400 transition-colors"
              >
                ➕ สั่งสกรีนใหม่
              </Link>
            </div>
          </div>
        </nav>

        {/* 🔴 ส่วนที่ 2: เนื้อหาของหน้าเว็บ (page.tsx จะมาสิงอยู่ในตัวแปร children นี้ครับ) */}
        <main className="container mx-auto max-w-5xl">{children}</main>
      </body>
    </html>
  );
}
