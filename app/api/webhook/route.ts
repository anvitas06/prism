import { NextResponse } from "next/server";
import { analyzeCode } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    // 1. Grab the data sent by GitHub
    const body = await req.json();

    // 2. We only care about Pull Requests that are "opened" or "synchronized" (updated)
    const { action, pull_request, repository } = body;

    if (action === "opened" || action === "synchronize") {
      const prNumber = pull_request.number;
      const repoName = repository.full_name;
      const diffUrl = pull_request.diff_url;

      // 3. Fetch the actual code changes (the "diff") from GitHub
      const response = await fetch(diffUrl);
      const patch = await response.text();

      // 4. Send that code to our Gemini Brain!
      const aiReview = await analyzeCode(patch);

      // 5. Save the results into our Supabase Vault
      const { error } = await supabase.from("pull_requests").insert({
        pr_number: prNumber,
        title: pull_request.title,
        status: "completed",
        risk_score: aiReview.risk_score,
        summary: aiReview.summary,
        bugs: aiReview.bugs,
        security: aiReview.security,
        performance: aiReview.performance,
      });

      if (error) throw error;

      return NextResponse.json({ message: "Review completed and saved!" }, { status: 200 });
    }

    return NextResponse.json({ message: "Event ignored" }, { status: 200 });
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}