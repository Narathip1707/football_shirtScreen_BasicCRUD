import prisma from "../lib/prisma";
import ActionButtons from "./ActionButtons";

export default async function OrdersDashboard() {
  const allOrders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">
        📦 ออเดอร์สกรีนเสื้อทั้งหมด
      </h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-800 text-white">
              <th className="p-4 border-b">รหัส</th>
              <th className="p-4 border-b">ลูกค้า</th>
              <th className="p-4 border-b">ทีมฟุตบอล</th>
              <th className="p-4 border-b">ชื่อสกรีน (เบอร์)</th>
              <th className="p-4 border-b">สถานะ</th>
              <th className="p-4 border-b">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {allOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 border-b">
                <td className="p-4">#{order.id}</td>
                <td className="p-4 font-semibold">{order.customerName}</td>
                <td className="p-4">{order.teamName}</td>
                <td className="p-4">
                  {order.screenName}{" "}
                  <span className="text-gray-500">({order.shirtNumber})</span>
                </td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-4">
                  <ActionButtons id={order.id} currentStatus={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {allOrders.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            ยังไม่มีออเดอร์ในระบบครับ
          </div>
        )}
      </div>
    </div>
  );
}
