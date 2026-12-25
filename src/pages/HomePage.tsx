import React from 'react';
import { HeroZoomStory } from '../components/HeroZoomStory';
import { BinocularGame } from '../components/BinocularGame';
import { TrackMatrix } from '../components/TrackMatrix';
import { WaterholeTimeline } from '../components/WaterholeTimeline';
import { FillTheJeep } from '../components/FillTheJeep';
import { EthicsSection } from '../components/EthicsSection';
import { ClosingCTA } from '../components/ClosingCTA';

export const HomePage: React.FC = () => {
  return (
    <main>
      <HeroZoomStory />
      <BinocularGame />
      <TrackMatrix variant="split" initialMonth={11} />
      <WaterholeTimeline />
      <FillTheJeep />
      <EthicsSection />
      <ClosingCTA />
    </main>
  );
};
