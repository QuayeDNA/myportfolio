import { defineType } from "sanity";

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    {
      name: "company",
      title: "Company",
      type: "string",
    },
    {
      name: "role",
      title: "Role",
      type: "string",
    },
    {
      name: "location",
      title: "Location",
      type: "string",
    },
    {
      name: "startDate",
      title: "Start Date",
      type: "date",
    },
    {
      name: "endDate",
      title: "End Date (leave empty if current)",
      type: "date",
    },
    {
      name: "current",
      title: "Current Position",
      type: "boolean",
    },
    {
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "logo",
      title: "Company Logo",
      type: "image",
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
      name: "order",
      title: "Order",
      type: "number",
    },
  ],
});
