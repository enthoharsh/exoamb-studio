import { defineField, defineType } from "sanity";

/**
 * Create a single "Site settings" document in the desk (only one needed).
 * The web app reads the first document of this type.
 */
export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site title",
      type: "string",
      description: "Short brand name for footer / defaults",
      initialValue: "Exoamb Travels",
    }),
    defineField({
      name: "brandLogo",
      title: "Brand logo",
      type: "image",
      options: { hotspot: true },
      description: "Used in navbar, footer, and favicon fallback.",
    }),
    defineField({
      name: "supportEmail",
      title: "Support email",
      type: "string",
      description: "Shown in footer and mailto links",
    }),
    defineField({
      name: "supportPhone",
      title: "Support phone",
      type: "string",
    }),
    defineField({
      name: "addressLine",
      title: "Registered address",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),
    defineField({
      name: "twitterUrl",
      title: "X (Twitter) URL",
      type: "url",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook URL",
      type: "url",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site settings" };
    },
  },
});
