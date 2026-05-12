import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    ok: true,
    accepted: true,
    message: "Khung cancel đã sẵn sàng. Hiện chưa gửi lệnh hủy sang MT5."
  });
}

