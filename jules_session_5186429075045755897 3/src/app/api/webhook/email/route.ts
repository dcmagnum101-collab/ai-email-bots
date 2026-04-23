import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client (would use process.env.OPENAI_API_KEY in production)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock-key-for-build',
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Extract email details from webhook payload (e.g. from Nylas or SendGrid inbound parse)
    const { to, from, subject, text, connectionId } = body;

    if (!to || !from || !text || !connectionId) {
      return NextResponse.json({ error: 'Missing required email fields' }, { status: 400 });
    }

    console.log(`Received email for connection ${connectionId} from ${from}: ${subject}`);

    // 2. Fetch Bot Configuration from Supabase based on connectionId
    // const { data: botConfig } = await supabase.from('bot_configurations').select('*').eq('connection_id', connectionId).single();
    
    // Mocking Bot Config
    const botConfig = {
      id: 'mock-bot-id',
      system_prompt: 'You are a helpful customer support agent.',
      require_human_approval: false,
    };

    // 3. Process with AI
    // We wrap this in a try-catch to not break if OpenAI key is invalid during mock testing
    let aiResponseText = "Mocked AI Response due to missing API Key.";
    
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'mock-key-for-build') {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o", // or gpt-3.5-turbo
        messages: [
          { role: "system", content: botConfig.system_prompt },
          { role: "user", content: `Email Subject: ${subject}\n\nEmail Body: ${text}` }
        ],
      });
      aiResponseText = completion.choices[0]?.message?.content || "";
    }

    // 4. Log the incoming email and AI response in Supabase 'email_logs'
    // await supabase.from('email_logs').insert({...})

    // 5. If `require_human_approval` is false, send the email immediately
    // if (!botConfig.require_human_approval) {
    //   await sendEmail({ to: from, from: to, subject: `Re: ${subject}`, text: aiResponseText });
    // }

    return NextResponse.json({ success: true, aiResponse: aiResponseText });
  } catch (error) {
    console.error('Error processing email webhook:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
