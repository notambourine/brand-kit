import badges from "../examples/badges.html?raw";
import buttons from "../examples/buttons.html?raw";
import cards from "../examples/cards.html?raw";
import engagement from "../examples/engagement.html?raw";
import feedback from "../examples/feedback.html?raw";
import form from "../examples/form.html?raw";

export default { title: "Components" };

export const Buttons = { render: () => buttons };
export const Badges = { render: () => badges };
export const Cards = { render: () => cards };
export const Engagement = { render: () => engagement };
export const Results = {
  render: () => {
    const template = document.createElement("template");
    template.innerHTML = engagement;
    return template.content.querySelector(".nt-result");
  },
};
export const Form = { render: () => form };
export const Feedback = { render: () => feedback };
