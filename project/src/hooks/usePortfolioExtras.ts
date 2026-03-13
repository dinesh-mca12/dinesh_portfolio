import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  CaseStudyContent,
  defaultChangelog,
  defaultFAQ,
  defaultNowUpdates,
  defaultTestimonials,
  defaultWritingPosts,
  FAQItem,
  NowUpdate,
  Testimonial,
  WritingPost,
} from '../config/site';
import { useProjects, usePublications } from './useSupabaseData';

interface UseStateResult<T> {
  data: T;
  loading: boolean;
}

export function useTestimonials(): UseStateResult<Testimonial[]> {
  const [data, setData] = useState<Testimonial[]>(defaultTestimonials);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: rows, error } = await supabase
        .from('testimonials')
        .select('id, name, role, company, quote')
        .order('display_order', { ascending: true });

      if (!error && rows && rows.length > 0) {
        setData(rows as Testimonial[]);
      }
      setLoading(false);
    }

    load();
  }, []);

  return { data, loading };
}

export function useNowUpdates(): UseStateResult<NowUpdate[]> {
  const [data, setData] = useState<NowUpdate[]>(defaultNowUpdates);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: rows, error } = await supabase
        .from('now_updates')
        .select('id, title, status, detail')
        .order('display_order', { ascending: true });

      if (!error && rows && rows.length > 0) {
        setData(rows as NowUpdate[]);
      }
      setLoading(false);
    }

    load();
  }, []);

  return { data, loading };
}

export function useWritingPosts(): UseStateResult<WritingPost[]> {
  const [data, setData] = useState<WritingPost[]>(defaultWritingPosts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: rows, error } = await supabase
        .from('writing_posts')
        .select('id, slug, title, summary, published_at, tags, content')
        .order('published_at', { ascending: false });

      if (!error && rows && rows.length > 0) {
        const mapped = rows.map((row) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          summary: row.summary,
          publishedAt: row.published_at,
          tags: row.tags || [],
          content: row.content,
        }));
        setData(mapped as WritingPost[]);
      }
      setLoading(false);
    }

    load();
  }, []);

  return { data, loading };
}

export function useChangelog(): UseStateResult<typeof defaultChangelog> {
  const [data, setData] = useState(defaultChangelog);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: rows, error } = await supabase
        .from('changelog_entries')
        .select('id, date, title, details, type')
        .order('date', { ascending: false });

      if (!error && rows && rows.length > 0) {
        setData(rows as typeof defaultChangelog);
      }
      setLoading(false);
    }

    load();
  }, []);

  return { data, loading };
}

export function useFaq(): UseStateResult<FAQItem[]> {
  const [data, setData] = useState<FAQItem[]>(defaultFAQ);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: rows, error } = await supabase
        .from('faqs')
        .select('id, question, answer')
        .order('display_order', { ascending: true });

      if (!error && rows && rows.length > 0) {
        setData(rows as FAQItem[]);
      }
      setLoading(false);
    }

    load();
  }, []);

  return { data, loading };
}

export function useCaseStudy(projectId: string | undefined): UseStateResult<CaseStudyContent | null> {
  const [data, setData] = useState<CaseStudyContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!projectId) {
        setLoading(false);
        return;
      }

      const { data: row, error } = await supabase
        .from('project_case_studies')
        .select('problem, constraints, architecture, tradeoffs, outcomes')
        .eq('project_id', projectId)
        .maybeSingle();

      if (!error && row) {
        setData({
          problem: row.problem,
          constraints: row.constraints || [],
          architecture: row.architecture || [],
          tradeOffs: row.tradeoffs || [],
          outcomes: row.outcomes || [],
        });
      }
      setLoading(false);
    }

    load();
  }, [projectId]);

  return { data, loading };
}

interface LiveMetrics {
  githubCommitsThisMonth: number | null;
  projectViews: number | null;
  contactSubmissions: number | null;
  publicationCitations: number | null;
}

export function useLiveMetrics(githubUsername: string) {
  const [metrics, setMetrics] = useState<LiveMetrics>({
    githubCommitsThisMonth: null,
    projectViews: null,
    contactSubmissions: null,
    publicationCitations: null,
  });
  const [loading, setLoading] = useState(true);
  const { publications } = usePublications();
  const { projects } = useProjects();

  const monthStart = useMemo(() => {
    const now = new Date();
    return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-01`;
  }, []);

  useEffect(() => {
    async function load() {
      const next: LiveMetrics = {
        githubCommitsThisMonth: null,
        projectViews: null,
        contactSubmissions: null,
        publicationCitations: null,
      };

      try {
        const commitResponse = await fetch(
          `https://api.github.com/search/commits?q=author:${githubUsername}+committer-date:>=${monthStart}`,
          {
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        );
        if (commitResponse.ok) {
          const commitJson = await commitResponse.json();
          next.githubCommitsThisMonth = commitJson.total_count ?? 0;
        }
      } catch {
        next.githubCommitsThisMonth = null;
      }

      const { count: viewsCount } = await supabase
        .from('project_views')
        .select('id', { count: 'exact', head: true });
      next.projectViews = typeof viewsCount === 'number' ? viewsCount : null;

      const { count: contactCount } = await supabase
        .from('contact_messages')
        .select('id', { count: 'exact', head: true });
      next.contactSubmissions = typeof contactCount === 'number' ? contactCount : null;

      const doiList = publications.map((p) => p.doi).filter((doi): doi is string => Boolean(doi));
      if (doiList.length > 0) {
        let citationSum = 0;
        for (const doi of doiList.slice(0, 15)) {
          try {
            const cleanDoi = doi.toLowerCase().startsWith('10.') ? doi : doi.replace(/^https?:\/\/doi.org\//i, '');
            const response = await fetch(`https://api.openalex.org/works/https://doi.org/${cleanDoi}`);
            if (response.ok) {
              const json = await response.json();
              citationSum += Number(json.cited_by_count || 0);
            }
          } catch {
            continue;
          }
        }
        next.publicationCitations = citationSum;
      } else {
        next.publicationCitations = 0;
      }

      // Keep a sensible fallback when the project_views table is not available yet.
      if (next.projectViews === null) {
        next.projectViews = Number(localStorage.getItem('portfolio-local-views') || '0');
      }

      setMetrics(next);
      setLoading(false);
    }

    if (projects) {
      load();
    }
  }, [githubUsername, monthStart, publications, projects]);

  return { metrics, loading };
}
