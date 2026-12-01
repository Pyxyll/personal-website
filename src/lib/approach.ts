// How I work: the habits behind the work, each with the place it showed up.
//
// The homepage's "How I work" section renders this, and lib/ai.ts passes it
// to the AI files, so the two can't disagree. Every example is a real one
// from The B!G Idea's platform; its case study has the longer version.
//
// Keep each one to a habit and its evidence. No adjectives about myself:
// the example is the claim.

export interface Principle {
  title: string;
  body: string;
}

export const approach = {
  /** Opens the section, larger than the rest. */
  intro:
    "Good code is half the job. The other half is finding out what people need, which isn't always what they ask for, and seeing what the whole thing needs before anyone asks. Six habits I work by, and where each one showed up on The B!G Idea's platform.",

  principles: [
    {
      title: "Solve the problem, not the request.",
      body:
        "People describe the fix they've already pictured, so I look for the problem under it. The programme had always struggled with email, and my brief was to find a fix. Rather than patch the templates, I built a mail engine that staff now run themselves.",
    },
    {
      title: "Hold only what you need.",
      body:
        "The platform's students are under 18, so they don't get accounts. A team works from a link its teacher can rotate, and the platform keeps far less about young people than a login system would need.",
    },
    {
      title: "Look past the brief.",
      body:
        "Issues used to reach me secondhand, by email, Google Chat and Monday.com. Nobody asked for a ticketing system, so I built one into the platform, and issues now land in one place, logged by the person who hit them.",
    },
    {
      title: "Ship in steps, keep the lights on.",
      body:
        "I kept the old platform running and improving while its replacement was built: faster, with issue reports down about 92%. The new one launched in August with what schools needed, after we cut what could go.",
    },
    {
      title: "Make the right way the easy way.",
      body:
        "Three outside suppliers worked on the platform with me. They worked from written conventions and one backlog, everything they sent was reviewed, and the build refuses any admin page without a permission rule. Getting it right shouldn't depend on remembering.",
    },
    {
      title: "The agent types. I decide.",
      body:
        "I use AI agents for code, tests, documentation and reviews, and I'm the gate: nothing merges until the tests pass and I've reviewed it. Calls that are expensive to get wrong, like what the platform holds about young people, stay with a person.",
    },
  ] as Principle[],

  /** Where the longer version is. */
  proof: { label: "The whole story", href: "/work/learning-platform/" },
};
