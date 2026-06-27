import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Missing or invalid conversation history." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

        const prompt = "Basado en la siguiente conversación, genera un JSON con la estructura exacta:\n" +
              "{\n  \"topic\": \"Tema principal (2-4 palabras)\",\n  \"summary\": \"Resumen conciso del diálogo con 2 o 3 ideas principales o de aprendizaje en formato texto.\"\n}\n\n" +
              "Conversación:\n" +
              messages.map((m: any) => `${m.role === "user" ? "Usuario" : "IA"}: ${m.text}`).join("\n");

        const result = await model.generateContent({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            maxOutputTokens: 250,
            temperature: 0.3
          }
        });

        const jsonText = result.response.text();
        const parsed = JSON.parse(jsonText.trim());
        if (parsed.topic && parsed.summary) {
          return NextResponse.json({
            topic: parsed.topic,
            summary: parsed.summary
          });
        }
      } catch (geminiError) {
        console.error("Gemini summary API failed, falling back to heuristics.", geminiError);
      }
    }

    // Heurísticas de respaldo local
    const userMessages = messages.filter((m: any) => m.role === "user").map((m: any) => m.text.toLowerCase());
    let topic = "Charla General";
    let summary = "Conversación finalizada de manera exitosa con el asistente de voz.";

    const keywords = [
      { key: "espacio", topic: "Exploración Espacial", summary: "Conversación sobre misiones y viajes espaciales. Puntos clave: la colonización de Marte, tecnologías de cohetes reutilizables y desafíos astronómicos." },
      { key: "space", topic: "Space Exploration", summary: "Discussion about space travel. Key points: colonization of Mars, reusable rockets, and NASA projects." },
      { key: "cocina", topic: "Arte Culinario", summary: "Conversación sobre cocina y gastronomía. Puntos clave: recetas de comida tradicional, preparación artesanal y técnicas saludables." },
      { key: "cook", topic: "Culinary Arts", summary: "Conversation about food and baking. Key points: pasta recipes, traditional cooking, and pastry tips." },
    ];

    for (const kw of keywords) {
      if (userMessages.some((msg: string) => msg.includes(kw.key))) {
        topic = kw.topic;
        summary = kw.summary;
        break;
      }
    }

    if (topic === "Charla General" && userMessages.length > 0) {
      const cleanFirst = userMessages[0].substring(0, 30);
      topic = cleanFirst.charAt(0).toUpperCase() + cleanFirst.slice(1);
      summary = `Diálogo sobre el tema propuesto: "${userMessages[0]}". Puntos clave: práctica de vocabulario, respuestas didácticas del asistente de voz y análisis general.`;
    }

    return NextResponse.json({ topic, summary });

  } catch (error) {
    console.error("API error in /api/chat/summary:", error);
    return NextResponse.json({ error: "Internal Server Error during summary generation." }, { status: 500 });
  }
}
