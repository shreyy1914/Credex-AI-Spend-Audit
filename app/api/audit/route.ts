import { NextRequest, NextResponse } from "next/server";
import { runAudit } from "@/lib/auditEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = runAudit(body);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Audit API Error:", error);

    return NextResponse.json(
      {
        error: "Failed to process audit",
      },
      {
        status: 500,
      }
    );
  }
}
