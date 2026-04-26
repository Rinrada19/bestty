import React, { useState, useEffect, useRef } from 'react';
import { Ic, PollyHeader, Pill, StatStrip, Card, PrimaryBtn, SoftBtn, LangChip, Bar } from './primitives';
import Mascot from './Mascot';
import { LessonData } from '../lib/tokens';
// Polly screens part 1: Home, Lessons, LessonHub, Content, ChatStory

// ─────────────────────────────────────────────────────────
// HOME / DASHBOARD
// ─────────────────────────────────────────────────────────
function HomeScreen({ T, go, state, mascotOn }) {
  const langs = ['EN','ZH','JA','KO'];
  return (
    <div style={{ paddingBottom: 100 }}>
      <PollyHeader T={T}
        title={`Hi, ${state.user} 🌸`}
        sub="Let's keep the streak alive"
        right={<button onClick={() => go('me')} style={{
          width: 36, height: 36, borderRadius: 18,
          background: T.lilac, color: '#fff', border: 'none', fontWeight: 800,
          fontFamily: T.fontText, cursor: 'pointer',
        }}>{state.user[0]}</button>}
      />

      <div style={{ padding: '0 20px 12px' }}>
        <StatStrip T={T} xp={state.xp} streak={state.streak} gems={state.gems} />
      </div>

      {/* Hero card with mascot + daily goal */}
      <div style={{ padding: '8px 20px' }}>
        <Card T={T} style={{
          background: `linear-gradient(135deg, ${T.cream}, ${T.peach}55)`,
          border: `1px solid ${T.peach}66`, padding: 18,
        }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            {mascotOn && <Mascot size={76} mood="wave" accent="#fec1b6" hat={T.mint} />}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: T.muted, fontWeight: 700, letterSpacing: '0.06em' }}>DAILY GOAL</div>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 20, color: T.ink, marginTop: 2 }}>
                15 / 25 XP today
              </div>
              <div style={{ marginTop: 8 }}>
                <Bar value={0.6} T={T} color={T.rose} bg="#fff" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Languages strip */}
      <div style={{ padding: '12px 20px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: T.fontDisplay, fontSize: 17, color: T.ink, fontWeight: 600 }}>Your languages</div>
        <span style={{ fontSize: 12, color: T.muted, fontWeight: 700 }}>4 active</span>
      </div>

      <div style={{ display: 'flex', gap: 10, padding: '0 20px', overflowX: 'auto', paddingBottom: 4 }}>
        {langs.map((l, i) => {
          const c = T.langColors[l];
          const prog = [0.62, 0.34, 0.21, 0.08][i];
          return (
            <div key={l} style={{
              minWidth: 110, padding: 14, borderRadius: 18,
              background: '#fff', border: `1px solid ${T.border}`,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `${c}26`, color: c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontFamily: T.fontText, fontSize: 13,
              }}>{l}</div>
              <div style={{ marginTop: 10, fontSize: 13, color: T.ink, fontWeight: 700 }}>
                {T.langNameMap[l]}
              </div>
              <div style={{ marginTop: 8 }}>
                <Bar value={prog} T={T} color={c} height={5}/>
              </div>
              <div style={{ marginTop: 4, fontSize: 10, color: T.muted, fontWeight: 700 }}>
                Level A1 · {Math.round(prog*100)}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Continue learning */}
      <div style={{ padding: '20px 20px 6px', fontFamily: T.fontDisplay, fontSize: 17, color: T.ink, fontWeight: 600 }}>Continue learning</div>
      <div style={{ padding: '0 20px' }}>
        <Card T={T} style={{ padding: 0, overflow: 'hidden' }}>
          <button onClick={() => go('lessonHub')} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: 14,
            background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: `linear-gradient(135deg, ${T.pink}, ${T.rose})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 700,
            }}>1</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, letterSpacing: '0.05em' }}>CHAPTER 1 · A1</div>
              <div style={{ fontSize: 15, color: T.ink, fontWeight: 700, marginTop: 2 }}>Hello & Introductions</div>
              <div style={{ marginTop: 6 }}>
                <Bar value={0.4} T={T} color={T.rose} height={6}/>
              </div>
            </div>
            <div style={{
              width: 36, height: 36, borderRadius: 18,
              background: T.cream, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: T.rose,
            }}>{Ic.play(T.rose)}</div>
          </button>
        </Card>
      </div>

      {/* Quick actions */}
      <div style={{ padding: '20px 20px 6px', fontFamily: T.fontDisplay, fontSize: 17, color: T.ink, fontWeight: 600 }}>Quick warm-up</div>
      <div style={{ padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button onClick={() => go('chat')} style={{
          padding: 14, borderRadius: 18, background: `${T.lilac}1a`, color: T.ink,
          border: `1px solid ${T.lilac}40`, fontFamily: T.fontText, textAlign: 'left', cursor: 'pointer',
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: T.lilac, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
            {Ic.chat('#fff')}
          </div>
          <div style={{ fontWeight: 800, fontSize: 13 }}>Talk to AI tutor</div>
          <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>Free conversation</div>
        </button>
        <button onClick={() => go('vocab')} style={{
          padding: 14, borderRadius: 18, background: `${T.mint}1a`, color: T.ink,
          border: `1px solid ${T.mint}40`, fontFamily: T.fontText, textAlign: 'left', cursor: 'pointer',
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: T.mint, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
            fontFamily: T.fontText, fontWeight: 800 }}>あ</div>
          <div style={{ fontWeight: 800, fontSize: 13 }}>Review vocab</div>
          <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>12 cards due</div>
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// LESSONS LIST (path / map)
// ─────────────────────────────────────────────────────────
function LessonsScreen({ T, go }) {
  const lessons = [
    { id: 1, title: 'Hello & Introductions', xp: 25, status: 'progress', icon: '👋' },
    { id: 2, title: 'Numbers & Time',         xp: 30, status: 'locked',   icon: '⏰' },
    { id: 3, title: 'Family & People',        xp: 30, status: 'locked',   icon: '👨‍👩‍👧' },
    { id: 4, title: 'Food & Ordering',        xp: 35, status: 'locked',   icon: '🍜' },
    { id: 5, title: 'Travel Basics',          xp: 35, status: 'locked',   icon: '🧳' },
  ];
  return (
    <div style={{ paddingBottom: 100 }}>
      <PollyHeader T={T} title="Path · Level A1" sub="Chapter 1 of 12 in progress" />
      <div style={{ padding: '0 20px 14px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['A1','A2','B1','B2','C1','C2'].map((lvl, i) => (
          <Pill key={lvl} bg={i===0?T.rose:'#fff'} color={i===0?'#fff':T.muted}
            style={{ border: i===0 ? 'none' : `1px solid ${T.border}` }}>{lvl}</Pill>
        ))}
      </div>

      <div style={{ padding: '0 20px', position: 'relative' }}>
        {/* zig-zag stages */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, pointerEvents: 'none' }}>
          <svg width="100%" height="100%" preserveAspectRatio="none" style={{ display: 'block' }}>
            <defs>
              <pattern id="dots" patternUnits="userSpaceOnUse" width="6" height="6">
                <circle cx="3" cy="3" r="1.5" fill={T.peach}/>
              </pattern>
            </defs>
          </svg>
        </div>

        {lessons.map((l, i) => {
          const align = i % 2 === 0 ? 'flex-start' : 'flex-end';
          const isCurrent = l.status === 'progress';
          const isLocked = l.status === 'locked';
          return (
            <div key={l.id} style={{ display: 'flex', justifyContent: align, marginBottom: 20 }}>
              <button
                onClick={() => !isLocked && go('lessonHub')}
                disabled={isLocked}
                style={{
                  width: '78%', display: 'flex', alignItems: 'center', gap: 12, padding: 14,
                  borderRadius: 22, background: '#fff',
                  border: isCurrent ? `2px solid ${T.rose}` : `1px solid ${T.border}`,
                  boxShadow: isCurrent ? `0 6px 18px ${T.rose}33` : '0 2px 8px rgba(0,0,0,0.04)',
                  opacity: isLocked ? 0.55 : 1, cursor: isLocked ? 'default' : 'pointer',
                  fontFamily: T.fontText, textAlign: 'left',
                }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 18,
                  background: isLocked ? '#f3eef0' : `linear-gradient(135deg, ${T.cream}, ${T.peach})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26,
                }}>{isLocked ? Ic.lock(T.muted) : l.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: T.muted, fontWeight: 700 }}>CHAPTER {l.id}</div>
                  <div style={{ fontSize: 14, color: T.ink, fontWeight: 700, marginTop: 2 }}>{l.title}</div>
                  <div style={{ fontSize: 11, color: T.muted, marginTop: 4 }}>+{l.xp} XP</div>
                </div>
                {isCurrent && <Pill bg={T.rose} color="#fff" size="sm">START</Pill>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// LESSON HUB — 4 sections (Content / Quiz / Game / AI)
// ─────────────────────────────────────────────────────────
function LessonHub({ T, go, state, mascotOn }) {
  const sections = [
    { key: 'content', label: 'Lesson Content', sub: 'Explanation · Chat story · Vocab', color: T.pink, dst: 'content', done: state.done.includes('content') },
    { key: 'quiz',    label: 'Quiz',           sub: '50 grammar + 50 vocab',           color: T.rose, dst: 'quiz',    done: state.done.includes('quiz') },
    { key: 'game',    label: 'Game',           sub: 'Tap, drag, match',               color: T.lilac, dst: 'game',    done: state.done.includes('game') },
    { key: 'ai',      label: 'AI Conversation', sub: 'Voice + chat practice',         color: T.mint, dst: 'chat',    done: state.done.includes('ai') },
  ];
  return (
    <div style={{ paddingBottom: 100 }}>
      <PollyHeader T={T}
        title="Hello & Introductions"
        sub="Chapter 1 · Level A1 · 8 min"
        left={<button onClick={() => go('learn')} style={btnIcon(T)}>{Ic.back()}</button>}
      />

      <div style={{ padding: '0 20px 14px' }}>
        <Card T={T} style={{
          background: `linear-gradient(135deg, ${T.lilac}22, ${T.pink}22)`,
          border: `1px solid ${T.pink}40`, padding: 16,
        }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            {mascotOn && <Mascot size={64} mood="study" accent="#fec1b6" hat={T.mint} />}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, letterSpacing: '0.06em' }}>YOUR PROGRESS</div>
              <div style={{ marginTop: 6 }}>
                <Bar value={state.done.length / 4} T={T} color={T.rose} bg="#fff" height={8}/>
              </div>
              <div style={{ marginTop: 8, fontSize: 12, color: T.ink, fontWeight: 700 }}>
                {state.done.length} of 4 sections complete · +25 XP
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ padding: '0 20px', display: 'grid', gap: 10 }}>
        {sections.map((s, i) => (
          <button key={s.key} onClick={() => go(s.dst)} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: 16,
            borderRadius: 22, background: '#fff', border: `1px solid ${T.border}`,
            cursor: 'pointer', fontFamily: T.fontText, textAlign: 'left',
            position: 'relative',
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14, background: `${s.color}22`,
              color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.fontDisplay, fontSize: 18, fontWeight: 700,
            }}>{i+1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, color: T.ink, fontWeight: 700 }}>{s.label}</div>
              <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{s.sub}</div>
            </div>
            {s.done ? (
              <div style={{
                width: 28, height: 28, borderRadius: 14, background: T.rose,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{Ic.check()}</div>
            ) : (
              <div style={{
                width: 28, height: 28, borderRadius: 14, background: '#f5eff1',
                color: T.muted, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>›</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// LESSON CONTENT — Explanation + multi-language
// ─────────────────────────────────────────────────────────
function ContentScreen({ T, go, state, setState, focusLang, setFocusLang, visibleLangs, toggleLang }) {
  const L = LessonData;
  return (
    <div style={{ paddingBottom: 120 }}>
      <PollyHeader T={T}
        title="Lesson Content"
        sub="Section 1 of 4"
        left={<button onClick={() => go('lessonHub')} style={btnIcon(T)}>{Ic.back()}</button>}
        right={<Pill bg={T.cream} color={T.ink}>📖 Read</Pill>}
      />

      {/* Language toggles */}
      <div style={{ padding: '0 20px 12px' }}>
        <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 6 }}>SHOW LANGUAGES</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['EN','ZH','JA','KO'].map(l => (
            <LangChip key={l} code={l} T={T} active={visibleLangs.includes(l)} onClick={() => toggleLang(l)} />
          ))}
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 11, color: T.muted, fontWeight: 700, alignSelf: 'center' }}>FOCUS</span>
          {['EN','ZH','JA','KO'].map(l => (
            <button key={l} onClick={() => setFocusLang(l)} style={{
              padding: '4px 8px', borderRadius: 8, fontSize: 11, fontWeight: 800,
              border: 'none', cursor: 'pointer',
              background: focusLang === l ? T.langColors[l] : 'transparent',
              color: focusLang === l ? '#fff' : T.muted,
              fontFamily: T.fontText,
            }}>{l}</button>
          ))}
        </div>
      </div>

      {/* Explanation card */}
      <div style={{ padding: '0 20px 14px' }}>
        <Card T={T} padded={false} style={{ overflow: 'hidden' }}>
          <div style={{
            padding: '16px 18px',
            background: `linear-gradient(180deg, ${T.cream}, #fff)`,
          }}>
            <div style={{ fontSize: 11, color: T.rose, fontWeight: 800, letterSpacing: '0.08em' }}>CONCEPT</div>
            <div style={{ fontFamily: T.fontDisplay, fontSize: 22, color: T.ink, marginTop: 4 }}>
              Greeting & self-introduction
            </div>
            <p style={{ fontSize: 13, color: T.muted, marginTop: 8, lineHeight: 1.5, margin: '8px 0 0' }}>
              In all four languages, greetings come first. Self-introductions usually follow a fixed pattern:
              <strong style={{ color: T.ink }}> [Greeting] → [Name] → [Origin] </strong>.
              Each language uses different politeness markers — pay attention to the suffix.
            </p>
          </div>
        </Card>
      </div>

      {/* Phrases */}
      <div style={{ padding: '0 20px', display: 'grid', gap: 12 }}>
        {L.phrases.map(p => (
          <Card key={p.id} T={T} padded={false}>
            <div style={{ padding: '12px 16px 8px', borderBottom: `1px solid ${T.border}` }}>
              <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, letterSpacing: '0.06em' }}>PHRASE · {p.concept.toUpperCase()}</div>
            </div>
            <div style={{ padding: '6px 16px 12px' }}>
              {['EN','ZH','JA','KO'].filter(l => visibleLangs.includes(l)).map(l => {
                const isFocus = focusLang === l;
                const c = T.langColors[l];
                return (
                  <div key={l} style={{
                    display: 'flex', gap: 10, padding: '10px 0',
                    borderBottom: `1px dashed ${T.border}`, alignItems: 'flex-start',
                  }}>
                    <div style={{
                      width: 30, padding: '2px 0', textAlign: 'center',
                      borderRadius: 8, background: `${c}1a`, color: c,
                      fontSize: 10, fontWeight: 800, fontFamily: T.fontText, letterSpacing: '0.05em',
                    }}>{l}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: isFocus ? 18 : 15, fontWeight: isFocus ? 700 : 600,
                        color: T.ink, lineHeight: 1.4,
                        fontFamily: l === 'EN' ? T.fontText : T.fontCJK,
                      }}>{p[l].text}</div>
                      <div style={{ fontSize: 11, color: T.muted, marginTop: 3, fontFamily: 'ui-monospace, monospace' }}>
                        {p[l].pron}
                      </div>
                    </div>
                    <button style={{
                      width: 32, height: 32, borderRadius: 16, border: `1px solid ${T.border}`,
                      background: '#fff', color: c, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{Ic.speak(c)}</button>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <PrimaryBtn T={T} onClick={() => { setState(s => ({...s, done: [...new Set([...s.done,'content'])]})); go('chatStory'); }}>
          Continue to Chat Story →
        </PrimaryBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// CHAT STORY (chat novel)
// ─────────────────────────────────────────────────────────
function ChatStoryScreen({ T, go, focusLang, setFocusLang }) {
  const story = LessonData.chatStory;
  const [revealed, setRevealed] = useState({});
  const [shown, setShown] = useState(2);

  const reveal = (i) => setRevealed(r => ({ ...r, [i]: !r[i] }));

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', height: '100%',
      background: `linear-gradient(180deg, ${T.cream}, #fff)`,
    }}>
      <PollyHeader T={T}
        title={story.title}
        sub="Chat story · tap to reveal translation"
        left={<button onClick={() => go('content')} style={btnIcon(T)}>{Ic.back()}</button>}
        right={
          <div style={{ display: 'flex', gap: 4 }}>
            {['EN','ZH','JA','KO'].map(l => (
              <button key={l} onClick={() => setFocusLang(l)} style={{
                padding: '3px 7px', borderRadius: 8, fontSize: 10, fontWeight: 800,
                border: 'none', cursor: 'pointer',
                background: focusLang === l ? T.langColors[l] : 'transparent',
                color: focusLang === l ? '#fff' : T.muted,
              }}>{l}</button>
            ))}
          </div>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 100px' }}>
        {story.messages.slice(0, shown).map((m, i) => {
          const ch = story.chars.find(c => c.id === m.who);
          const isMe = m.who === 'mina';
          const otherLangs = ['EN','ZH','JA','KO'].filter(l => l !== focusLang);
          return (
            <div key={i} style={{
              display: 'flex', flexDirection: isMe ? 'row-reverse' : 'row',
              gap: 8, marginBottom: 14, alignItems: 'flex-end',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 16, background: ch.color,
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 13, fontFamily: T.fontText, flexShrink: 0,
              }}>{ch.initial}</div>
              <div style={{ maxWidth: '76%' }}>
                <div onClick={() => reveal(i)} style={{
                  background: isMe ? T.rose : '#fff',
                  color: isMe ? '#fff' : T.ink,
                  padding: '10px 14px',
                  borderRadius: 18,
                  borderBottomRightRadius: isMe ? 6 : 18,
                  borderBottomLeftRadius: isMe ? 18 : 6,
                  fontFamily: focusLang === 'EN' ? T.fontText : T.fontCJK,
                  fontSize: 15, lineHeight: 1.4,
                  border: isMe ? 'none' : `1px solid ${T.border}`,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                  cursor: 'pointer',
                }}>
                  {m[focusLang]}
                </div>
                {revealed[i] && (
                  <div style={{
                    marginTop: 6, padding: '8px 12px', borderRadius: 12,
                    background: isMe ? `${T.rose}1a` : T.cream,
                    border: `1px dashed ${isMe ? T.rose : T.peach}`,
                  }}>
                    {otherLangs.map(l => (
                      <div key={l} style={{ display: 'flex', gap: 8, padding: '2px 0', alignItems: 'center' }}>
                        <div style={{ fontSize: 9, fontWeight: 800, color: T.langColors[l], width: 18 }}>{l}</div>
                        <div style={{ fontSize: 12, color: T.ink, fontFamily: l === 'EN' ? T.fontText : T.fontCJK }}>{m[l]}</div>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ fontSize: 9, color: T.muted, marginTop: 4, marginLeft: isMe ? 0 : 4, marginRight: isMe ? 4 : 0,
                  textAlign: isMe ? 'right' : 'left', fontWeight: 700, letterSpacing: '0.06em' }}>
                  {revealed[i] ? '✓ TRANSLATIONS SHOWN' : 'TAP TO REVEAL'}
                </div>
              </div>
            </div>
          );
        })}

        {shown < story.messages.length && (
          <div style={{ textAlign: 'center', marginTop: 8 }}>
            <SoftBtn T={T} color={T.lilac} onClick={() => setShown(s => s+1)}>Continue ↓</SoftBtn>
          </div>
        )}
        {shown === story.messages.length && (
          <div style={{ marginTop: 12 }}>
            <PrimaryBtn T={T} color={T.rose} onClick={() => go('vocab')}>
              Continue to Vocab →
            </PrimaryBtn>
          </div>
        )}
      </div>
    </div>
  );
}

// helper
function btnIcon(T) {
  return {
    width: 36, height: 36, borderRadius: 18, background: '#fff',
    border: `1px solid ${T.border}`, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: T.ink,
  };
}

export { HomeScreen, LessonsScreen, LessonHub, ContentScreen, ChatStoryScreen, btnIcon };