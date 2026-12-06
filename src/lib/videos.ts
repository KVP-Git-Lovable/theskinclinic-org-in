export interface SkinVideo {
  id: string;
  title: string;
  tag: string;
  /** Upright (phone-shaped) video: its thumbnail is shown cropped to the upright picture in the list. */
  vertical?: boolean;
}

// The clinic's most recent uploads on its YouTube channel "Skin Talks by The Skin Clinic" (March 2026).
// To refresh: paste the newest video IDs from the channel at the top of this list.
export const VIDEOS: SkinVideo[] = [
  { id: "Z812EehR-io", title: "Fat Reduction", tag: "Skin Talks", vertical: true },
  { id: "yx8o7BRV1kw", title: "Skincare Routine by Dr. Vindhya Pai", tag: "Skin Talks", vertical: true },
  { id: "-YmJRNUVfic", title: "Botox", tag: "Treatment guide", vertical: true },
  { id: "ZxNetrk4RYo", title: "Skin Boosters", tag: "Treatment guide", vertical: true },
  { id: "tv2oHFnsvQM", title: "IPL Treatment", tag: "Treatment guide", vertical: true },
  { id: "nHmOZmG2QkA", title: "CO2 Laser", tag: "Treatment guide", vertical: true },
];

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@skintalks-drvindhyapai9526";
