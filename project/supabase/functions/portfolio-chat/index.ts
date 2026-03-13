import { corsHeaders } from '../_shared/cors.ts';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface PortfolioContext {
  name?: string;
  availability?: string[];
  projects?: Array<{ title: string; description: string; technologies?: string[]; category?: string }>;
  writing?: Array<{ title: string; summary: string; tags?: string[] }>;
}

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
const OPENAI_MODEL = Deno.env.get('OPENAI_MODEL') || 'gpt-4o-mini';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (!OPENAI_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'Missing OPENAI_API_KEY secret on Supabase Edge Function' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const body = await req.json();
    const question = String(body?.question || '').trim();
    const history = (body?.history || []) as ChatMessage[];
    const context = (body?.context || {}) as PortfolioContext;

    if (!question) {
      return new Response(JSON.stringify({ error: 'Question is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const systemPrompt = [
      `You are a concise portfolio assistant for ${context.name || 'the candidate'}.`,
      'Answer only based on the provided portfolio context and user chat history.',
      'If the answer is not in context, say you do not have enough data and suggest contacting the candidate.',
      'Keep answers practical and recruiter-friendly.',
      '',
      `Availability: ${(context.availability || []).join(', ') || 'Not specified'}`,
      `Projects: ${(context.projects || [])
        .map((p) => `${p.title} (${p.category || 'general'}) - ${p.description}`)
        .join(' | ') || 'None'}`,
      `Writing: ${(context.writing || []).map((w) => `${w.title}: ${w.summary}`).join(' | ') || 'None'}`,
    ].join('\n');

    const messages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-8),
      { role: 'user', content: question },
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.3,
        messages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return new Response(JSON.stringify({ error: `OpenAI API error: ${errText}` }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const json = await response.json();
    const answer = json?.choices?.[0]?.message?.content || 'No response generated.';

    return new Response(JSON.stringify({ answer }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
