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
    "Most of my job is writing code, and a lot of the rest is finding out what the people using it need. These are six habits I work by, each with the place it showed up on The B!G Idea's platform.",

  principles: [
    {
      title: "Find the problem first.",
      body:
        "People often describe the fix they've already pictured, so I look for the problem under it. My brief was to fix the programme's email. The old WordPress mail had poor deliverability, and every change to it waited on a developer, so I built a mail engine of scheduled and batched sends that staff now run themselves.",
    },
    {
      title: "Hold only what you need.",
      body:
        "The platform's students are under 18, so they don't get accounts. A team works from a link its teacher can rotate, and the platform keeps far less about young people than a login system would need.",
    },
    {
      title: "Look past the brief.",
      body:
        "Issues used to reach me secondhand, by email, Google Chat and Monday.com, and the informal way of tracking them drifted. Nobody asked for a ticketing system, and staff wouldn't have taken up another paid tool just to log issues, so I built one into the platform they already used. Every issue and request now lands in one place, and the whole organisation handles them the same way.",
    },
    {
      title: "Keep the old system running.",
      body:
        "I inherited a WordPress platform built by others and heavily reliant on ACF, and the programme ran on it. I removed plugin bloat, added features users needed and kept it running while its replacement was built. Issue reports fell by about 92%, and page navigation got about 15% faster. The new platform launched in August with everything schools needed.",
    },
    {
      title: "Write the rules down.",
      body:
        "Three external teams worked on the platform with me, to coding standards I wrote, and I was their technical lead. I made the final technical calls and reviewed everything they sent, and worked through each design with the agency. The build also fails if an admin page has no permission rule, so nobody has to remember to add one.",
    },
    {
      title: "Check what AI writes.",
      body:
        "I use AI agents for code, tests, documentation and code review. Nothing they write merges until it passes the tests and I've reviewed it, and they never touch student data.",
    },
  ] as Principle[],

  /** Where the longer version is. */
  proof: { label: "The whole story", href: "/work/learning-platform/" },
};
