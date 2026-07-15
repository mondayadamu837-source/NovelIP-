import React from 'react';
import HeroSection from './LandingPage/HeroSection';
import FeaturedNovels from './LandingPage/FeaturedNovels';
import GenreExplorer from './LandingPage/GenreExplorer';
import WhyChoose from './LandingPage/WhyChoose';
import StatsSection from './LandingPage/StatsSection';
import Testimonials from './LandingPage/Testimonials';
import JoinCTA from './LandingPage/JoinCTA';
import { NovelCardMock } from '../types';

interface LandingPageProps {
  onStartReading: () => void;
  onBecomeAuthor: () => void;
  onGenreSelect: (genre: string) => void;
  onNovelSelect: (novel: NovelCardMock) => void;
}

export default function LandingPage({ 
  onStartReading, 
  onBecomeAuthor, 
  onGenreSelect, 
  onNovelSelect 
}: LandingPageProps) {
  return (
    <div className="space-y-6" id="novelip-landing-page-wrapper">
      {/* Hero Section */}
      <HeroSection 
        onStartReading={onStartReading}
        onBecomeAuthor={onBecomeAuthor}
      />

      {/* Stats Quick Metrics Banner */}
      <StatsSection />

      {/* Featured Novels / Pavilion Shelf */}
      <FeaturedNovels 
        onNovelSelect={onNovelSelect}
      />

      {/* Genres Gateways Grid */}
      <GenreExplorer 
        onGenreSelect={onGenreSelect}
      />

      {/* Unique Advantages Bento Grid */}
      <WhyChoose />

      {/* Testimonials Review Shelf */}
      <Testimonials />

      {/* Conversion Join CTA Box */}
      <JoinCTA 
        onStartReading={onStartReading}
        onBecomeAuthor={onBecomeAuthor}
      />
    </div>
  );
}
