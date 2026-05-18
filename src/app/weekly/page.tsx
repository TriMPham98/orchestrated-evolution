'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function WeeklyOrchestration() {
  const [scores, setScores] = useState({
    quality: 7,
    implementation: 8,
    timeEfficiency: 6,
    development: 7,
  });
  const [saved, setSaved] = useState(false);

  // Load saved scores
  useEffect(() => {
    const savedScores = localStorage.getItem('weeklyScores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
  }, []);

  const updateScore = (key: string, value: number) => {
    const newScores = { ...scores, [key]: value };
    setScores(newScores);
    localStorage.setItem('weeklyScores', JSON.stringify(newScores));
    setSaved(false);
  };

  const saveReview = () => {
    localStorage.setItem('weeklyScores', JSON.stringify(scores));
    localStorage.setItem('lastWeeklyReview', new Date().toISOString());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const average = Math.round(
    (scores.quality + scores.implementation + scores.timeEfficiency + scores.development) / 4
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">← Back</Link>

        <h1 className="text-4xl font-semibold mt-6 mb-2">Weekly Orchestration</h1>
        <p className="text-zinc-400 mb-8">Score your week across the four key outcomes. Scores are saved automatically.</p>

        <div className="bg-zinc-900 rounded-2xl p-8 space-y-8">
          {[
            { label: "Decision Quality", key: "quality", desc: "How good were the decisions you made?" },
            { label: "Implementation", key: "implementation", desc: "How well did decisions get executed?" },
            { label: "Time Efficiency", key: "timeEfficiency", desc: "Did you move at the right pace?" },
            { label: "Development", key: "development", desc: "Did you grow or help others grow?" },
          ].map((item) => (
            <div key={item.key}>
              <div className="flex justify-between mb-2">
                <div>
                  <div className="font-medium">{item.label}</div>
                  <div className="text-sm text-zinc-500">{item.desc}</div>
                </div>
                <div className="text-2xl font-semibold tabular-nums">{scores[item.key as keyof typeof scores]}</div>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={scores[item.key as keyof typeof scores]}
                onChange={(e) => updateScore(item.key, parseInt(e.target.value))}
                className="w-full accent-white"
              />
            </div>
          ))}

          <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
            <div>
              <div className="text-sm text-zinc-400">Weekly Average</div>
              <div className="text-5xl font-semibold tabular-nums">{average}</div>
            </div>
            <button 
              onClick={saveReview}
              className="px-8 py-3 bg-white text-black rounded-2xl font-medium"
            >
              {saved ? 'Saved ✓' : 'Save Weekly Review'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
