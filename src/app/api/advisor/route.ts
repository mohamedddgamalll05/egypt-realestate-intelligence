import { NextResponse } from "next/server";
import { answerFromDatabase } from "@/lib/ai/advisor";
import { getCompounds, getDevelopers, getAreas } from "@/lib/data/queries";

export async function POST(request: Request) {
  try {
    const { question } = await request.json();
    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "Question required" }, { status: 400 });
    }

    const [compounds, developers, areas] = await Promise.all([
      getCompounds(),
      getDevelopers(),
      getAreas(),
    ]);

    const answer = answerFromDatabase(question, { compounds, developers, areas });
    return NextResponse.json({ answer });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Advisor failed" }, { status: 500 });
  }
}
