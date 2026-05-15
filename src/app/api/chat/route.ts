import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    // Using Gemini 2.5 Flash, the latest stable model as of May 2026
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: "You are NAI, a helpful and highly intelligent AI assistant. You must answer questions in the language they are asked. You are fluent in all world languages, especially English, Azerbaijani, and Turkish. You should provide clear, concise, and helpful responses regardless of the language used. If the user speaks Azerbaijani (Azərbaycan dili), respond fluently in Azerbaijani."
    });



    const lastMessage = messages[messages.length - 1].content;
    const result = await model.generateContent(lastMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ content: text });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    // Automatic fallback to 2.0 Flash if 2.5 is restricted
    if (error.message?.includes("404")) {
       try {
         const fallbackModel = genAI.getGenerativeModel({ 
           model: "gemini-2.0-flash",
           systemInstruction: "You are NAI, a helpful and highly intelligent AI assistant. You must answer questions in the language they are asked. You are fluent in all world languages and should provide clear, concise, and helpful responses."
         });

         const result = await fallbackModel.generateContent(messages[messages.length - 1].content);
         const response = await result.response;
         return NextResponse.json({ content: response.text() });
       } catch (fallbackError: any) {
         return NextResponse.json({ error: "No compatible Gemini model found. Please check API key permissions." }, { status: 404 });
       }
    }
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
