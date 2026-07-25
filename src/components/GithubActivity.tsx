"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const GITHUB_USERNAME = "YashAditya1212";

interface Stats {
  stars: number | null;
  repos: number | null;
  followers: number | null;
  contributions: number | null;
}

function StatCard({ label, value, suffix = "" }: { label: string; value: number | null; suffix?: string }) {
  return (
    <div className="bg-panel border border-line rounded-2xl px-8 py-10 flex-1 min-w-[160px]">
      <div className="font-display text-4xl md:text-5xl text-cyanBright">
        {value === null ? "—" : value.toLocaleString()}
        {value !== null ? suffix : ""}
      </div>
      <div className="font-mono text-xs uppercase tracking-widest text-ivoryFaint mt-3">
        {label}
      </div>
    </div>
  );
}

export default function GithubActivity() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/github-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setStats(data))
      .catch(() => setStats(null));
  }, []);

  return (
    <section className="border-t border-line py-24 md:py-32 px-6 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto"
      >
        
        <h2 className="font-display text-3xl md:text-5xl mt-3 mb-10">
          GitHub Stats
        </h2>

        <div className="flex flex-wrap gap-5">
          {/* <StatCard label="Contributions (past year)" value={stats?.contributions ?? null} /> */}
          <StatCard label="Total stars earned" value={stats?.stars ?? null} />
          <StatCard label="Public repositories" value={stats?.repos ?? null} />
          <StatCard label="Followers" value={stats?.followers ?? null} />
        </div>

        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 mt-8 font-mono text-xs uppercase tracking-widest text-ivoryDim hover:text-cyanBright transition-colors"
        >
          View full profile ↗
        </a>
      </motion.div>
    </section>
  );
}
