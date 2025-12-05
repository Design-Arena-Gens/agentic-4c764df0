'use client';

const highlights = [
  {
    title: 'Cinematic Storylines',
    description:
      'Storyboard-aware video generation stitches together scenes, pacing, and motion cues automatically.',
    accent: 'video',
  },
  {
    title: 'Adaptive Visual Styles',
    description:
      'Unlock stylized renders with adjustable art direction presets and consistent character control.',
    accent: 'image',
  },
  {
    title: 'Generative Soundscapes',
    description:
      'Layer melodies, textures, and rhythm patterns using AI-driven arrangement templates.',
    accent: 'music',
  },
  {
    title: 'Prompt Intelligence',
    description:
      'Context-aware prompt refinement boosts output quality across every generator module.',
    accent: 'prompt',
  },
];

export default function FeatureHighlights() {
  return (
    <section className="section section--tinted">
      <div className="section__header">
        <h2>Production-ready intelligence built in</h2>
        <p>
          Orchestrate every asset in a single workspace with modular generators that share context
          and creative direction.
        </p>
      </div>
      <div className="features">
        {highlights.map((highlight) => (
          <article key={highlight.title} className={`feature feature--${highlight.accent}`}>
            <h3>{highlight.title}</h3>
            <p>{highlight.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

