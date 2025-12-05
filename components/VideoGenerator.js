'use client';

import { useMemo, useState } from 'react';

const styleOptions = [
  'Cyberpunk Neon',
  'Analog Film',
  'Anime Epic',
  'Documentary',
  'Surreal Dreamscape',
  'Product Spotlight',
];

const motionPresets = ['Steady Cam', 'Hyperlapse', 'Drone Orbit', 'Tracking Shot', 'Handheld'];

const aspectRatios = ['16:9', '9:16', '1:1', '21:9'];

function createScenes(prompt, style, duration) {
  const beats = [
    'Establishing shot',
    'Character focus',
    'Action highlight',
    'Atmospheric detail',
    'Closing shot',
    'Hero moment',
    'Transition bridge',
  ];

  const totalScenes = Math.max(3, Math.min(6, Math.round(duration / 7)));

  return Array.from({ length: totalScenes }).map((_, index) => ({
    id: `${Date.now()}-${index}`,
    title: `${beats[(index + 2) % beats.length]}`,
    description: `${beats[(index + 2) % beats.length]} that reflects ${style.toLowerCase()} aesthetics for "${prompt}".`,
    duration: `${Math.max(3, Math.round(duration / totalScenes))}s`,
  }));
}

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('A neon-lit alleyway chase between autonomous drones at dusk');
  const [style, setStyle] = useState(styleOptions[0]);
  const [motion, setMotion] = useState(motionPresets[0]);
  const [ratio, setRatio] = useState(aspectRatios[0]);
  const [duration, setDuration] = useState(45);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);

  const summary = useMemo(() => {
    if (!result) return '';
    return `Generated ${result.scenes.length} scene storyboard with ${ratio} framing and ${motion} motion cues.`;
  }, [result, motion, ratio]);

  const handleGenerate = (event) => {
    event.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      const scenes = createScenes(prompt, style, duration);
      setResult({
        id: Date.now(),
        prompt,
        style,
        duration,
        motion,
        ratio,
        scenes,
      });
      setIsGenerating(false);
    }, 900);
  };

  return (
    <div className="generator__panel generator__panel--video">
      <div className="generator__header">
        <h2>Video Studio</h2>
        <p>
          Assemble cinematic sequences with shot pacing, camera moves, and scene breakdowns tuned to
          your narrative.
        </p>
      </div>

      <form className="generator__form" onSubmit={handleGenerate}>
        <label>
          Narrative prompt
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={3}
            required
          />
        </label>

        <div className="grid grid--three">
          <label>
            Style
            <select value={style} onChange={(event) => setStyle(event.target.value)}>
              {styleOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Camera motion
            <select value={motion} onChange={(event) => setMotion(event.target.value)}>
              {motionPresets.map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
            </select>
          </label>

          <label>
            Aspect ratio
            <select value={ratio} onChange={(event) => setRatio(event.target.value)}>
              {aspectRatios.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Duration (seconds)
          <input
            type="number"
            min={6}
            max={120}
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value))}
          />
        </label>

        <button type="submit" className="button button--primary" disabled={isGenerating}>
          {isGenerating ? 'Generating storyboard…' : 'Generate storyboard'}
        </button>
      </form>

      {result && (
        <div className="video-result">
          <div className="video-result__summary">
            <h3>Storyboard plan</h3>
            <p>{summary}</p>
          </div>

          <div className="video-result__grid">
            {result.scenes.map((scene, index) => (
              <div key={scene.id} className="video-scene">
                <span className="video-scene__index">{index + 1}</span>
                <div className="video-scene__meta">
                  <h4>{scene.title}</h4>
                  <p>{scene.description}</p>
                  <span className="video-scene__duration">{scene.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

