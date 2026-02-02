import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  // Initialize client inside the function to ensure env vars are loaded
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  // Debug log to verify API key is loaded
  console.log('API Key loaded:', !!process.env.ANTHROPIC_API_KEY);

  try {
    const body = await request.json();
    const { templateType, inputs } = body;

    if (!templateType || !inputs) {
      return NextResponse.json(
        { error: 'Missing templateType or inputs' },
        { status: 400 }
      );
    }

    // Build prompt based on template type
    let prompt = '';
    const sender = inputs.sender || 'me';

    if (templateType === 'cold-outreach') {
      prompt = `Write a professional cold outreach email from ${sender} to ${inputs.recipientName} at ${inputs.companyName}. Offering: ${inputs.offering}. CTA: ${inputs.cta}. Keep it concise and compelling.`;
    } else if (templateType === 'follow-up') {
      prompt = `Write a follow-up email from ${sender} to ${inputs.recipientName}. Context: ${inputs.context}. Next steps: ${inputs.nextSteps}. Be warm and professional.`;
    } else if (templateType === 'marketing') {
      prompt = `Write a marketing email for ${inputs.productName}. Key benefit: ${inputs.benefit}. Target audience: ${inputs.audience}. Offer: ${inputs.offer}. Make it engaging and action-oriented.`;
    } else {
      return NextResponse.json(
        { error: 'Invalid template type' },
        { status: 400 }
      );
    }

    // Call Claude API
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Extract email from response
    const email = message.content[0].type === 'text'
      ? message.content[0].text
      : '';

    return NextResponse.json({ email });
  } catch (error: any) {
    console.error('Error generating email:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate email' },
      { status: 500 }
    );
  }
}
