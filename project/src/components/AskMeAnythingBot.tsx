import { FormEvent, useMemo, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { siteConfig } from '../config/site';
import { useProjects } from '../hooks/useSupabaseData';
import { useWritingPosts } from '../hooks/usePortfolioExtras';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export function AskMeAnythingBot() {
  const { projects } = useProjects();
  const { data: posts } = useWritingPosts();
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Ask anything about my projects, experience, publications, resume, or availability. This assistant responds from portfolio data.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const context = useMemo(() => {
    return {
      name: siteConfig.name,
      availability: siteConfig.availability,
      projects: projects.map((p) => ({
        title: p.title,
        description: p.description,
        technologies: p.technologies,
        category: p.category,
      })),
      writing: posts.map((post) => ({
        title: post.title,
        summary: post.summary,
        tags: post.tags,
      })),
    };
  }, [projects, posts]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const userMessage: ChatMessage = { role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion('');
    setIsLoading(true);
    setError('');

    try {
      const history = messages.slice(-8).map((message) => ({
        role: message.role,
        content: message.content,
      }));

      const { data, error: invokeError } = await supabase.functions.invoke('portfolio-chat', {
        body: {
          question: trimmed,
          history,
          context,
        },
      });

      if (invokeError) {
        throw new Error(invokeError.message);
      }

      const reply = typeof data?.answer === 'string' ? data.answer : 'No response was generated.';
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'AI chat is unavailable right now. Please try again after function deployment.';
      setError(message);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'I could not reach the AI backend. Please check Edge Function deployment and API secrets.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ask-bot" className="px-6 py-20">
      <div className="mx-auto max-w-4xl rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles size={20} className="text-cyan-300" />
          <h2 className="text-3xl font-bold text-white">Ask Me Anything</h2>
        </div>
        <p className="mb-5 text-gray-400">
          Backend-powered assistant via Supabase Edge Functions. It answers using project, writing, and profile context.
        </p>

        <div className="mb-4 max-h-80 space-y-3 overflow-y-auto rounded-lg border border-white/10 bg-black/20 p-4">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[90%] rounded-lg px-3 py-2 text-sm ${
                message.role === 'user' ? 'ml-auto bg-cyan-500/25 text-cyan-100' : 'bg-white/10 text-gray-200'
              }`}
            >
              {message.content}
            </div>
          ))}
          {isLoading && (
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm text-gray-200">
              <Loader2 size={14} className="animate-spin" /> Thinking...
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask: What projects are most backend-heavy?"
            className="w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white outline-none"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Ask
          </button>
        </form>
        {error && <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-300">{error}</div>}
      </div>
    </section>
  );
}
