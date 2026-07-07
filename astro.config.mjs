// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Phish Deep Dives",
      description:
        "A song-by-song deep dive into the Phish catalog — origins, composition, live history, and Jam Chart lore, every claim sourced.",
      sidebar: [
        {
          label: "Junta (1989)",
          autogenerate: { directory: "junta" },
        },
      ],
      customCss: [],
    }),
  ],
});
