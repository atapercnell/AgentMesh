import { NextResponse } from "next/server";
import { BACKEND_URL } from "@/lib/backend";

async function proxyTasks(init: RequestInit) {
  let upstream: Response;
  try {
    upstream = await fetch(`${BACKEND_URL}/tasks`, init);
  } catch (error) {
    console.error("[tasks] Could not reach backend", error);
    return NextResponse.json(
      { error: "The AgentMesh backend is unavailable. For local development, run pnpm server:dev." },
      { status: 503 }
    );
  }

  try {
    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("[tasks] Invalid response from backend", error);
    return NextResponse.json(
      { error: "The AgentMesh backend returned an invalid response." },
      { status: 502 }
    );
  }
}

export async function GET() {
  return proxyTasks({ cache: "no-store" });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  return proxyTasks({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
