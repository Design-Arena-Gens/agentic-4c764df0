'use client';

import { useState } from 'react';
import VideoGenerator from '../components/VideoGenerator';
import ImageGenerator from '../components/ImageGenerator';
import MusicGenerator from '../components/MusicGenerator';
import PromptGenerator from '../components/PromptGenerator';
import FeatureHighlights from '../components/FeatureHighlights';
import WorkflowShowcase from '../components/WorkflowShowcase';
import Footer from '../components/Footer';

export default function Home() {
  const [activeGenerator, setActiveGenerator] = useState('video');

  return (
    <main className="page">
      <header className="hero">
        <div className="hero__content">
          <div className="pill">NEXTGEN STUDIO</div>
          <h1 className="hero__title">
            One studio for video, imagery, music, and prompts powered by your imagination.
          </h1>
          <p className="hero__subtitle">
            Craft cinematic scenes, concept art, soundtracks, and optimized prompts with AI-assisted
            workflows tuned for speed and creative control.
          </p>

          <div className="hero__actions">
            <button
              className={activeGenerator === 'video' ? 'button button--primary' : 'button'}
              onClick={() => setActiveGenerator('video')}
            >
              Video Studio
            </button>
            <button
              className={activeGenerator === 'image' ? 'button button--primary' : 'button'}
              onClick={() => setActiveGenerator('image')}
            >
              Image Forge
            </button>
            <button
              className={activeGenerator === 'music' ? 'button button--primary' : 'button'}
              onClick={() => setActiveGenerator('music')}
            >
              Music Lab
            </button>
            <button
              className={activeGenerator === 'prompt' ? 'button button--primary' : 'button'}
              onClick={() => setActiveGenerator('prompt')}
            >
              Prompt Architect
            </button>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__visual-glow" />
          <div className="hero__visual-card">
            <span className="hero__visual-chip">Live Preview</span>
            <div className="hero__visual-grid">
              <div className="hero__visual-item hero__visual-item--video">Video</div>
              <div className="hero__visual-item hero__visual-item--image">Image</div>
              <div className="hero__visual-item hero__visual-item--music">Music</div>
              <div className="hero__visual-item hero__visual-item--prompt">Prompt</div>
            </div>
          </div>
        </div>
      </header>

      <FeatureHighlights />

      <section className="generator">
        {activeGenerator === 'video' && <VideoGenerator />}
        {activeGenerator === 'image' && <ImageGenerator />}
        {activeGenerator === 'music' && <MusicGenerator />}
        {activeGenerator === 'prompt' && <PromptGenerator />}
      </section>

      <WorkflowShowcase />
      <Footer />
    </main>
  );
}

