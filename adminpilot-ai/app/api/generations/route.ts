import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { listGenerations } from "@/lib/data";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const generations = await listGenerations(userId);
  return NextResponse.json({ generations });
}
