import { defineType } from "sanity";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    {
      name: "institution",
      title: "Institution",
      type: "string",
    },
    {
      name: "degree",
      title: "Degree",
      type: "string",
    },
    {
      name: "field",
      title: "Field of Study",
      type: "string",
    },
    {
      name: "startDate",
      title: "Start Date",
      type: "date",
    },
    {
      name: "endDate",
      title: "End Date (leave empty if present)",
      type: "date",
    },
    {
      name: "current",
      title: "Currently Enrolled",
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
      title: "Logo",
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
      name: "order",
      title: "Order",
      type: "number",
    },
  ],
});
