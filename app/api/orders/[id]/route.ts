import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

// 🟢 GET: สำหรับดึงข้อมูลออเดอร์เดียว (เอาไปโชว์ในฟอร์มแก้ไข)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const order = await prisma.order.findUnique({
      where: { id: parseInt(id) },
    });
    return NextResponse.json(order, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "ดึงข้อมูลไม่สำเร็จ" }, { status: 500 });
  }
}

// 🟡 PUT: อัปเกรดให้อัปเดตได้ทุกช่องข้อมูล
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const body = await request.json();
    const { id } = await params;

    // เตรียมตะกร้าข้อมูล เลือกว่าจะอัปเดตช่องไหนบ้าง
    const dataToUpdate: any = {};
    if (body.status) dataToUpdate.status = body.status;
    if (body.customerName) dataToUpdate.customerName = body.customerName;
    if (body.teamName) dataToUpdate.teamName = body.teamName;
    if (body.shirtNumber) dataToUpdate.shirtNumber = parseInt(body.shirtNumber);
    if (body.screenName) dataToUpdate.screenName = body.screenName;

    const updatedOrder = await prisma.order.update({
      where: { id: parseInt(id) },
      data: dataToUpdate,
    });

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "อัปเดตไม่สำเร็จ" }, { status: 500 });
  }
}

// 🔴 DELETE (ปล่อยไว้เหมือนเดิมครับ)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await prisma.order.delete({ where: { id: parseInt(id) } });
    return NextResponse.json({ message: "ลบสำเร็จ" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "ลบไม่สำเร็จ" }, { status: 500 });
  }
}
