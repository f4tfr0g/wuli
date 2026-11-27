import { useEffect } from 'react';
import chapters from './data/chapters.json';
import { HomePage } from './components/HomePage';
import { Workspace } from './components/Workspace';
import { useHashRoute } from './lib/router';
import { useProgress } from './lib/progress';
import { Icon } from './components/Icon';
import type { LearningStatus } from './types/hub';

export default function App() {
  const { chapterSlug } = useHashRoute();
  const { state, stats, nextChapter, visit, setStatus, resetProgress } = useProgress();
  const chapter = chapters.find((item) => item.slug === chapterSlug);

  useEffect(() => {
    document.title = chapter ? `${chapter.title} · 互动物理` : '初中物理智能学习与互动实验系统';
  }, [chapter]);

  const updateStatus = (slug: string, status: LearningStatus) => setStatus(slug, status);
  const clearProgress = () => {
    if (window.confirm('确定清空手动学习状态吗？最近访问记录会保留，各实验内部记录不受影响。')) resetProgress();
  };

  if (chapter) return <Workspace chapter={chapter} progress={state.progress} onVisit={visit} onStatusChange={updateStatus} />;

  return (
    <>
      <HomePage
        progress={state.progress}
        recent={state.recent.map((item) => item.slug)}
        nextChapter={nextChapter}
        stats={stats}
        onVisit={visit}
        onStatusChange={updateStatus}
        onReset={clearProgress}
      />
      {chapterSlug && (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm shadow-card">
          <Icon name="close" size={17} className="text-slate-400" />未找到该实验，<a href="#/" className="font-semibold text-brand-600">返回总览</a>
        </div>
      )}
    </>
  );
}
