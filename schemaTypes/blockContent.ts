import { defineArrayMember, defineType } from "sanity";

/**
 * Rich text for blog posts. Links use a string `href` so editors can use
 * internal paths (e.g. /trips/goa) or full URLs.
 */
export const blockContentType = defineType({
  name: "blockContent",
  title: "Block Content",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              {
                name: "href",
                type: "string",
                title: "URL or path",
                description: 'Internal: /trips/your-slug — External: https://…',
                validation: (rule) => rule.required(),
              },
            ],
          },
        ],
      },
    }),
  ],
});
