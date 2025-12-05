'use client';

import { useMemo, useState } from 'react';

const mediums = ['Video', 'Image', 'Music', 'Narrative', 'Marketing'];
const tones = ['Inspiring', 'Playful', 'Technical', 'Mystical', 'Minimalist'];
const complexityLevels = ['Concise', 'Detailed', 'Elaborate'];

function craftPrompts(topic, tone, medium, complexity) {
  const suffix =
    complexity === 'Concise'
      ? 'Focus on clarity with three vivid descriptors.'
      : complexity === 'Detailed'
      ? 'Include mood cues, composition details, and sensory language.'
      : 'Expand into scenario, temporal pacing, and environmental storytelling elements.';

  const base = `${medium} concept about ${topic.toLowerCase()} written in a ${tone.toLowerCase()} tone.`;

  return [
    `${base} ${suffix}`,
    `${base} Highlight contrasting textures and focal depth to enrich the scene.`,
    `${base} Emphasize narrative stakes, character perspective, and dynamic tension.`,
  ];
}

export default function PromptGenerator() {
  const [topic, setTopic] = useState('Interstellar botanical research station');
  const [medium, setMedium] = useState(mediums[0]);
  const [tone, setTone] = useState(tones[0]);
  const [complexity, setComplexity] = useState(complexityLevels[1]);
  const [prompts, setPrompts] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const summary = useMemo(() => {
    if (!prompts.length) return '';
    return `Generated ${prompts.length} optimized prompts tailored for ${medium.toLowerCase()} outputs.`;
  }, [prompts, medium]);

  const handleGenerate = (event) => {
    event.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      setPrompts(craftPrompts(topic, tone, medium, complexity));
      setIsGenerating(false);
    }, 400);
  };

  return (
    <div className="generator__panel generator__panel--prompt">
      <div className="generator__header">
        <h2>Prompt Architect</h2>
        <p>
          Generate multi-layered prompts tuned for different mediums with tone, complexity, and
          narrative control baked in.
        </p>
      </div>

      <form className="generator__form" onSubmit={handleGenerate}>
        <label>
          Creative topic
          <input
            type="text"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            required
          />
        </label>

        <div className="grid grid--three">
          <label>
            Target medium
            <select value={medium} onChange={(event) => setMedium(event.target.value)}>
              {mediums.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tone
            <select value={tone} onChange={(event) => setTone(event.target.value)}>
              {tones.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Complexity
            <select value={complexity} onChange={(event) => setComplexity(event.target.value)}>
              {complexityLevels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button type="submit" className="button button--primary" disabled={isGenerating}>
          {isGenerating ? 'Optimizing prompts…' : 'Generate prompts'}
        </button>
      </form>

      {prompts.length > 0 && (
        <div className="prompt-result">
          <div className="prompt-result__summary">
            <h3>Prompt set</h3>
            <p>{summary}</p>
          </div>
          <ul className="prompt-result__list">
            {prompts.map((promptText, index) => (
              <li key={index}>
                <span className="prompt-result__index">{index + 1}</span>
                <p>{promptText}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

