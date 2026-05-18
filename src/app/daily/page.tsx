'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function DailyCheckIn() {
  const [morningDone, setMorningDone] = useState(false);
  const [eveningDone, setEveningDone] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">← Back to Dashboard</Link>

        <h1 className="text-4xl font-semibold mt-6 mb-2">Daily Rhythm</h1>
        <p className="text-zinc-400 mb-10">Conductor mode activated.</p>

        {/* Morning Section */}
        <div className="mb-10">
          <h2 className="text-xl font-medium mb-4">Morning — Vision Activation</h2>
          <div className="bg-zinc-900 rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-sm mb-2">What does the best version of you look like today?</label>
              <textarea className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-24" placeholder="I am focused, calm, and making meaningful progress on..." />
            </div>
            <button 
              onClick={() => setMorningDone(true)}
              className="px-6 py-3 bg-white text-black rounded-xl font-medium"
            >
              Complete Morning Activation
            </button>
            {morningDone && <p className="text-emerald-400 text-sm">✓ Morning complete</p>}
          </div>
        </div>

        {/* Evening Section */}
        <div>
          <h2 className="text-xl font-medium mb-4">Evening — Ownership Review</h2>
          <div className="bg-zinc-900 rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-sm mb-2">What went well today?</label>
              <textarea className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-20" />
            </div>
            <div>
              <label className="block text-sm mb-2">Where did I honor my Responsibility?</label>
              <textarea className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-20" />
            </div>
            <div>
              <label className="block text-sm mb-2">One thing I maximized today:</label>
              <input type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4" />
            </div>
            <button 
              onClick={() => setEveningDone(true)}
              className="px-6 py-3 bg-white text-black rounded-xl font-medium"
            >
              Complete Evening Review
            </button>
            {eveningDone && <p className="text-emerald-400 text-sm">✓ Evening complete — Great work today.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
