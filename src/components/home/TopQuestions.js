import TopTabs from './TopTabs';
import { TRACKS, rankedQuestions, sizesFor } from '@/lib/top-questions';

const slim = ({ id, title, topic, difficulty }) => ({ id, title, topic, difficulty });
const tilesFor = (key, label) => sizesFor(key).map((n) => ({ href: `/top-questions/${key}/${n}`, n, label }));

function regularTab(key) {
  const all = rankedQuestions(key);
  return { key, name: TRACKS[key].name, total: all.length, tiles: tilesFor(key, 'questions'), preview: all.slice(0, 5).map(slim) };
}

// The top question of each core subject, plus one random question from the rest of their lists
function coreTab() {
  const keys = Object.keys(TRACKS).filter((k) => TRACKS[k].category === 'core');
  const lists = keys.map((k) => rankedQuestions(k));
  const firsts = lists.flatMap((list) => list.slice(0, 1));
  const rest = lists.flatMap((list) => list.slice(1, 35));
  const extra = rest[Math.floor(Math.random() * rest.length)];

  return {
    key: 'core',
    name: 'Core subjects',
    total: lists.reduce((sum, list) => sum + list.length, 0),
    tiles: keys.flatMap((k) => tilesFor(k, TRACKS[k].name)),
    preview: [...firsts, ...(extra ? [extra] : [])].map(slim),
  };
}

export default function TopQuestions() {
  const tabs = [regularTab('ai'), regularTab('ml'), regularTab('all'), coreTab(), regularTab('hr')];
  return <TopTabs tabs={tabs.filter((t) => t.total > 0)} />;
}