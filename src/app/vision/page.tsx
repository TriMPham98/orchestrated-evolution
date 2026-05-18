'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function FutureSelfVision() {
  const [vision, setVision] = useState('');

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">← Back</Link>

        <h1 className="text-4xl font-semibold mt-6 mb-2">Future Self Vision</h1>
        <p className="text-zinc-400 mb-8">Write a letter from your future self (1 year from now).</p>

        <div className="bg-zinc-900 rounded-2xl p-8">
          <textarea
            value={vision}
            onChange={(e) => setVision(e.target.value)}
            className="w-full h-[400px] bg-zinc-950 border border-zinc-800 rounded-xl p-6 text-lg leading-relaxed resize-y"
            placeholder="Dear Tri,

It’s been an incredible year. You’ve..."
          />

          <div className="mt-6 flex justify-end">
            <button className="px-8 py-3 bg-white text-black rounded-2xl font-medium">
              Save Vision
            </button>
          </div>
        </div>

        <p className="text-xs text-zinc-500 mt-4 text-center">
          Update this quarterly. Your Future Self is counting on you.
        </p>
      </div>
    </div>
  );
}
