// The people shown on the Company page.
// PLACEHOLDER: every entry below is a stand-in. Replace them with the real team before launch.
// Photos go in public/images/team/ as portrait (2:3) head-and-shoulders images, e.g.
// photo: "/images/team/jane.webp". Remove the background (transparent PNG or WebP) so the card's
// blue spotlight shows behind the person.

export interface TeamMember {
  name: string;
  role: string;
  /** One short, personal line, shown when the card is hovered or focused. */
  line: string;
  photo?: string;
}

export const TEAM: TeamMember[] = Array.from({ length: 8 }, () => ({
  name: "Team member",
  role: "Role at Tezzeract",
  line: "One line about what they care about, in their own words.",
  // One stand-in photo on every card until the real ones arrive.
  photo: "/images/team/member.webp",
}));

/** "Jane Doe" → "JD"; shown on testimonials and client pills until a photo is added. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
