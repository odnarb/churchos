export interface SermonInputRecord {
  id: string;
  speaker: string;
  scripture: string;
  title: string;
  uploadedAt: string;
}

export interface SermonAssetRecord {
  body: string;
  id: string;
  label: string;
  type: "summary" | "clip" | "guide" | "devotional" | "blog" | "podcast";
}

const sermonInputs: SermonInputRecord[] = [
  {
    id: "sermon-kingdom-peace",
    title: "How the Kingdom Brings Peace into Chaos",
    speaker: "Sunday Teaching Team",
    scripture: "Philippians 4:4-9",
    uploadedAt: "2026-03-16T18:30:00.000Z",
  },
];

const sermonAssets: Record<string, SermonAssetRecord[]> = {
  "sermon-kingdom-peace": [
    {
      id: "asset-summary",
      type: "summary",
      label: "Sermon Summary",
      body:
        "A clean recap with the big idea, key points, and scripture anchors for the week.",
    },
    {
      id: "asset-clips",
      type: "clip",
      label: "5 Social Clips",
      body: "Vertical cutdowns with captions for short-form posting and follow-up.",
    },
    {
      id: "asset-guide",
      type: "guide",
      label: "Small Group Guide",
      body: "Discussion prompts and reflection questions built from the sermon flow.",
    },
    {
      id: "asset-devotional",
      type: "devotional",
      label: "5-Day Devotional",
      body: "A weekday follow-on that keeps the message active after Sunday.",
    },
    {
      id: "asset-blog",
      type: "blog",
      label: "Website Article",
      body: "A polished post for the church site and sermon archive.",
    },
    {
      id: "asset-podcast",
      type: "podcast",
      label: "Podcast Package",
      body: "Audio-ready publish notes with title, summary, and episode framing.",
    },
  ],
};

export function listSermonInputs() {
  return sermonInputs;
}

export function listSermonAssets(sermonId: string) {
  return sermonAssets[sermonId] ?? [];
}

