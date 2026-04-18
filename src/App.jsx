import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Partners from './components/Partners.jsx';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';
import DataLabelingCard from './components/DataLabelingCard.jsx';

import BackgroundCanvas from './components/BackgroundCanvas.jsx';
import SingleColumnShowcase from './components/SingleColumnShowcase.jsx';
import DataCuration from './components/DataCuration.jsx';
import GenerativeAIApplications from './components/GenerativeAIApplications.jsx';
import HeroBottom from './components/HeroBottom.jsx';
import BenDataTokamak from './components/BenDataTokamak.jsx';
import BEnDataTokamakHero from './components/BenDataTokamakHero.jsx';
export default function App() {
  return (
    <div className="bg-black text-white font-sans min-h-screen relative">
      <Header />
      <main className="pt-16">
        <Hero />
        <div style={{ height: '4rem' }} />  {/* Spacer added here */}
        <Partners />
        <SingleColumnShowcase />
        <Features />
        <BEnDataTokamakHero />
        <BenDataTokamak />
        <DataLabelingCard /> 
        <DataCuration />
        <GenerativeAIApplications />
        <HeroBottom />
        <Footer />

       
      </main>
    </div>
  );
}