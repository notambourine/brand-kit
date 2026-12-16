import footer from "../examples/footer.html?raw";
import header from "../examples/header.html?raw";
import hero from "../examples/hero.html?raw";

export default { title: "Shell", parameters: { layout: "fullscreen" } };

function preview(html) {
  return html.replace(
    /href="\//g,
    'target="_blank" rel="noopener" href="https://notambourine.com/',
  );
}

export const Header = { render: () => preview(header) };
export const Footer = { render: () => preview(footer) };
export const Hero = { render: () => preview(hero) };
export const Page = {
  render: () => {
    const homeHeader = header.replace(
      /<a href="\/" class="nt-brand"[\s\S]*?<\/a>/,
      "",
    );
    return preview(`${homeHeader}<main>${hero}</main>${footer}`);
  },
};
