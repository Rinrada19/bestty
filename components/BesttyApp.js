import React, { useState, useMemo } from 'react';
import { PollyTokens } from '../lib/tokens';
import { PollyTabBar } from './primitives';
import {
  HomeScreen, LessonsScreen, LessonHub, ContentScreen, ChatStoryScreen,
} from './screens-a';
import {
  VocabScreen, QuizScreen, GameScreen, AIChatScreen, QuestsScreen, ProfileScreen,
} from './screens-b';

export function buildTheme(themeKey = 'blossom') {
  const t = PollyTokens.themes[themeKey] || PollyTokens.themes.blossom;
  return {
    ...t,
    fontDisplay: PollyTokens.fonts.display,
    fontText:    PollyTokens.fonts.text,
    fontCJK:     PollyTokens.fonts.cjk,
    langColors:  PollyTokens.langColors,
    langNameMap: PollyTokens.langName,
  };
}

export default function BesttyApp({ initialScreen = 'home', T, mascotOn = true }) {
  const [screen, setScreen] = useState(initialScreen);
  const [focusLang, setFocusLang] = useState('JA');
  const [visibleLangs, setVisibleLangs] = useState(['EN','ZH','JA','KO']);
  const [state, setState] = useState({ user:'Mina', xp:1240, streak:12, gems:38, done:['content'] });

  const toggleLang = (l) => setVisibleLangs(v => v.includes(l) ? v.filter(x=>x!==l) : [...v, l]);
  const go = (s) => setScreen(s);
  const props = { T, go, state, setState, focusLang, setFocusLang, visibleLangs, toggleLang, mascotOn };

  let content;
  switch (screen) {
    case 'home':       content = <HomeScreen {...props}/>; break;
    case 'learn':      content = <LessonsScreen {...props}/>; break;
    case 'lessonHub':  content = <LessonHub {...props}/>; break;
    case 'content':    content = <ContentScreen {...props}/>; break;
    case 'chatStory':  content = <ChatStoryScreen {...props}/>; break;
    case 'vocab':      content = <VocabScreen {...props}/>; break;
    case 'quiz':       content = <QuizScreen {...props}/>; break;
    case 'game':       content = <GameScreen {...props}/>; break;
    case 'chat':       content = <AIChatScreen {...props}/>; break;
    case 'questsTab':  content = <QuestsScreen {...props}/>; break;
    case 'me':         content = <ProfileScreen {...props}/>; break;
    default:           content = <HomeScreen {...props}/>;
  }

  const showTabs = ['home','learn','questsTab','chat','me'].includes(screen);
  const tabActive = ({home:'home', learn:'learn', questsTab:'game', chat:'chat', me:'me'})[screen];

  return (
    <div style={{ width:'100%', height:'100%', overflow:'hidden', position:'relative',
      background:T.bg, color:T.ink, fontFamily:T.fontText }}>
      <div style={{ height:'100%', overflowY:'auto' }}>{content}</div>
      {showTabs && <PollyTabBar active={tabActive} T={T} onChange={(k) => {
        const map = { home:'home', learn:'learn', game:'questsTab', chat:'chat', me:'me' };
        go(map[k]);
      }}/>}
    </div>
  );
}
