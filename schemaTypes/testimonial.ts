import { defineField, defineType } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "authorName",
      title: "Author name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorRole",
      title: "Role / trip",
      type: "string",
      description: 'e.g. "Kazakhstan Summer 2025"',
    }),
    defineField({
      name: "avatar",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "rating",
      title: "Rating (1–5)",
      type: "number",
      validation: (rule) => rule.min(1).max(5).integer(),
    }),
  ],
  preview: {
    select: { title: "authorName", subtitle: "authorRole", media: "avatar" },
    prepare({ title, subtitle, media }) {
      return { title: title ?? "Untitled", subtitle, media };
    },
  },
});
