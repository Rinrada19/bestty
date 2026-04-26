import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import PhoneShell from '../components/PhoneShell';
import BesttyApp, { buildTheme } from '../components/BesttyApp';

export default function Home() {
  const T = useMemo(() => buildTheme('blossom'), []);
  return (
    <>
      <Head>
        <title>Bestty · Multilingual Learning</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"/>
        <meta name="theme-color" content="#fdf8f3"/>
        <link rel="manifest" href="/manifest.json"/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
        <link rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap"/>
      </Head>
      <PhoneShell>
        <BesttyApp T={T} mascotOn={true} />
      </PhoneShell>
    </>
  );
}
