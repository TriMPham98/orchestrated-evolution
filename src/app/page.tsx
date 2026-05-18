'use client';

import React from 'react';
import Link from 'next/link';

export default function OrchestratedEvolutionDashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Orchestrated Evolution</h1>
            <p className="text-zinc-400 text-sm">Tri Pham • ENFP-A • Arranger • Futuristic • Strategic</p>
          </div>
          <div className="flex gap-4">
            <Link href="/daily" className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 transition">Daily Check-in</Link>
            <Link href="/weekly" className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 transition">Weekly Review</Link>
            <Link href="/vision" className="px-4 py-2 rounded-lg bg-white text-black hover:bg-zinc-200 transition">Future Self</Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Welcome */}
        <div className="mb-12">
          <h2 className="text-4xl font-semibold tracking-tighter mb-2">Welcome back, Tri.</h2>
          <p className="text-xl text-zinc-400">Let’s conduct another day of intentional growth.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-zinc-900 rounded-2xl p-6">
            <div className="text-sm text-zinc-500 mb-1">Current Streak</div>
            <div className="text-4xl font-semibold">12 days</div>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6">
            <div className="text-sm text-zinc-500 mb-1">Weekly Score Avg</div>
            <div className="text-4xl font-semibold">8.4</div>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6">
            <div className="text-sm text-zinc-500 mb-1">Development Focus</div>
            <div className="text-4xl font-semibold">72%</div>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-6">
            <div className="text-sm text-zinc-500 mb-1">Next Review</div>
            <div className="text-4xl font-semibold">in 4 days</div>
          </div>
        </div>

        {/* Today’s Focus */}
        <div className="mb-12">
          <h3 className="text-lg font-medium mb-4 text-zinc-400">Today’s Orchestration</h3>
          <div className="bg-zinc-900 rounded-2xl p-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">Morning Vision Activation</div>
                  <div className="text-sm text-zinc-500">5 min • Review Future Self</div>
                </div>
                <button className="px-5 py-2 bg-white text-black rounded-xl text-sm font-medium">Start</button>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">Strategic Daily Arranging</div>
                  <div className="text-sm text-zinc-500">10 min • Choose 3 high-impact actions</div>
                </div>
                <button className="px-5 py-2 bg-white text-black rounded-xl text-sm font-medium">Start</button>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">Evening Ownership Review</div>
                  <div className="text-sm text-zinc-500">10 min • Reflect & capture lessons</div>
                </div>
                <button className="px-5 py-2 bg-white text-black rounded-xl text-sm font-medium">Start</button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-medium mb-4 text-zinc-400">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/weekly" className="block p-6 bg-zinc-900 hover:bg-zinc-800 rounded-2xl transition">
              <div className="font-medium mb-1">Run Weekly Orchestration</div>
              <div className="text-sm text-zinc-500">Score your week across 4 dimensions</div>
            </Link>
            <Link href="/vision" className="block p-6 bg-zinc-900 hover:bg-zinc-800 rounded-2xl transition">
              <div className="font-medium mb-1">Update Future Self Vision</div>
              <div className="text-sm text-zinc-500">Refine where you’re headed</div>
            </Link>
            <Link href="/daily" className="block p-6 bg-zinc-900 hover:bg-zinc-800 rounded-2xl transition">
              <div className="font-medium mb-1">Log Red Flag Moment</div>
              <div className="text-sm text-zinc-500">Capture when speed overtook development</div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
