'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DailyCheckIn() {
  const [morningDone, setMorningDone] = useState(false);
  const [eveningDone, setEveningDone] = useState(false);
  const [morningNote, setMorningNote] = useState('');
  const [eveningWell, setEveningWell] = useState('');
  const [eveningResponsibility, setEveningResponsibility] = useState('');
  const [eveningMaximized, setEveningMaximized] = useState('');

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('dailyCheckIn');
    if (saved) {
      const data = JSON.parse(saved);
      setMorningNote(data.morningNote || '');
      setEveningWell(data.eveningWell || '');
      setEveningResponsibility(data.eveningResponsibility || '');
      setEveningMaximized(data.eveningMaximized || '');
      setMorningDone(!!data.morningDone);
      setEveningDone(!!data.eveningDone);
    }
  }, []);

  // Save data whenever it changes
  const saveData = (updates: any) => {
    const current = {
      morningNote,
      eveningWell,
      eveningResponsibility,
      eveningMaximized,
      morningDone,
      eveningDone,
      ...updates,
      lastUpdated: new Date().toISOString(),
    };
    localStorage.setItem('dailyCheckIn', JSON.stringify(current));
  };

  const completeMorning = () => {
    setMorningDone(true);
    saveData({ morningDone: true });
  };

  const completeEvening = () => {
    setEveningDone(true);
    saveData({ eveningDone: true });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">← Back to Dashboard</Link>

        <h1 className="text-4xl font-semibold mt-6 mb-2">Daily Rhythm</h1>
        <p className="text-zinc-400 mb-10">Conductor mode activated. Your progress is saved automatically.</p>

        {/* Morning Section */}
        <div className="mb-10">
          <h2 className="text-xl font-medium mb-4">Morning — Vision Activation</h2>
          <div className="bg-zinc-900 rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-sm mb-2">What does the best version of you look like today?</label>
              <textarea 
                value={morningNote}
                onChange={(e) => {
                  setMorningNote(e.target.value);
                  saveData({ morningNote: e.target.value });
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-24" 
                placeholder="I am focused, calm, and making meaningful progress on..." 
              />
            </div>
            <button 
              onClick={completeMorning}
              disabled={morningDone}
              className="px-6 py-3 bg-white text-black rounded-xl font-medium disabled:opacity-50"
            >
              {morningDone ? 'Morning Complete ✓' : 'Complete Morning Activation'}
            </button>
          </div>
        </div>

        {/* Evening Section */}
        <div>
          <h2 className="text-xl font-medium mb-4">Evening — Ownership Review</h2>
          <div className="bg-zinc-900 rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-sm mb-2">What went well today?</label>
              <textarea 
                value={eveningWell}
                onChange={(e) => {
                  setEveningWell(e.target.value);
                  saveData({ eveningWell: e.target.value });
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-20" 
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Where did I honor my Responsibility?</label>
              <textarea 
                value={eveningResponsibility}
                onChange={(e) => {
                  setEveningResponsibility(e.target.value);
                  saveData({ eveningResponsibility: e.target.value });
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-20" 
              />
            </div>
            <div>
              <label className="block text-sm mb-2">One thing I maximized today:</label>
              <input 
                type="text" 
                value={eveningMaximized}
                onChange={(e) => {
                  setEveningMaximized(e.target.value);
                  saveData({ eveningMaximized: e.target.value });
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4" 
              />
            </div>
            <button 
              onClick={completeEvening}
              disabled={eveningDone}
              className="px-6 py-3 bg-white text-black rounded-xl font-medium disabled:opacity-50"
            >
              {eveningDone ? 'Evening Complete ✓' : 'Complete Evening Review'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
