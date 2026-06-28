import { defineType } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
    },
    {
      name: "headline",
      title: "Headline",
      type: "string",
    },
    {
      name: "bio",
      title: "Bio",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "avatar",
      title: "Avatar",
      type: "image",
    },
    {
      name: "modePortals",
      title: "Mode Portals",
      type: "array",
      of: [
        {
          type: "object",
          name: "modePortal",
          fields: [
            {
              name: "mode",
              title: "Mode",
              type: "string",
              options: {
                list: [
                  { title: "Game Dev", value: "game-dev" },
                  { title: "Graphic Design", value: "graphic-design" },
                  { title: "Software Dev", value: "software-dev" },
                ],
              },
            },
            {
              name: "portalTitle",
              title: "Portal Title",
              type: "string",
            },
            {
              name: "portalTagline",
              title: "Portal Tagline",
              type: "text",
            },
            {
              name: "portalImage",
              title: "Portal Image",
              type: "image",
            },
          ],
        },
      ],
    },
    {
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          name: "socialLink",
          fields: [
            { name: "platform", title: "Platform", type: "string" },
            { name: "url", title: "URL", type: "url" },
          ],
        },
      ],
    },
    {
      name: "email",
      title: "Email",
      type: "string",
    },
    {
      name: "location",
      title: "Location",
      type: "string",
    },
  ],
});
