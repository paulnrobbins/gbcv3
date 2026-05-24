/*
 * v3 Homepage — "Cross the Threshold" walk-path scroll.
 *
 * Server Component. Fetches live data in parallel (scripture, Planning Center
 * events, latest YouTube sermon), then passes it down to BuildingWorld + the
 * 7 new section components.
 *
 * BuildingWorld is dynamic-imported with ssr:false (Bug Audit Failure Mode #8).
 * SceneController wraps everything so 3D children inside the Canvas can read
 * the scroll-driven scene state.
 */
import dynamic from 'next/dynamic';
import { Approach } from '@/components/sections/Approach';
import { Portico } from '@/components/sections/Portico';
import { Welcome } from '@/components/sections/Welcome';
import { SanctuaryDoors } from '@/components/sections/SanctuaryDoors';
import { Sanctuary } from '@/components/sections/Sanctuary';
import { Outward } from '@/components/sections/Outward';
import { Invitation } from '@/components/sections/Invitation';
import { Footer } from '@/components/layout/Footer';
import { SceneController } from '@/components/three/SceneController';
import { SoundDirector } from '@/components/three/SoundDirector';
import { Loader } from '@/components/ui/Loader';
import { DevHud } from '@/components/ui/DevHud';

import { loadCurrentScripture } from '@/lib/scripture';
import { fetchUpcomingEvents } from '@/lib/planningCenter';
import { fetchLatestSermon } from '@/lib/youtube';
import { loadMissionariesForGlobe, getMissionaryCount } from '@/lib/missionaries';

const BuildingWorld = dynamic(
  () => import('@/components/three/BuildingWorld').then((m) => m.BuildingWorld),
  { ssr: false, loading: () => null }
);

// Photo sets for the lobby (Scene 3) and sanctuary (Scene 5).
// Sourced from the curated 20-photo set Paul reviews at Phase 4a; default
// mapping uses the sample-interval positions documented in the brief.
const LOBBY_PHOTOS = [
  { src: '/photos/curated/GBC-0050.jpg' },
  { src: '/photos/curated/GBC-0095.jpg' },
  { src: '/photos/curated/GBC-0140.jpg' },
  { src: '/photos/curated/GBC-0185.jpg' },
];

const SANCTUARY_PHOTOS = [
  { src: '/photos/curated/GBC-0230.jpg' },
  { src: '/photos/curated/GBC-0275.jpg' },
  { src: '/photos/curated/GBC-0320.jpg' },
  { src: '/photos/curated/GBC-0365.jpg' },
  { src: '/photos/curated/GBC-0410.jpg' },
  { src: '/photos/curated/GBC-0455.jpg' },
];

export const revalidate = 600; // 10 min

export default async function HomePage() {
  const [scripture, events, latestSermon] = await Promise.all([
    loadCurrentScripture(),
    fetchUpcomingEvents(3),
    fetchLatestSermon(),
  ]);

  const missionaries = loadMissionariesForGlobe();
  const missionaryCount = getMissionaryCount();

  return (
    <SceneController>
      <Loader />
      <DevHud />
      <BuildingWorld
        scriptureText={scripture.text}
        scriptureRef={scripture.ref}
        events={events}
        missionaries={missionaries}
        lobbyPhotos={LOBBY_PHOTOS}
        sanctuaryPhotos={SANCTUARY_PHOTOS}
      />
      <SoundDirector />
      <main className="relative" style={{ zIndex: 'var(--z-content, 10)' }}>
        <Approach />
        <Portico />
        <Welcome lobbyPhotos={LOBBY_PHOTOS} />
        <SanctuaryDoors
          scriptureText={scripture.text}
          scriptureRef={scripture.ref}
          scriptureTranslation={scripture.translation}
          seriesTitle={scripture.sermonSeriesTitle}
          seriesSubtitle={scripture.sermonSeriesSubtitle}
          latestSermon={latestSermon}
        />
        <Sanctuary sanctuaryPhotos={SANCTUARY_PHOTOS} />
        <Outward missionaryCount={missionaryCount} />
        <Invitation />
      </main>
      <Footer />
    </SceneController>
  );
}
