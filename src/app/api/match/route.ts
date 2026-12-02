import { NextResponse } from "next/server";
import { clientMatchSchema } from "@/lib/validation/schemas";
import { matchCompounds } from "@/lib/matching/engine";
import { getMatchCandidates } from "@/lib/data/queries";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = clientMatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const input = {
      ...parsed.data,
      preferred_area_id: parsed.data.preferred_area_id || undefined,
      preferred_region_id: parsed.data.preferred_region_id || undefined,
      developer_preference_id: parsed.data.developer_preference_id || undefined,
    };

    const compounds = await getMatchCandidates();
    const results = matchCompounds(compounds, input);

    return NextResponse.json({ results });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Match failed" }, { status: 500 });
  }
}
