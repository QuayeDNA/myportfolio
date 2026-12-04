import type { Profile } from "../types";

function block(text: string) {
  return [{ _type: "block" as const, style: "normal", children: [{ _type: "span" as const, text }] }];
}

export const profile: Profile = {
  _id: "profile-1",
  name: "David Quaye",
  headline: "Full-Stack Developer / Game Developer & Graphic Designer",
  businessName: "DNA-Studios",
  portraitUrl: "",
  bio: block(
    "I make things for the web, on paper, and inside game engines, working out of Accra, Ghana. Three years of full-stack work across React, Angular, and Node.js, with design and game prototyping on the side. I'd rather ship a little that works than a lot that doesn't."
  ),
  modePortals: [
    {
      mode: "software-dev",
      portalTitle: "Software Dev",
      portalTagline: "I build software that actually ships. Full-stack apps, clean APIs, and interfaces people don't have to think about.",
    },
    {
      mode: "graphic-design",
      portalTitle: "Graphic Design",
      portalTagline: "I build identities that hold their own in print and on screen. Brand systems, typography, and visual language with a point of view.",
    },
    {
      mode: "game-dev",
      portalTitle: "Game Dev",
      portalTagline: "I build worlds and break them. Godot prototypes and experimental games that are more fun than they are profitable.",
    },
  ],
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/QuayeDNA" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/quaye-dna" },
    { platform: "Instagram", url: "https://instagram.com/dna_nheat" },
  ],
  email: "quayedavid245@gmail.com",
  location: "Greater Accra, Ghana",
};

export const contactInfo = {
  phone: "+233 592 078 372",
  email: "quayedavid245@gmail.com",
  github: "https://github.com/QuayeDNA",
  linkedin: "https://linkedin.com/in/quaye-dna",
};