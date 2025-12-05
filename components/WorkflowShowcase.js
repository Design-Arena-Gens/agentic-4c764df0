'use client';

const milestones = [
  {
    label: 'Ideate',
    title: 'Prompt Architect',
    description: 'Generate structured multi-modal prompts with tone, style, and narrative pacing.',
  },
  {
    label: 'Visualize',
    title: 'Image Forge',
    description: 'Translate prompts into consistent concept frames and reference boards.',
  },
  {
    label: 'Direct',
    title: 'Video Studio',
    description: 'Expand frames into cinematic sequences with adaptive transitions.',
  },
  {
    label: 'Score',
    title: 'Music Lab',
    description: 'Compose immersive soundtracks that sync with story beats automatically.',
  },
];

export default function WorkflowShowcase() {
  return (
    <section className="section workflow">
      <div className="section__header">
        <h2>Creative operating system from spark to premiere</h2>
        <p>
          Move fluidly between idea, visual exploration, and final production. Every generator is
          aware of project context, so updates cascade instantly.
        </p>
      </div>
      <div className="workflow__timeline">
        {milestones.map((milestone, index) => (
          <div key={milestone.label} className="workflow__step">
            <span className="workflow__index">{index + 1}</span>
            <div className="workflow__meta">
              <span className="workflow__label">{milestone.label}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

