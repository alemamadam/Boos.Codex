import { useEffect, useState } from 'react';
import { HomeScreen } from '@/components/HomeScreen';
import { BossDetail } from '@/components/BossDetail';
import { AmbientBackground } from '@/components/AmbientBackground';

function getRouteFromHash(): { view: 'home' | 'boss'; slug?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('boss/')) {
    return { view: 'boss', slug: hash.slice('boss/'.length) };
  }
  return { view: 'home' };
}

function App() {
  const [route, setRoute] = useState(getRouteFromHash());
  const [gameFilter, setGameFilter] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToBoss = (slug: string) => {
    window.location.hash = `#/boss/${slug}`;
  };

  const goHome = () => {
    window.location.hash = '';
    setGameFilter(null);
  };

  if (route.view === 'boss' && route.slug) {
    return (
      <>
        <AmbientBackground />
        <div className="relative z-10">
          <BossDetail slug={route.slug} onBack={goHome} />
        </div>
      </>
    );
  }

  return (
    <>
      <AmbientBackground />
      <div className="relative z-10">
        <HomeScreen
          onNavigate={navigateToBoss}
          onSelectGame={setGameFilter}
          gameFilter={gameFilter}
        />
      </div>
    </>
  );
}

export default App;
