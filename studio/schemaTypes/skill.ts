import { defineType } from "sanity";

export const skill = defineType({
  name: "skill",
  title: "Skill",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
    },
    {
      name: "category",
      title: "Category",
      type: "string",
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
      name: "proficiency",
      title: "Proficiency (1-5)",
      type: "number",
      validation: (rule) => rule.min(1).max(5),
    },
  ],
});
