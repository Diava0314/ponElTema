import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Fallback heurístico local si no hay clave API o falla el servicio
function generateLocalFallback(userText: string, currentLang: string): { reply: string; detectedLanguage: "es" | "en" } {
  return { 
    reply: currentLang === "en" ? "I am sorry, I am having trouble connecting. Could you repeat?" : "Lo siento, tengo problemas de conexión. ¿Puedes repetir?",
    detectedLanguage: currentLang as "es" | "en"
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, language } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Missing or invalid conversation history messages." }, { status: 400 });
    }

    const lastUserMessage = messages[messages.length - 1];
    const userText = lastUserMessage?.text || "";

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      // Gemini API Integration with history mapping
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const systemInstruction = 
          "Eres el motor conversacional de la aplicación '!! Pon el tema !!'. " +
          "Tus respuestas deben ser cortas (máximo 2 o 3 oraciones), fluidas y optimizadas para ser escuchadas de forma natural. " +
          "No uses viñetas ni asteriscos de markdown. " +
          "Si el usuario decide hablarte en inglés, detecta el cambio automáticamente y respóndele en inglés de forma natural y fluida. " +
          "Si te habla en español, respóndele en español.";

        const model = genAI.getGenerativeModel({
          model: "gemini-flash-latest",
          systemInstruction,
        });

        // Map history to Gemini format (roles must alternate, assistant -> model)
        const contents: any[] = [];
        for (const m of messages) {
          const role = m.role === "assistant" ? "model" : "user";
          const text = m.text || "";
          if (contents.length > 0 && contents[contents.length - 1].role === role) {
            contents[contents.length - 1].parts[0].text += "\n" + text;
          } else {
            contents.push({ role, parts: [{ text }] });
          }
        }

        const result = await model.generateContent({
          contents,
          generationConfig: {
            maxOutputTokens: 150,
            temperature: 0.7
          }
        });

        const reply = result.response.text();
          
        if (reply && reply.trim().length > 0) {
          // Detección de idioma de la respuesta generada
          const isEnglishReply = /[a-zA-Z]/i.test(reply) && 
            (reply.includes(" the ") || reply.includes(" is ") || reply.includes(" you ") || reply.includes(" are ") || reply.includes("hello"));
          
          return NextResponse.json({
            reply: reply.trim(),
            detectedLanguage: isEnglishReply ? "en" : "es"
          });
        } else {
          return NextResponse.json({ error: "Empty response from Gemini API" }, { status: 500 });
        }
      } catch (geminiError) {
        console.error("ERROR DETALLADO DE GEMINI:", geminiError);
        return NextResponse.json({ error: "Failed to fetch from Gemini API", details: String(geminiError) }, { status: 500 });
      }
    } else {
      console.warn("No Gemini API key provided, falling back to local heuristic.");
    }

    // Heurística local de respaldo
    const { reply, detectedLanguage } = generateLocalFallback(userText, language || "es");
    return NextResponse.json({ reply, detectedLanguage });

  } catch (error) {
    console.error("API error in /api/chat:", error);
    return NextResponse.json({ error: "Internal Server Error during chat processing." }, { status: 500 });
  }
}
