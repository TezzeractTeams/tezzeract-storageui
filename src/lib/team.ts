// The people shown on the Company page.
// Names and roles are from tezzeract.com. Photos are still a stand-in.
// Photos go in public/images/team/ as portrait (2:3) head-and-shoulders images, e.g.
// photo: "/images/team/jane.webp". Remove the background (transparent PNG or WebP) so the card's
// blue spotlight shows behind the person.

export interface TeamMember {
  name: string;
  role: string;
  /** One short, personal line, shown when the card is hovered or focused. Leave out until the person has written one. */
  line?: string;
  photo?: string;
}

export const TEAM: TeamMember[] = [
  { name: "Shanilka Rajapaksha", role: "Founder" },
  { name: "Nataly Undugodage", role: "Head of People & Culture" },
  { name: "Laura Sardinha", role: "Consultant Marketing & PR" },
  { name: "Nipun Koshalya", role: "Product, Human Interaction & Motion Design Specialist" },
  { name: "Oneli Kumarasinghe", role: "Web Development & E-commerce Specialist" },
  { name: "Wehan Himsara", role: "Software Engineer" },
  { name: "Sakith Seneviratne", role: "Associate Software Engineer" },
].map((person) => ({
  ...person,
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
