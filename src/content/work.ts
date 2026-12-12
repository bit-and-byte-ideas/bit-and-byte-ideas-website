export interface WorkItem {
  client: string;
  location: string;
  summary: string;
  url: string;
  /** Host shown as the link label, e.g. "jcbodyandpaint.com". */
  urlLabel: string;
  /** Short qualifier shown under the summary, e.g. when we maintain a site we did not design. */
  note?: string;
}

/** Section labels for the Recent Work block on /about. */
export const workSection = {
  label: 'Recent Work',
  title: 'Built for Real Businesses',
  /** Accessible name for a client link, e.g. "Visit example.com (opens in new tab)". */
  linkLabel: (urlLabel: string) => `Visit ${urlLabel} (opens in new tab)`,
};

/** Client work we are cleared to name publicly. Only state facts visible on the live site. */
export const workItems: WorkItem[] = [
  {
    client: 'J C Body & Paint',
    location: 'Auto body shop — Victorville, CA',
    summary:
      'A single-page site with an online estimate request form, a photo gallery, and click-to-call and directions links.',
    url: 'https://www.jcbodyandpaint.com',
    urlLabel: 'jcbodyandpaint.com',
  },
  {
    client: 'Larios Income Tax',
    location: 'Tax preparation & immigration services — San Diego, CA and Tijuana, B.C.',
    summary:
      'Ongoing maintenance and updates for a site covering tax preparation, immigration services, and translations, with contact details for offices on both sides of the border.',
    url: 'https://www.lariosincometax.com',
    urlLabel: 'lariosincometax.com',
    note: 'The owner launched this site on Wix before we started working together. We maintain it on that platform, so its design comes from a Wix template rather than a custom build of ours.',
  },
  {
    client: 'PixlHungry',
    location: 'Variety streamer & content creator',
    summary:
      'A branded link hub with a live/offline status badge, a short bio, and links out to Twitch, YouTube, Ko-fi, and Bluesky.',
    url: 'https://www.pixlhungry.com',
    urlLabel: 'pixlhungry.com',
  },
];
