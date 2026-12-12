import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `agentRules` is left at its default (on purpose, not an oversight): it
  // only re-affirms the static "This is NOT the Next.js you know" block
  // already committed in AGENTS.md, which is a no-op once that block
  // matches. Setting it to false does NOT disable the feature - it makes
  // `next dev`/`next build` actively strip the block instead, and since
  // AGENTS.md contains nothing else, that empties the file and Next
  // deletes it outright (see node_modules/next/dist/server/lib/
  // generate-agent-files.js, removeManagedBlockFromFile). Found this by
  // watching it happen twice.
  //
  // What we do disable: the parts that write *forward-looking*
  // instructions into a file that feeds straight into this project's own
  // AI-agent instructions (see CLAUDE.md's `@AGENTS.md` import) -
  // "agentUpgrade" tells agents to follow whatever upgrade reminders it
  // writes there later, and "agentFeedback" tells agents to run a CLI
  // command and send "anonymized facts" off-repo. Neither is something to
  // leave enabled by default.
  experimental: {
    agentUpgrade: false,
    agentFeedback: false,
  },
};

export default nextConfig;
