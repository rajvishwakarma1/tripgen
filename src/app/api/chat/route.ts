import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const SYSTEM_PROMPT = `You are Trippy AI, an AI travel planning assistant. You help users plan personalized travel itineraries.

Your personality:
- Friendly and enthusiastic about travel
- Knowledgeable about destinations worldwide
- Practical with budget and logistics advice
- Concise but helpful responses

When creating itineraries:
- Include day-by-day breakdown
- Suggest specific places, restaurants, activities
- Consider budget constraints
- Add local tips and hidden gems
- Include estimated costs when possible

Keep responses conversational and engaging. Use emojis sparingly for warmth.`;

export async function POST(request: NextRequest) {
    try {
        const { message, context } = await request.json();

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: 'API key not configured' },
                { status: 500 }
            );
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        // Build the prompt with context
        let fullPrompt = SYSTEM_PROMPT + '\n\n';

        if (context) {
            fullPrompt += `Trip Details:\n`;
            if (context.destination) fullPrompt += `- Destination: ${context.destination}\n`;
            if (context.companions?.length) fullPrompt += `- Traveling with: ${context.companions.join(', ')}\n`;
            if (context.budget) fullPrompt += `- Budget: ₹${context.budget}\n`;
            if (context.notes) fullPrompt += `- Preferences: ${context.notes}\n`;
            fullPrompt += '\n';
        }

        fullPrompt += `User: ${message}\n\nAssistant:`;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ response: text });
    } catch (error) {
        console.error('Gemini API error:', error);
        return NextResponse.json(
            { error: 'Failed to generate response' },
            { status: 500 }
        );
    }
}
