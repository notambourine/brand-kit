import { sitePreview } from "./site.js";

export default {
  title: "Exploration/Home",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
};

export const Site = {
  render: () =>
    sitePreview(
      '<a class="nt-btn nt-btn--primary nt-btn--lg" href="https://notambourine.com/tom" target="_blank" rel="noopener">Talk to Tom</a>',
    ),
};
