import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't let `next dev`/`next build` write agent-facing instructions into
  // AGENTS.md - that file feeds straight into this project's AI-agent
  // instructions (see CLAUDE.md), and a tool auto-appending text telling
  // agents to "follow" whatever it writes there next time isn't something
  // to leave enabled by default.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
