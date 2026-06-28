import { defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    },
    {
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "modes",
      title: "Modes",
      type: "array",
      of: [
        {
          type: "string",
          options: {
            list: [
              { title: "Game Dev", value: "game-dev" },
              { title: "Graphic Design", value: "graphic-design" },
              { title: "Software Dev", value: "software-dev" },
            ],
          },
        },
      ],
    },
    {
      name: "images",
      title: "Images",
      type: "array",
      of: [{ type: "image" }],
    },
    {
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "links",
      title: "Links",
      type: "array",
      of: [
        {
          type: "object",
          name: "link",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "url", title: "URL", type: "url" },
          ],
        },
      ],
    },
    {
      name: "featured",
      title: "Featured",
      type: "boolean",
    },
    {
      name: "order",
      title: "Order",
      type: "number",
    },
  ],
});
