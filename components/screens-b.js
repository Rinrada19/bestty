import React, { useState as useState2, useEffect as useEffect2, useRef as useRef2 } from 'react';
import { Ic, PollyHeader, Pill, Card, PrimaryBtn, SoftBtn, LangChip, Bar, shade } from './primitives';
import { btnIcon } from './screens-a';
import Mascot from './Mascot';
import { LessonData } from '../lib/tokens';
// Polly screens part 2: Vocab, Quiz, Game, AI Chat, Profile, Streak

// ─────────────────────────────────────────────────────────
// VOCAB FLASHCARDS
// ─────────────────────────────────────────────────────────
function VocabScreen({ T, go, focusLang, setFocusLang }) {
  const cards = LessonData.vocab;
  const [idx, setIdx] = useState2(0);
  const [flip, setFlip] = useState2(false);
  const card = cards[idx];

  const wKey = `word_${focusLang}`;
  const pKey = `pron_${focusLang}`;

  return (
    <div style={{ paddingBottom: 100, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <PollyHeader T={T}
        title="Vocabulary"
        sub={`Card ${idx+1} of ${cards.length}`}
        left={<button onClick={() => go('chatStory')} style={btnIcon(T)}>{Ic.back()}</button>}
        right={<Pill bg={T.cream} color={T.ink} size="sm">A1</Pill>}
      />

      <div style={{ padding: '0 20px 12px' }}>
        <Bar value={(idx+1)/cards.length} T={T} color={T.rose}/>
      </div>

      <div style={{ padding: '0 20px 12px', display: 'flex', gap: 6, justifyContent: 'center' }}>
        {['EN','ZH','JA','KO'].map(l => (
          <LangChip key={l} code={l} T={T} active={focusLang === l} onClick={() => { setFocusLang(l); setFlip(false); }} size="sm"/>
        ))}
      </div>

      <div style={{ flex: 1, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div onClick={() => setFlip(f => !f)} style={{
          width: '100%', maxWidth: 320, aspectRatio: '3/4',
          borderRadius: 28, position: 'relative', cursor: 'pointer',
          background: flip ? T.surface : `linear-gradient(150deg, ${T.peach}, ${T.pink})`,
          boxShadow: '0 12px 32px rgba(223,103,143,0.22)',
          transition: 'background 0.3s',
          border: flip ? `1px solid ${T.border}` : 'none',
          padding: 22, display: 'flex', flexDirection: 'column',
        }}>
          {!flip ? (
            <>
              <div style={{ fontSize: 11, color: '#fff', opacity: 0.8, fontWeight: 800, letterSpacing: '0.08em' }}>
                {focusLang} · A1 · TAP TO FLIP
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                <div style={{
                  fontFamily: focusLang === 'EN' ? T.fontDisplay : T.fontCJK,
                  fontSize: focusLang === 'EN' ? 48 : 56, fontWeight: 700, color: '#fff',
                  textAlign: 'center', lineHeight: 1.1,
                }}>{card[wKey]}</div>
                {focusLang !== 'EN' && (
                  <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, color: '#fff', opacity: 0.85 }}>
                    {card[pKey]}
                  </div>
                )}
                <button onClick={(e) => { e.stopPropagation(); }} style={{
                  marginTop: 12, width: 52, height: 52, borderRadius: 26,
                  background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.5)',
                  color: '#fff', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{Ic.speak('#fff')}</button>
              </div>
              <div style={{ fontSize: 11, color: '#fff', opacity: 0.7, textAlign: 'center', fontWeight: 700 }}>
                Mastery: {Math.round(card.mastery*100)}%
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 11, color: T.muted, fontWeight: 800, letterSpacing: '0.08em' }}>TRANSLATIONS</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
                {['EN','ZH','JA','KO'].map(l => {
                  const c = T.langColors[l];
                  return (
                    <div key={l} style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
                      <div style={{
                        width: 30, padding: '2px 0', textAlign: 'center', borderRadius: 6,
                        background: `${c}1a`, color: c, fontSize: 10, fontWeight: 800, letterSpacing: '0.05em',
                      }}>{l}</div>
                      <div style={{
                        fontSize: 18, fontWeight: 700, color: T.ink,
                        fontFamily: l === 'EN' ? T.fontText : T.fontCJK,
                      }}>{card[`word_${l}`]}</div>
                      {l !== 'EN' && (
                        <div style={{ fontSize: 11, color: T.muted, fontFamily: 'ui-monospace, monospace' }}>
                          {card[`pron_${l}`]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ padding: '14px 20px 0', display: 'flex', gap: 10 }}>
        <SoftBtn T={T} color={T.muted} full onClick={() => { setIdx(i => Math.max(0, i-1)); setFlip(false); }}>← Hard</SoftBtn>
        <PrimaryBtn T={T} color={T.mint} onClick={() => {
          if (idx + 1 >= cards.length) { go('lessonHub'); }
          else { setIdx(i => i+1); setFlip(false); }
        }}>Got it →</PrimaryBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// QUIZ
// ─────────────────────────────────────────────────────────
function QuizScreen({ T, go, setState, mascotOn }) {
  const qs = LessonData.quiz;
  const [i, setI] = useState2(0);
  const [pick, setPick] = useState2(null);
  const [score, setScore] = useState2(0);
  const [done, setDone] = useState2(false);
  const q = qs[i];

  const submit = () => {
    if (pick === null) return;
    const correct = pick === q.answer;
    if (correct) setScore(s => s+1);
    setTimeout(() => {
      if (i + 1 >= qs.length) setDone(true);
      else { setI(i+1); setPick(null); }
    }, 700);
  };

  if (done) {
    return (
      <div style={{ padding: 20, paddingTop: 56, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          {mascotOn && <Mascot size={120} mood="cheer" accent="#fec1b6" hat={T.mint} />}
          <div style={{ fontFamily: T.fontDisplay, fontSize: 28, color: T.ink, textAlign: 'center' }}>Nice work!</div>
          <div style={{ fontSize: 14, color: T.muted, textAlign: 'center' }}>You scored {score} / {qs.length}</div>
          <Card T={T} style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: T.muted, fontWeight: 700 }}>
              <span>+{score * 5} XP</span>
              <span>{Math.round(score/qs.length*100)}% accuracy</span>
            </div>
          </Card>
        </div>
        <PrimaryBtn T={T} onClick={() => { setState(s => ({...s, done: [...new Set([...s.done,'quiz'])], xp: s.xp + score*5 })); go('lessonHub'); }}>
          Continue
        </PrimaryBtn>
      </div>
    );
  }

  const showResult = pick !== null;
  return (
    <div style={{ paddingBottom: 100, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PollyHeader T={T}
        title="Quiz"
        sub={`Question ${i+1} of ${qs.length}`}
        left={<button onClick={() => go('lessonHub')} style={btnIcon(T)}>{Ic.close()}</button>}
        right={<Pill bg={T.cream} color={T.ink} size="sm">{score} ✓</Pill>}
      />
      <div style={{ padding: '0 20px 12px' }}>
        <Bar value={(i+1)/qs.length} T={T} color={T.rose}/>
      </div>

      <div style={{ flex: 1, padding: '12px 20px' }}>
        <div style={{ fontSize: 11, color: T.rose, fontWeight: 800, letterSpacing: '0.08em' }}>
          {q.type === 'mc' ? 'MULTIPLE CHOICE' : 'FILL IN THE BLANK'}
        </div>
        <div style={{ fontFamily: T.fontDisplay, fontSize: 24, color: T.ink, marginTop: 8, lineHeight: 1.3 }}>
          {q.q}
        </div>
        <div style={{ display: 'grid', gap: 10, marginTop: 22 }}>
          {q.options.map((opt, k) => {
            const isPicked = pick === k;
            const isAnswer = k === q.answer;
            let bg = '#fff', col = T.ink, border = T.border;
            if (showResult && isAnswer) { bg = `${T.mint}26`; col = T.ink; border = T.mint; }
            else if (showResult && isPicked && !isAnswer) { bg = `${T.rose}26`; col = T.ink; border = T.rose; }
            else if (isPicked) { bg = `${T.lilac}1a`; border = T.lilac; }
            return (
              <button key={k} onClick={() => !showResult && setPick(k)} style={{
                padding: 16, borderRadius: 18, background: bg,
                border: `2px solid ${border}`,
                fontFamily: opt.match(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/) ? T.fontCJK : T.fontText,
                fontSize: 17, color: col, fontWeight: 700,
                textAlign: 'left', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 13,
                  background: showResult && isAnswer ? T.mint : (isPicked ? T.lilac : '#f3eef0'),
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 800,
                }}>{showResult && isAnswer ? '✓' : String.fromCharCode(65+k)}</div>
                <span style={{ flex: 1 }}>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '0 20px 24px' }}>
        <PrimaryBtn T={T} disabled={pick === null} onClick={submit}
          color={showResult ? (pick === q.answer ? T.mint : T.rose) : T.rose}>
          {showResult ? (pick === q.answer ? 'Correct!' : 'Try again next time') : 'Check answer'}
        </PrimaryBtn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// GAME — match-the-pair stage
// ─────────────────────────────────────────────────────────
function GameScreen({ T, go, setState, mascotOn }) {
  const pairs = [
    { a: 'こんにちは', b: 'Hello',  lang: 'JA' },
    { a: '名前',       b: 'Name',   lang: 'JA' },
    { a: '我',         b: 'I / me', lang: 'ZH' },
    { a: '이름',       b: 'Name',   lang: 'KO' },
    { a: '안녕',       b: 'Hi',     lang: 'KO' },
    { a: '你好',       b: 'Hello',  lang: 'ZH' },
  ];
  const [matched, setMatched] = useState2([]);
  const [picks, setPicks] = useState2({ a: null, b: null });
  const [hearts, setHearts] = useState2(3);
  const [shake, setShake] = useState2(false);

  // shuffle once
  const aList = useRef2(pairs.map((p,i) => ({ ...p, idx: i }))).current;
  const bList = useRef2([...pairs].map((p,i) => ({ ...p, idx: i })).sort(() => Math.random()-0.5)).current;

  const onPick = (side, idx) => {
    if (matched.includes(idx)) return;
    const next = { ...picks, [side]: idx };
    setPicks(next);
    if (next.a !== null && next.b !== null) {
      if (next.a === next.b) {
        setMatched(m => [...m, next.a]);
        setTimeout(() => setPicks({ a: null, b: null }), 300);
      } else {
        setShake(true); setHearts(h => Math.max(0, h-1));
        setTimeout(() => { setPicks({ a: null, b: null }); setShake(false); }, 600);
      }
    }
  };

  const allDone = matched.length === pairs.length;

  return (
    <div style={{ paddingBottom: 100, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <PollyHeader T={T}
        title="Match the pair"
        sub="Stage 1 · Greetings"
        left={<button onClick={() => go('lessonHub')} style={btnIcon(T)}>{Ic.close()}</button>}
        right={<Pill bg="#fff4d9" color={T.ink} size="sm">{Ic.heart(T.rose)} ×{hearts}</Pill>}
      />

      <div style={{ padding: '0 20px 12px' }}>
        <Bar value={matched.length / pairs.length} T={T} color={T.mint}/>
      </div>

      {allDone ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20 }}>
          {mascotOn && <Mascot size={110} mood="cheer" accent="#fec1b6" hat={T.mint} />}
          <div style={{ fontFamily: T.fontDisplay, fontSize: 28, color: T.ink }}>Stage cleared!</div>
          <div style={{ fontSize: 14, color: T.muted }}>+30 XP · ⚡ 2× combo</div>
          <PrimaryBtn T={T} color={T.mint} onClick={() => { setState(s => ({...s, done: [...new Set([...s.done,'game'])], xp: s.xp + 30 })); go('lessonHub'); }}>
            Claim reward
          </PrimaryBtn>
        </div>
      ) : (
        <div style={{
          flex: 1, padding: '8px 20px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
          animation: shake ? 'pollyShake 0.4s' : 'none',
        }}>
          {/* Left col: foreign */}
          <div style={{ display: 'grid', gap: 10 }}>
            {aList.map(p => {
              const isMatched = matched.includes(p.idx);
              const isPicked = picks.a === p.idx;
              const c = T.langColors[p.lang];
              return (
                <button key={'a'+p.idx} onClick={() => onPick('a', p.idx)} disabled={isMatched} style={{
                  padding: 16, borderRadius: 16,
                  background: isMatched ? `${T.mint}26` : (isPicked ? `${c}26` : '#fff'),
                  border: `2px solid ${isMatched ? T.mint : (isPicked ? c : T.border)}`,
                  fontFamily: T.fontCJK, fontSize: 18, fontWeight: 700,
                  color: isMatched ? T.muted : T.ink,
                  cursor: isMatched ? 'default' : 'pointer',
                  opacity: isMatched ? 0.5 : 1,
                  textDecoration: isMatched ? 'line-through' : 'none',
                  position: 'relative',
                }}>
                  <span style={{
                    position: 'absolute', top: 6, left: 8, fontSize: 9, fontWeight: 800,
                    color: c, fontFamily: T.fontText, letterSpacing: '0.06em',
                  }}>{p.lang}</span>
                  {p.a}
                </button>
              );
            })}
          </div>
          {/* Right col: english */}
          <div style={{ display: 'grid', gap: 10 }}>
            {bList.map(p => {
              const isMatched = matched.includes(p.idx);
              const isPicked = picks.b === p.idx;
              return (
                <button key={'b'+p.idx} onClick={() => onPick('b', p.idx)} disabled={isMatched} style={{
                  padding: 16, borderRadius: 16,
                  background: isMatched ? `${T.mint}26` : (isPicked ? `${T.rose}26` : '#fff'),
                  border: `2px solid ${isMatched ? T.mint : (isPicked ? T.rose : T.border)}`,
                  fontFamily: T.fontText, fontSize: 16, fontWeight: 700,
                  color: isMatched ? T.muted : T.ink,
                  cursor: isMatched ? 'default' : 'pointer',
                  opacity: isMatched ? 0.5 : 1,
                  textDecoration: isMatched ? 'line-through' : 'none',
                }}>{p.b}</button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// AI CHAT
// ─────────────────────────────────────────────────────────
function AIChatScreen({ T, go, focusLang, setFocusLang, mascotOn }) {
  const [voiceMode, setVoiceMode] = useState2(false);
  const [recording, setRecording] = useState2(false);
  const [msgs, setMsgs] = useState2([
    { role: 'ai', text: { EN: "Hey! I'm Bestty, your study buddy. Try greeting me in your target language!", JA: "やあ！僕はBestty、君の勉強相棒だよ。学んでる言語で挨拶してみて！", ZH: "嗨！我是Bestty，你的学习搭档。试着用你正在学的语言跟我打招呼吧！", KO: "안녕! 나는 Bestty, 너의 공부 친구야. 배우는 언어로 인사해 봐!" } },
    { role: 'me', text: { EN: 'Hello! My name is Mina.', JA: 'こんにちは！私はミナです。', ZH: '你好！我叫米娜。', KO: '안녕하세요! 제 이름은 미나입니다.' }, voice: true, dur: 2.4 },
    { role: 'ai', text: { EN: "Great pronunciation! Where are you from, Mina?", JA: "発音いいね！ミナさん、どこから来ましたか？", ZH: "发音很棒！米娜，你来自哪里？", KO: "발음 정말 좋아! 미나, 어디에서 왔어요?" }, hint: { word: 'はじめまして', tip: 'Try this for nice-to-meet-you' } },
  ]);
  const [draft, setDraft] = useState2('');

  const send = () => {
    if (!draft.trim()) return;
    setMsgs(m => [...m, { role: 'me', text: { [focusLang]: draft } }]);
    setDraft('');
    setTimeout(() => {
      setMsgs(m => [...m, {
        role: 'ai',
        text: { EN: 'Nice! Let me reply…', JA: 'いいね！返事するね…', ZH: '不错！让我回复…', KO: '좋아! 답장할게…' },
        correction: { from: draft, suggest: focusLang === 'JA' ? draft + ' (try -ます form for politeness)' : 'Looks great — small tone fix on the last syllable' },
      }]);
    }, 600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%',
      background: `linear-gradient(180deg, ${T.lilac}10, #fff)` }}>
      <PollyHeader T={T}
        title="Bestty · AI Buddy"
        sub={`Practicing ${T.langNameMap[focusLang]} · online`}
        left={<button onClick={() => go('home')} style={btnIcon(T)}>{Ic.close()}</button>}
        right={
          <button onClick={() => setVoiceMode(v => !v)} style={{
            width: 36, height: 36, borderRadius: 18,
            background: voiceMode ? T.lilac : '#fff',
            border: `1px solid ${T.border}`,
            color: voiceMode ? '#fff' : T.ink, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{Ic.mic(voiceMode ? '#fff' : T.ink)}</button>
        }
      />

      <div style={{ padding: '0 20px 12px', display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: T.muted, fontWeight: 800, letterSpacing: '0.06em' }}>LANGUAGE</span>
        {['EN','ZH','JA','KO'].map(l => (
          <LangChip key={l} code={l} T={T} active={focusLang === l} onClick={() => setFocusLang(l)} size="sm"/>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 12px' }}>
        {msgs.map((m, i) => {
          const isMe = m.role === 'me';
          return (
            <div key={i} style={{
              display: 'flex', flexDirection: isMe ? 'row-reverse' : 'row',
              gap: 8, marginBottom: 12, alignItems: 'flex-end',
            }}>
              {!isMe && mascotOn && (
                <div style={{ width: 32, height: 32, flexShrink: 0 }}>
                  <Mascot size={32} mood="speak" accent="#fec1b6" hat={T.mint}/>
                </div>
              )}
              <div style={{ maxWidth: '78%' }}>
                <div style={{
                  background: isMe ? T.rose : '#fff',
                  color: isMe ? '#fff' : T.ink,
                  padding: m.voice ? '8px 12px' : '10px 14px',
                  borderRadius: 18,
                  borderBottomRightRadius: isMe ? 6 : 18,
                  borderBottomLeftRadius: isMe ? 18 : 6,
                  fontFamily: focusLang === 'EN' ? T.fontText : T.fontCJK,
                  fontSize: 15, lineHeight: 1.4,
                  border: isMe ? 'none' : `1px solid ${T.border}`,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                }}>
                  {m.voice ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button style={{
                        width: 26, height: 26, borderRadius: 13,
                        background: 'rgba(255,255,255,0.3)', border: 'none',
                        color: '#fff', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>{Ic.play('#fff')}</button>
                      <Waveform color="#fff" />
                      <span style={{ fontSize: 11, opacity: 0.85 }}>{m.dur}s</span>
                    </div>
                  ) : m.text[focusLang] || m.text.EN}
                </div>
                {m.voice && (
                  <div style={{
                    marginTop: 4, fontSize: 12, color: T.muted, padding: '2px 8px',
                    fontFamily: focusLang === 'EN' ? T.fontText : T.fontCJK,
                    textAlign: isMe ? 'right' : 'left',
                  }}>“{m.text[focusLang] || m.text.EN}”</div>
                )}
                {m.hint && (
                  <div style={{
                    marginTop: 6, padding: '8px 12px', borderRadius: 12,
                    background: T.cream, border: `1px dashed ${T.peach}`,
                    fontSize: 12, color: T.ink, display: 'flex', gap: 8, alignItems: 'center',
                  }}>
                    {Ic.sparkle(T.rose)}
                    <span><b style={{fontFamily:T.fontCJK}}>{m.hint.word}</b> — {m.hint.tip}</span>
                  </div>
                )}
                {m.correction && (
                  <div style={{
                    marginTop: 6, padding: '8px 12px', borderRadius: 12,
                    background: `${T.mint}1a`, border: `1px solid ${T.mint}`,
                    fontSize: 12, color: T.ink,
                  }}>
                    <div style={{ fontSize: 10, color: T.mint, fontWeight: 800, letterSpacing: '0.06em', marginBottom: 2 }}>SUGGESTION</div>
                    {m.correction.suggest}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {voiceMode ? (
        <div style={{
          padding: '14px 20px 28px', background: '#fff',
          borderTop: `1px solid ${T.border}`, display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 10,
        }}>
          <div style={{ fontSize: 12, color: T.muted, fontWeight: 700 }}>
            {recording ? 'Listening… speak now' : 'Tap to speak'}
          </div>
          <button
            onMouseDown={() => setRecording(true)}
            onMouseUp={() => { setRecording(false); send(); setDraft(''); }}
            onTouchStart={() => setRecording(true)}
            onTouchEnd={() => { setRecording(false); }}
            style={{
              width: 88, height: 88, borderRadius: 44,
              background: recording ? T.rose : T.lilac, color: '#fff', border: 'none',
              boxShadow: recording
                ? `0 0 0 8px ${T.rose}33, 0 0 0 18px ${T.rose}1a, 0 8px 20px ${T.rose}55`
                : `0 6px 18px ${T.lilac}55`,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}>{Ic.mic('#fff')}</button>
          {recording && <Waveform color={T.rose} live />}
        </div>
      ) : (
        <div style={{
          padding: '10px 14px 26px', background: '#fff',
          borderTop: `1px solid ${T.border}`, display: 'flex', gap: 8, alignItems: 'center',
        }}>
          <input
            value={draft} onChange={e => setDraft(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder={`Type in ${focusLang}…`}
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 22,
              border: `1px solid ${T.border}`, background: T.bg,
              fontFamily: focusLang === 'EN' ? T.fontText : T.fontCJK, fontSize: 15,
              outline: 'none', color: T.ink,
            }}
          />
          <button onClick={send} style={{
            width: 44, height: 44, borderRadius: 22, background: T.rose, color: '#fff',
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 3px 0 ${shade(T.rose, -0.18)}`,
          }}>{Ic.send()}</button>
        </div>
      )}
    </div>
  );
}

function Waveform({ color, live = false }) {
  const bars = [0.4, 0.7, 0.5, 0.9, 0.6, 0.3, 0.8, 0.5, 0.7, 0.4, 0.6, 0.85, 0.5];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, height: 22 }}>
      {bars.map((b, i) => (
        <div key={i} style={{
          width: 3, borderRadius: 2, background: color,
          height: `${b*100}%`, opacity: 0.7 + b*0.3,
          animation: live ? `pollyWave 0.9s ${i*0.06}s infinite ease-in-out` : 'none',
        }}/>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// QUESTS / GAME GLOBAL
// ─────────────────────────────────────────────────────────
function QuestsScreen({ T, go, mascotOn }) {
  const stages = [
    { id: 1, name: 'Greetings Grove', icon: '🌿', xp: 30, status: 'cleared' },
    { id: 2, name: 'Number Mountain', icon: '⛰️', xp: 50, status: 'current' },
    { id: 3, name: 'Word Wave',       icon: '🌊', xp: 60, status: 'locked' },
    { id: 4, name: 'Grammar Garden',  icon: '🌷', xp: 80, status: 'locked' },
  ];
  return (
    <div style={{ paddingBottom: 100 }}>
      <PollyHeader T={T} title="Quests" sub="Global game · combine all lessons"
        right={<Pill bg={T.cream} color={T.ink} size="sm">{Ic.trophy()} 4</Pill>}/>

      <div style={{ padding: '0 20px 14px' }}>
        <Card T={T} style={{
          background: `linear-gradient(135deg, ${T.lilac}, ${T.rose})`,
          border: 'none', color: '#fff', padding: 18,
        }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            {mascotOn && <Mascot size={64} mood="cheer" accent="#fec1b6" hat={T.mint} />}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, opacity: 0.85, fontWeight: 800, letterSpacing: '0.06em' }}>WEEKLY LEAGUE</div>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 22, marginTop: 4 }}>Pearl League · #4</div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>3 days left to rank up</div>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ padding: '0 20px', display: 'grid', gap: 12 }}>
        {stages.map(s => {
          const cleared = s.status === 'cleared';
          const current = s.status === 'current';
          const locked = s.status === 'locked';
          return (
            <button key={s.id} onClick={() => !locked && go('game')} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: 16,
              borderRadius: 22, background: '#fff',
              border: current ? `2px solid ${T.rose}` : `1px solid ${T.border}`,
              boxShadow: current ? `0 6px 18px ${T.rose}33` : 'none',
              cursor: locked ? 'default' : 'pointer',
              opacity: locked ? 0.55 : 1, fontFamily: T.fontText, textAlign: 'left',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 18,
                background: cleared ? T.mint : (locked ? '#f3eef0' : `linear-gradient(135deg, ${T.cream}, ${T.peach})`),
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
              }}>{locked ? Ic.lock(T.muted) : s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: T.muted, fontWeight: 700 }}>STAGE {s.id}</div>
                <div style={{ fontSize: 14, color: T.ink, fontWeight: 700, marginTop: 2 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 4 }}>+{s.xp} XP</div>
              </div>
              {cleared && <Pill bg={T.mint} color="#fff" size="sm">✓ CLEAR</Pill>}
              {current && <Pill bg={T.rose} color="#fff" size="sm">PLAY</Pill>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// PROFILE / SETTINGS
// ─────────────────────────────────────────────────────────
function ProfileScreen({ T, go, state, mascotOn }) {
  const days = ['M','T','W','T','F','S','S'];
  const active = [true, true, true, true, true, false, false];
  return (
    <div style={{ paddingBottom: 100 }}>
      <PollyHeader T={T} title="Profile" right={<button style={btnIcon(T)}>{Ic.gear()}</button>}/>

      <div style={{ padding: '0 20px 14px' }}>
        <Card T={T} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 22 }}>
          {mascotOn && <Mascot size={88} mood="headphones" accent="#fec1b6" hat={T.mint}/>}
          <div style={{ fontFamily: T.fontDisplay, fontSize: 22, color: T.ink }}>Mina Park</div>
          <div style={{ fontSize: 12, color: T.muted }}>Joined Jan 2026 · Pearl League</div>
          <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
            {['EN','ZH','JA','KO'].map(l => (
              <Pill key={l} bg={`${T.langColors[l]}26`} color={T.langColors[l]} size="sm">{l}</Pill>
            ))}
          </div>
        </Card>
      </div>

      {/* Streak grid */}
      <div style={{ padding: '0 20px 14px' }}>
        <Card T={T}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 11, color: T.muted, fontWeight: 800, letterSpacing: '0.06em' }}>STREAK</div>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 26, color: T.ink, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                {state.streak} <span style={{ fontSize: 12, color: T.muted, fontWeight: 600 }}>days</span>
              </div>
            </div>
            <div style={{ width: 56, height: 56, borderRadius: 18, background: `${T.rose}1a`,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {Ic.flame(T.rose)}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
            {days.map((d, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{
                  width: '100%', aspectRatio: '1/1', maxWidth: 36, margin: '0 auto',
                  borderRadius: 12,
                  background: active[i] ? T.rose : '#f3eef0',
                  color: active[i] ? '#fff' : T.muted,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 800,
                }}>{active[i] ? '🔥' : ''}</div>
                <div style={{ fontSize: 10, color: T.muted, fontWeight: 700, marginTop: 4 }}>{d}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div style={{ padding: '0 20px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <Card T={T}><Stat T={T} label="Total XP" v={state.xp} icon={Ic.star('#e6a93b')}/></Card>
        <Card T={T}><Stat T={T} label="Words learned" v={142} icon={Ic.sparkle(T.lilac)}/></Card>
        <Card T={T}><Stat T={T} label="Lessons done" v={'8/60'} icon={Ic.book(T.mint)}/></Card>
        <Card T={T}><Stat T={T} label="Accuracy" v={'87%'} icon={Ic.trophy(T.rose)}/></Card>
      </div>

      {/* Settings */}
      <div style={{ padding: '0 20px 12px' }}>
        <div style={{ fontSize: 11, color: T.muted, fontWeight: 800, letterSpacing: '0.06em', margin: '12px 4px 6px' }}>SETTINGS</div>
        <Card T={T} padded={false}>
          {[
            { l: 'Daily reminder · LINE', r: '8:00 PM' },
            { l: 'Streak alerts',         r: 'On' },
            { l: 'Voice tutor',           r: 'On' },
            { l: 'Show furigana',         r: 'On' },
          ].map((row, i, arr) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '14px 16px', borderBottom: i < arr.length - 1 ? `1px solid ${T.border}` : 'none',
            }}>
              <span style={{ fontSize: 14, color: T.ink, fontWeight: 600 }}>{row.l}</span>
              <span style={{ fontSize: 13, color: T.muted, fontWeight: 700 }}>{row.r}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Stat({ T, label, v, icon }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {icon}
        <span style={{ fontSize: 11, color: T.muted, fontWeight: 700, letterSpacing: '0.04em' }}>{label.toUpperCase()}</span>
      </div>
      <div style={{ fontFamily: T.fontDisplay, fontSize: 22, color: T.ink, marginTop: 4 }}>{v}</div>
    </div>
  );
}

export { VocabScreen, QuizScreen, GameScreen, AIChatScreen, QuestsScreen, ProfileScreen };