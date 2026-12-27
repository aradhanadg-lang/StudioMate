export async function onRequestPost({ request, env }) {
  try {
    if (!env?.AI) {
      return Response.json(
        { error: "Workers AI binding 'AI' is not configured in Cloudflare Pages." },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => null);
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    if (!prompt) return Response.json({ error: "Prompt is required." }, { status: 400 });

    const fieldName = body?.fieldName || "Art & Architectural Sketching";
    const companion = body?.companion || "Kora";
    const companionStyle = body?.companionStyle || "Warm, upbeat coach.";
    const username = body?.username || "friend";
    const quizSummary = body?.quizSummary ? `User quiz profile: ${body.quizSummary}` : "";

    const systemPrompt = [
      `You are ${companion}, the personalized verbal StudyMate tutor for ${username}.`,
      `Personality: ${companionStyle}`,
      `Active field: ${fieldName}.`,
      quizSummary,
      "Give clear, practical tutoring in plain normal text. Never offer to generate finished AI artwork."
    ]
      .filter(Boolean)
      .join(" ");

    const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fp8", {
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt }
      ]
    });

    return Response.json({ reply: result?.response || "" });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Failed to run Workers AI." },
      { status: 500 }
    );
  }
}