'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const moods = ['Ethereal', 'Epic', 'Lo-fi', 'Cinematic', 'Synthwave', 'Organic'];
const instrumentFamilies = ['Strings', 'Synth Pads', 'World Percussion', 'Analog Bass', 'Piano'];

function buildArrangement(mood, bpm) {
  const sections = [
    { label: 'Intro', bars: 8, focus: 'Atmosphere build' },
    { label: 'Verse', bars: 16, focus: 'Melodic motif' },
    { label: 'Bridge', bars: 8, focus: 'Texture variation' },
    { label: 'Chorus', bars: 16, focus: 'Layered dynamics' },
    { label: 'Outro', bars: 8, focus: 'Fade & resolve' },
  ];

  return sections.map((section, index) => ({
    id: `${section.label}-${index}`,
    ...section,
    bpm,
    mood,
  }));
}

export default function MusicGenerator() {
  const [prompt, setPrompt] = useState('Evolving synthwave score for a neon skyline flythrough');
  const [mood, setMood] = useState(moods[0]);
  const [bpm, setBpm] = useState(96);
  const [leadInstrument, setLeadInstrument] = useState(instrumentFamilies[3]);
  const [arrangement, setArrangement] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const audioContextRef = useRef(null);
  const oscillatorsRef = useRef([]);

  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch (error) {
          // oscillator might already be stopped
        }
      });
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const arrangementSummary = useMemo(() => {
    if (!arrangement.length) return '';
    return `Generated ${arrangement.length} section arrangement with ${mood.toLowerCase()} dynamics at ${bpm} BPM.`;
  }, [arrangement, mood, bpm]);

  const handleGenerate = (event) => {
    event.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      setArrangement(buildArrangement(mood, bpm));
      setIsGenerating(false);
    }, 600);
  };

  const playPreview = async () => {
    if (typeof window === 'undefined') return;
    if (!audioContextRef.current) {
      audioContextRef.current = new window.AudioContext();
    }

    const context = audioContextRef.current;
    const now = context.currentTime;
    const baseFrequencies = [220, 277, 330, 440];
    const envelopeDuration = 0.6;

    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch (error) {
        // already stopped
      }
    });
    oscillatorsRef.current = [];

    baseFrequencies.forEach((frequency, index) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = mood === 'Ethereal' ? 'sine' : 'sawtooth';
      osc.frequency.value = frequency * (1 + index * 0.05);
      osc.connect(gain);
      gain.connect(context.destination);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.2 / (index + 1), now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + envelopeDuration);

      osc.start(now + index * 0.15);
      osc.stop(now + envelopeDuration + index * 0.15);

      oscillatorsRef.current.push(osc);
    });
  };

  return (
    <div className="generator__panel generator__panel--music">
      <div className="generator__header">
        <h2>Music Lab</h2>
        <p>
          Compose adaptive soundscapes with structured arrangements, tempo control, and tonal
          direction that syncs to your visuals.
        </p>
      </div>

      <form className="generator__form" onSubmit={handleGenerate}>
        <label>
          Audio brief
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={3}
            required
          />
        </label>

        <div className="grid grid--three">
          <label>
            Mood palette
            <select value={mood} onChange={(event) => setMood(event.target.value)}>
              {moods.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tempo (BPM)
            <input
              type="number"
              min={60}
              max={160}
              value={bpm}
              onChange={(event) => setBpm(Number(event.target.value))}
            />
          </label>

          <label>
            Lead instrument
            <select value={leadInstrument} onChange={(event) => setLeadInstrument(event.target.value)}>
              {instrumentFamilies.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="music-actions">
          <button type="submit" className="button button--primary" disabled={isGenerating}>
            {isGenerating ? 'Designing arrangement…' : 'Generate arrangement'}
          </button>
          <button type="button" className="button button--ghost" onClick={playPreview}>
            Play preview tone
          </button>
        </div>
      </form>

      {arrangement.length > 0 && (
        <div className="music-result">
          <div className="music-result__summary">
            <h3>Arrangement blueprint</h3>
            <p>{arrangementSummary}</p>
            <span>Lead instrument focus: {leadInstrument}</span>
          </div>
          <div className="music-result__timeline">
            {arrangement.map((section, index) => (
              <div key={section.id} className="music-section">
                <span className="music-section__index">{index + 1}</span>
                <div className="music-section__details">
                  <div className="music-section__header">
                    <h4>{section.label}</h4>
                    <span>{section.bars} bars • {section.bpm} BPM</span>
                  </div>
                  <p>{section.focus} with {section.mood.toLowerCase()} energy.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

