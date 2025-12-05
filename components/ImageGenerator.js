'use client';

import { useMemo, useState } from 'react';

const artStyles = [
  'Photorealistic',
  'Studio Portrait',
  'Concept Art',
  'Isometric',
  'Oil Painting',
  'Line Art',
  'Voxel',
];

const lightingSettings = ['Golden Hour', 'Hard Key Light', 'Soft Ambient', 'Backlit', 'Volumetric'];

const compositions = ['Close-up', 'Medium Shot', 'Wide Shot', 'Bird View', 'Macro Detail'];

function buildGallery(prompt, style, lighting, composition) {
  const palette = [
    ['#3c3b6e', '#2a9d8f'],
    ['#f4a261', '#e76f51'],
    ['#6c63ff', '#b5179e'],
    ['#14213d', '#fca311'],
    ['#219ebc', '#023047'],
    ['#8338ec', '#ff006e'],
  ];

  return Array.from({ length: 4 }).map((_, index) => {
    const colors = palette[index % palette.length];
    return {
      id: `${Date.now()}-${index}`,
      caption: `${style} • ${composition} • ${lighting}`,
      prompt: `${prompt} rendered as ${style.toLowerCase()} with ${lighting.toLowerCase()} lighting in a ${composition.toLowerCase()}`,
      gradient: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
    };
  });
}

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('Futuristic city skyline rising above floating gardens');
  const [style, setStyle] = useState(artStyles[2]);
  const [lighting, setLighting] = useState(lightingSettings[0]);
  const [composition, setComposition] = useState(compositions[2]);
  const [results, setResults] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const promptSummary = useMemo(() => {
    if (!results.length) return '';
    return `Generated ${results.length} variations exploring ${style.toLowerCase()} aesthetics with ${lighting.toLowerCase()} lighting.`;
  }, [results, style, lighting]);

  const handleGenerate = (event) => {
    event.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      setResults(buildGallery(prompt, style, lighting, composition));
      setIsGenerating(false);
    }, 700);
  };

  return (
    <div className="generator__panel generator__panel--image">
      <div className="generator__header">
        <h2>Image Forge</h2>
        <p>
          Create cohesive concept art sets with fine control over lighting, lensing, and composition
          in every frame.
        </p>
      </div>

      <form className="generator__form" onSubmit={handleGenerate}>
        <label>
          Visual concept prompt
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={3}
            required
          />
        </label>

        <div className="grid grid--three">
          <label>
            Art style
            <select value={style} onChange={(event) => setStyle(event.target.value)}>
              {artStyles.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Lighting
            <select value={lighting} onChange={(event) => setLighting(event.target.value)}>
              {lightingSettings.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Composition
            <select value={composition} onChange={(event) => setComposition(event.target.value)}>
              {compositions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button type="submit" className="button button--primary" disabled={isGenerating}>
          {isGenerating ? 'Rendering variations…' : 'Generate variations'}
        </button>
      </form>

      {results.length > 0 && (
        <div className="image-result">
          <div className="image-result__summary">
            <h3>Concept gallery</h3>
            <p>{promptSummary}</p>
          </div>
          <div className="image-result__grid">
            {results.map((item) => (
              <div key={item.id} className="image-card">
                <div className="image-card__preview" style={{ backgroundImage: item.gradient }}>
                  <span className="image-card__badge">{style}</span>
                </div>
                <div className="image-card__body">
                  <p>{item.prompt}</p>
                  <span>{item.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

