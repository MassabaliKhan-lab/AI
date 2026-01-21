import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  // Simple mock logic for testing
  let reply = "Sorry, I didn't understand that.";

  // Make it feel like a friendly AI
  if (message.toLowerCase().includes("hi") || message.toLowerCase().includes("hello")) {
    reply = "Hello! I'm your friendly AI companion 😊";
  } else if (message.toLowerCase().includes("how are you")) {
    reply = "I'm just code, but I'm feeling great talking to you! 😄";
  } else {
    reply = "You said: " + message + " — tell me more!";
  }

  return NextResponse.json({ reply });
}

