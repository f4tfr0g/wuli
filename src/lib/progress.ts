import { useCallback, useEffect, useMemo, useState } from 'react';
import chapters from '../data/chapters.json' with { type: 'json' };
import { STORAGE_KEY, type HubState, type LearningStatus } from '../types/hub';

const validSlugs = new Set(chapters.map((chapter) => chapter.slug));
const emptyState: HubState = { progress: {}, recent: [], lastChapter: null };

function readState(): HubState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<HubState>;
    const progress = Object.fromEntries(
      Object.entries(parsed.progress ?? {}).filter(([slug, value]) =>
        validSlugs.has(slug) && ['not-started', 'learning', 'completed'].includes(value.status)
      )
    ) as HubState['progress'];
    return {
      progress,
      recent: (parsed.recent ?? []).filter((item) => validSlugs.has(item.slug)).slice(0, 8),
      lastChapter: parsed.lastChapter && validSlugs.has(parsed.lastChapter) ? parsed.lastChapter : null,
    };
  } catch {
    return emptyState;
  }
}

export function useProgress() {
  const [state, setState] = useState<HubState>(readState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 浏览器禁用存储时，本次会话内仍可使用进度。
    }
  }, [state]);

  const visit = useCallback((slug: string) => {
    if (!validSlugs.has(slug)) return;
    const now = new Date().toISOString();
    setState((previous) => {
      const existing = previous.progress[slug];
      const nextStatus: LearningStatus = existing?.status === 'completed' ? 'completed' : 'learning';
      return {
        progress: { ...previous.progress, [slug]: { status: nextStatus, updatedAt: now } },
        recent: [{ slug, visitedAt: now }, ...previous.recent.filter((item) => item.slug !== slug)].slice(0, 8),
        lastChapter: slug,
      };
    });
  }, []);

  const setStatus = useCallback((slug: string, status: LearningStatus) => {
    if (!validSlugs.has(slug)) return;
    const now = new Date().toISOString();
    setState((previous) => ({
      ...previous,
      progress: {
        ...previous.progress,
        [slug]: { status, updatedAt: now },
      },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((previous) => ({ ...emptyState, recent: previous.recent, lastChapter: previous.lastChapter }));
  }, []);

  const stats = useMemo(() => {
    const values = Object.values(state.progress);
    return {
      completed: values.filter((item) => item.status === 'completed').length,
      learning: values.filter((item) => item.status === 'learning').length,
      started: values.filter((item) => item.status !== 'not-started').length,
      total: chapters.length,
    };
  }, [state.progress]);

  const nextChapter = useMemo(() => {
    const inProgress = chapters.find((chapter) => state.progress[chapter.slug]?.status === 'learning');
    if (inProgress) return inProgress;
    return chapters.find((chapter) => !state.progress[chapter.slug] || state.progress[chapter.slug].status === 'not-started')
      ?? chapters[0];
  }, [state.progress]);

  return { state, stats, nextChapter, visit, setStatus, resetProgress };
}
