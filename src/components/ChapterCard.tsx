import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { progressLabel } from '../lib/search';
import type { Chapter, LearningStatus } from '../types/hub';

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
  status?: LearningStatus;
  recent?: boolean;
  onOpen: () => void;
  onStatusChange: (status: LearningStatus) => void;
}

export function ChapterCard({ chapter, index, status = 'not-started', recent, onOpen, onStatusChange }: ChapterCardProps) {
  return (
    <article
      className="chapter-card group"
      style={{ '--accent': chapter.color, '--delay': `${Math.min(index, 12) * 35}ms` } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-3">
        <button
          onClick={onOpen}
          className="flex min-w-0 items-start gap-3 rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
          aria-label={`进入${chapter.title}互动实验`}
        >
          <span className="chapter-icon"><Icon name={chapter.icon} size={23} /></span>
          <span className="min-w-0">
            <span className="mb-1 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-slate-400">{chapter.stage}</span>
              {recent && <span className="rounded bg-brand-50 px-1.5 py-0.5 text-[10px] text-brand-600">最近访问</span>}
            </span>
            <h3 className="text-[17px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-600">{chapter.title}</h3>
          </span>
        </button>
        <span className={`status-dot status-${status}`} title={progressLabel(status)} aria-label={progressLabel(status)} />
      </div>
      <p className="mt-4 min-h-[42px] text-[13px] leading-6 text-slate-500">{chapter.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {chapter.skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value as LearningStatus)}
          aria-label={`更新${chapter.title}学习状态`}
          className="status-select"
        >
          <option value="not-started">未开始</option>
          <option value="learning">学习中</option>
          <option value="completed">已完成</option>
        </select>
        <button onClick={onOpen} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-all hover:gap-2.5">
          进入实验 <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
