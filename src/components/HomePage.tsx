import { useEffect, useMemo, useRef, useState } from 'react';
import chapters from '../data/chapters.json';
import type { Chapter, LearningStatus, ProgressMap } from '../types/hub';
import { chapterMatches, progressLabel } from '../lib/search';
import { navigate } from '../lib/router';
import { Icon } from './Icon';
import { ChapterCard } from './ChapterCard';

interface HomePageProps {
  progress: ProgressMap;
  recent: string[];
  nextChapter: Chapter;
  stats: { completed: number; learning: number; started: number; total: number };
  onVisit: (slug: string) => void;
  onStatusChange: (slug: string, status: LearningStatus) => void;
  onReset: () => void;
}

const stages = [
  { key: 'all', label: '全部阶段' },
  { key: 'grade8a', label: '八年级上' },
  { key: 'grade8b', label: '八年级下' },
  { key: 'grade9', label: '九年级' },
];

export function HomePage({ progress, recent, nextChapter, stats, onVisit, onStatusChange, onReset }: HomePageProps) {
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState('all');
  const [progressFilter, setProgressFilter] = useState('all');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = useMemo(() => chapters.filter((chapter) =>
    chapterMatches(chapter, query)
    && (stage === 'all' || chapter.stageKey === stage)
    && (progressFilter === 'all' || (progress[chapter.slug]?.status ?? 'not-started') === progressFilter)
  ), [query, stage, progressFilter, progress]);

  const recentChapters = recent.map((slug) => chapters.find((chapter) => chapter.slug === slug)).filter((chapter): chapter is Chapter => Boolean(chapter));
  const percent = Math.round(stats.completed / stats.total * 100);

  const openChapter = (slug: string) => {
    onVisit(slug);
    navigate(`/chapter/${slug}`);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="site-header">
        <a href="#/" className="brand" aria-label="返回系统首页">
          <span className="brand-mark"><Icon name="atom" size={23} /></span>
          <span><strong>互动物理</strong><small>PHYSICS LAB HUB</small></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex" aria-label="主导航">
          <a href="#overview" className="nav-link">学习总览</a>
          <a href="#chapters" className="nav-link">全部实验</a>
          <a href="#path" className="nav-link">学习路径</a>
        </nav>
        <a href="#chapters" className="header-cta">开始探索 <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section id="overview" className="hero-shell">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="hero-eyebrow"><span /> 人教版初中物理 · 互动学习空间</div>
            <h1>把抽象的物理，<br /><em>变成看得见的实验。</em></h1>
            <p className="hero-description">从机械运动到能源与可持续发展，在同一个空间里调参数、看现象、做探究，让每一次观察都有依据。</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={() => openChapter(nextChapter.slug)} className="hero-primary">
                {stats.started ? '继续学习' : '开始第一章'} <Icon name="arrowRight" size={18} />
              </button>
              <a href="#chapters" className="hero-secondary">浏览全部 23 个项目</a>
            </div>
            <div className="hero-stats">
              <div><strong>23</strong><span>互动实验项目</span></div>
              <div><strong>22</strong><span>教材单元</span></div>
              <div><strong>3</strong><span>学习阶段</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <svg className="orbit" viewBox="0 0 420 420" fill="none">
              <circle cx="210" cy="210" r="162" stroke="rgba(255,255,255,.1)" strokeDasharray="4 7" />
              <ellipse cx="210" cy="210" rx="162" ry="67" stroke="rgba(149,184,255,.28)" transform="rotate(-28 210 210)" />
              <ellipse cx="210" cy="210" rx="162" ry="67" stroke="rgba(142,214,200,.22)" transform="rotate(52 210 210)" />
              <circle cx="68" cy="292" r="7" fill="#8ed6c8" />
              <circle cx="345" cy="115" r="5" fill="#91b3ff" />
              <circle cx="302" cy="352" r="4" fill="#f8cd82" />
            </svg>
            <div className="atom-core"><Icon name="atom" size={74} /></div>
            <div className="formula-chip chip-one">v = <span>s / t</span></div>
            <div className="formula-chip chip-two">I = <span>U / R</span></div>
            <div className="formula-chip chip-three">p = <span>ρgh</span></div>
          </div>
        </section>

        <section className="dashboard-grid" aria-label="学习进度">
          <div className="panel progress-panel">
            <div className="progress-ring">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#e9eef6" strokeWidth="6" />
                <circle cx="40" cy="40" r="34" fill="none" stroke="#315de8" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${percent * 2.136} 213.6`} transform="rotate(-90 40 40)" />
              </svg>
              <strong>{percent}<small>%</small></strong>
            </div>
            <div><p className="panel-label">我的学习进度</p><h2>已完成 {stats.completed} / {stats.total} 个项目</h2><p className="panel-note">进度由你手动标记，仅保存在当前浏览器。</p></div>
            <button className="reset-button" onClick={onReset} title="清空手动学习状态，保留最近访问"><Icon name="reset" size={16} /> 重置进度</button>
          </div>
          <div className="panel next-panel">
            <div><p className="panel-label">下一步学习</p><h2>{nextChapter.title}</h2><p className="panel-note">{nextChapter.book}</p></div>
            <button onClick={() => openChapter(nextChapter.slug)} className="next-button" aria-label={`继续学习${nextChapter.title}`}><Icon name="arrowRight" size={20} /></button>
          </div>
        </section>

        {recentChapters.length > 0 && (
          <section className="recent-section" aria-labelledby="recent-title">
            <div className="section-heading compact"><div><p className="section-kicker">CONTINUE WHERE YOU LEFT OFF</p><h2 id="recent-title">最近访问</h2></div></div>
            <div className="recent-list">
              {recentChapters.slice(0, 4).map((chapter) => (
                <button key={chapter.slug} onClick={() => openChapter(chapter.slug)} className="recent-item">
                  <span className="recent-icon" style={{ color: chapter.color, background: `${chapter.color}12` }}><Icon name={chapter.icon} size={19} /></span>
                  <span className="min-w-0 flex-1 text-left"><strong>{chapter.title}</strong><small>{chapter.stage} · {progressLabel(progress[chapter.slug]?.status)}</small></span>
                  <Icon name="chevronRight" size={16} className="text-slate-300" />
                </button>
              ))}
            </div>
          </section>
        )}

        <section id="chapters" className="chapters-section">
          <div className="section-heading">
            <div><p className="section-kicker">EXPERIMENT LIBRARY</p><h2>选择你的实验</h2><p>沿着教材顺序学习，也可以直接搜索感兴趣的主题。</p></div>
            <div className="search-box"><Icon name="search" size={19} /><input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索章节、概念或技能…" aria-label="搜索物理实验" />{query ? <button onClick={() => setQuery('')} aria-label="清空搜索"><Icon name="close" size={16} /></button> : <kbd>/</kbd>}</div>
          </div>
          <div className="filter-row">
            <div className="stage-tabs" role="group" aria-label="按学习阶段筛选">
              {stages.map((item) => <button key={item.key} className={stage === item.key ? 'active' : ''} onClick={() => setStage(item.key)} aria-pressed={stage === item.key}>{item.label}</button>)}
            </div>
            <select className="progress-filter" value={progressFilter} onChange={(event) => setProgressFilter(event.target.value)} aria-label="按学习进度筛选">
              <option value="all">全部进度</option><option value="not-started">未开始</option><option value="learning">学习中</option><option value="completed">已完成</option>
            </select>
          </div>
          <div className="result-count" aria-live="polite">共 <strong>{filtered.length}</strong> 个实验项目</div>
          {filtered.length ? (
            <div className="chapter-grid">{filtered.map((chapter) => <ChapterCard key={chapter.slug} chapter={chapter} index={filtered.indexOf(chapter)} status={progress[chapter.slug]?.status} recent={recent.includes(chapter.slug)} onOpen={() => openChapter(chapter.slug)} onStatusChange={(status) => onStatusChange(chapter.slug, status)} />)}</div>
          ) : (
            <div className="empty-state"><Icon name="search" size={34} /><h3>没有找到匹配的实验</h3><p>试试“欧姆定律”“浮力”或“能源”等关键词。</p><button onClick={() => { setQuery(''); setStage('all'); setProgressFilter('all'); }}>查看全部项目</button></div>
          )}
        </section>

        <section id="path" className="path-section">
          <div className="section-heading"><div><p className="section-kicker">LEARNING PATH</p><h2>一条清晰的物理学习路径</h2><p>点击节点可直接进入对应章节，绿色节点表示已完成。</p></div><span className="path-total">已完成 {stats.completed} / 23</span></div>
          <div className="path-track">
            {chapters.map((chapter, index) => {
              const status = progress[chapter.slug]?.status;
              return <button key={chapter.slug} onClick={() => openChapter(chapter.slug)} className={`path-node ${status === 'completed' ? 'complete' : ''} ${status === 'learning' ? 'current' : ''}`} aria-label={`${index + 1}. ${chapter.title}，${progressLabel(status)}`}><span>{status === 'completed' ? <Icon name="check" size={14} /> : index + 1}</span><small>{chapter.title}</small></button>;
            })}
          </div>
        </section>

        <section className="about-section">
          <div><p className="section-kicker">HOW IT WORKS</p><h2>观察 · 实验 · 理解</h2></div>
          <div className="about-steps">
            <div><span>01</span><strong>进入实验</strong><p>选择一个章节，在页面内直接运行。</p></div>
            <div><span>02</span><strong>主动探究</strong><p>调节参数，观察现象、公式和图像的联动。</p></div>
            <div><span>03</span><strong>标记进度</strong><p>完成后手动标记，规划下一次学习。</p></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div><Icon name="atom" size={20} /><span>初中物理智能学习与互动实验系统</span></div><p>依据人教版教材组织 · 各章节为独立互动项目 · 进度保存在本机</p></footer>
    </div>
  );
}
