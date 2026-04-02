import { defineField, defineType } from "sanity";

export const itineraryDayType = defineType({
  name: "itineraryDay",
  title: "Itinerary day",
  type: "object",
  fields: [
    defineField({
      name: "dayNumber",
      title: "Day",
      type: "number",
      description: "Day number in the trip (1, 2, 3…)",
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "Short overview of the day",
    }),
    defineField({
      name: "activities",
      title: "Activities / bullet points",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: { title: "title", day: "dayNumber" },
    prepare({ title, day }) {
      return { title: day ? `Day ${day}: ${title}` : title };
    },
  },
});
