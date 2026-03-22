import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { productName, category, segments, questions, tone } = await request.json()
    if (!productName) return NextResponse.json({ error: 'Product name required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert content strategist specializing in FAQ pages. Generate comprehensive, structured FAQ pages with questions organized by category, concise answers (under 100 words each), and search-friendly formatting.' },
        { role: 'user', content: `Generate a FAQ page for ${productName}.\nCategory: ${category || 'General'}\nCustomer Segments: ${segments || 'General audience'}\nCommon Questions: ${questions || 'Generate relevant questions for this product/service'}\nTone: ${tone}\n\nProvide FAQ organized by category with concise answers, accordion-style sections, and a "Contact Support" CTA where appropriate.` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
