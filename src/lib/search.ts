import chapters from '../data/chapters.json' with { type: 'json' };

export function normalizeSearch(value: string) {
  return value.trim().toLocaleLowerCase('zh-CN').replace(/\s+/g, '');
}

export function chapterMatches(chapter: (typeof chapters)[number], query: string) {
  const term = normalizeSearch(query);
  if (!term) return true;
  return normalizeSearch([chapter.title, chapter.book, chapter.stage, chapter.unit, chapter.summary, ...chapter.skills].join(' '))
    .includes(term);
}

export function progressLabel(status?: string) {
  return status === 'completed' ? '已完成' : status === 'learning' ? '学习中' : '未开始';
}
