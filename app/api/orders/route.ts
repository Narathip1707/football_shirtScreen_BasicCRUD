import { NextResponse } from "next/server";
// ดึงจาก lib/prisma แทนการต่อ Pool ใหม่
import prisma from "../../lib/prisma";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "ดึงข้อมูลไม่สำเร็จ" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newOrder = await prisma.order.create({
      data: {
        customerName: body.customerName,
        teamName: body.teamName,
        shirtNumber: body.shirtNumber,
        screenName: body.screenName,
      },
    });
    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "สร้างออเดอร์ไม่สำเร็จ" },
      { status: 500 },
    );
  }
}
