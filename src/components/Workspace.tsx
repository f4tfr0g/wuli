import { useEffect, useMemo, useRef, useState } from 'react';
import chapters from '../data/chapters.json';
import type { Chapter, LearningStatus, ProgressMap } from '../types/hub';
import { progressLabel } from '../lib/search';
import { navigate } from '../lib/router';
import { Icon } from './Icon';

interface WorkspaceProps {
  chapter: Chapter;
  progress: ProgressMap;
  onVisit: (slug: string) => void;
  onStatusChange: (slug: string, status: LearningStatus) => void;
}

export function Workspace({ chapter, progress, onVisit, onStatusChange }: WorkspaceProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [frameKey, setFrameKey] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const labUrl = `${import.meta.env.BASE_URL}labs/${chapter.slug}/index.html`;
  const standaloneUrl = labUrl;

  useEffect(() => {
    onVisit(chapter.slug);
    document.title = `${chapter.title} · 互动物理`;
  }, [chapter.slug, onVisit]);

  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  const chapterIndex = chapters.findIndex((item) => item.slug === chapter.slug);
  const previous = chapters[chapterIndex - 1];
  const next = chapters[chapterIndex + 1];
  const groups = useMemo(() => {
    const result: { label: string; chapters: Chapter[] }[] = [];
    chapters.forEach((item) => {
      let group = result.find((entry) => entry.label === item.stage);
      if (!group) { group = { label: item.stage, chapters: [] }; result.push(group); }
      group.chapters.push(item);
    });
    return result;
  }, []);

  const switchChapter = (slug: string) => {
    onVisit(slug);
    navigate(`/chapter/${slug}`);
    window.scrollTo({ top: 0 });
  };

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await containerRef.current?.requestFullscreen();
  };

  return (
    <section ref={containerRef} className={`workspace ${fullscreen ? 'is-fullscreen' : ''}`}>
      <header className="workspace-header">
        <a href="#/" className="brand"><span className="brand-mark"><Icon name="atom" size={21} /></span><span><strong>互动物理</strong><small>返回学习总览</small></span></a>
        <div className="chapter-switcher">
          <span className="switcher-icon" style={{ color: chapter.color }}><Icon name={chapter.icon} size={19} /></span>
          <select value={chapter.slug} onChange={(event) => switchChapter(event.target.value)} aria-label="切换物理章节">
            {groups.map((group) => <optgroup key={group.label} label={group.label}>{group.chapters.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}</optgroup>)}
          </select>
        </div>
        <div className="workspace-actions">
          <select className="workspace-status" value={progress[chapter.slug]?.status ?? 'not-started'} onChange={(event) => onStatusChange(chapter.slug, event.target.value as LearningStatus)} aria-label="更新本章学习状态">
            <option value="not-started">未开始</option><option value="learning">学习中</option><option value="completed">已完成</option>
          </select>
          <button onClick={() => setFrameKey((key) => key + 1)} title="重新加载实验" aria-label="重新加载实验"><Icon name="reset" size={18} /></button>
          <button onClick={toggleFullscreen} title={fullscreen ? '退出全屏' : '全屏实验'} aria-label={fullscreen ? '退出全屏' : '全屏实验'}><Icon name={fullscreen ? 'minimize' : 'maximize'} size={18} /></button>
          <a href={standaloneUrl} target="_blank" rel="noopener noreferrer" title="在新窗口独立打开" aria-label="在新窗口独立打开"><Icon name="external" size={18} /></a>
        </div>
      </header>
      <div className="workspace-meta">
        <div><span style={{ background: chapter.color }} />{chapter.stage}<b>·</b>{chapter.book}</div>
        <p>{chapter.summary}</p>
        <span className="saved-state"><Icon name="check" size={14} /> 当前状态：{progressLabel(progress[chapter.slug]?.status)} · 手动记录</span>
      </div>
      <div className="frame-shell">
        <iframe key={`${chapter.slug}-${frameKey}`} src={labUrl} title={`${chapter.title}互动实验`} allow="fullscreen" loading="eager" />
      </div>
      <nav className="chapter-pagination" aria-label="相邻章节">
        {previous ? <button onClick={() => switchChapter(previous.slug)}><Icon name="arrowLeft" size={18} /><span><small>上一项目</small><strong>{previous.title}</strong></span></button> : <span />}
        <a href="#/"><Icon name="grid" size={17} /> 全部实验</a>
        {next ? <button className="next" onClick={() => switchChapter(next.slug)}><span><small>下一项目</small><strong>{next.title}</strong></span><Icon name="arrowRight" size={18} /></button> : <span />}
      </nav>
    </section>
  );
}
