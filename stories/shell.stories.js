import footer from "../examples/footer.html?raw";
import header from "../examples/header.html?raw";
import home from "../examples/home.html?raw";

export default { title: "Shell", parameters: { layout: "fullscreen" } };

function preview(html) {
  return html.replace(
    /href="\//g,
    'target="_blank" rel="noopener" href="https://notambourine.com/',
  );
}

export const Header = { render: () => preview(header) };
export const Footer = { render: () => preview(footer) };
export const Page = {
  render: () =>
    preview(
      home
        .replace("<!-- Header -->", () => header)
        .replace("<!-- Footer -->", () => footer),
    ),
};
