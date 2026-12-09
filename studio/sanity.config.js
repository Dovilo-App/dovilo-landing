import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { media } from 'sanity-plugin-media';
import { markdownSchema } from 'sanity-plugin-markdown';
import { schemaTypes } from './schemaTypes/index.js';

export default defineConfig({
  name: 'dovilo',
  title: 'Dovilo',

  projectId: '3unyshld',
  dataset: 'production',

  /* media: the "Media" tab, a library to upload, tag and reuse images across posts.
   * markdownSchema: the `markdown` field type (the body), with drag-and-drop image
   * upload. The value is still a plain string, so build-blog.mjs and the API see no change. */
  plugins: [structureTool(), media(), markdownSchema()],

  schema: { types: schemaTypes },

  document: {
    /* "Open preview" on a post goes to the published page. */
    productionUrl: async (prev, { document }) =>
      document?._type === 'post' && document?.slug?.current
        ? `https://dovilo.app/blog/${document.slug.current}/`
        : prev,
  },
});
