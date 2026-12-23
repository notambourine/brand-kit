import { Marpit } from "@marp-team/marpit";
import { ntDeck } from "../deck-engine.mjs";
import theme from "../deck.css?raw";
import layouts from "./deck-layouts.md?raw";
import proposal from "../examples/deck-proposal.md?raw";
import recap from "../examples/deck-recap.md?raw";
import review from "../examples/deck.md?raw";

export default {
  title: "Decks",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
};

// The same path a web page takes: Marpit, the theme, and tokens.css on the page.
function deck(markdown) {
  const marpit = new Marpit({
    inlineSVG: true,
    markdown: ["default", { html: true, breaks: true }],
  });
  marpit.themeSet.default = marpit.themeSet.add(theme);
  marpit.use(ntDeck);
  const { html, css } = marpit.render(markdown);
  return `<style>${css}
    div.marpit { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 16px; padding: 16px; }
    div.marpit > svg { display: block; width: 100%; height: auto; }</style>${html}`;
}

export const Layouts = { render: () => deck(layouts) };
export const Review = { render: () => deck(review) };
export const Proposal = { render: () => deck(proposal) };
export const Recap = { render: () => deck(recap) };
