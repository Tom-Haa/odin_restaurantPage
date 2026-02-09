export default function createAbout() {
  const container = document.createElement("div");
  container.classList.add("about");

  const headline = document.createElement("h1");
  headline.textContent = "About milkyway.cafe";

  const intro = document.createElement("p");
  intro.textContent =
    "Somewhere between the stars, a hungry crew once asked a simple question: " +
    "What if comfort food existed beyond Earth?";

  const paragraph1 = document.createElement("p");
  paragraph1.textContent =
    "milkyway.cafe started as a small floating ramen bar, built for travelers, " +
    "drifters, and anyone who forgot what day it is in zero gravity. " +
    "We serve handmade noodles, slow broths, and food that feels like home — " +
    "even if home is several light-years away.";

  const paragraph2 = document.createElement("p");
  paragraph2.textContent =
    "Our menu changes with the stars, our recipes are tested by tired pilots, " +
    "and yes — the coffee machine technically violates three intergalactic safety rules.";

  const paragraph3 = document.createElement("p");
  paragraph3.textContent =
    "Dock your ship, take a seat, and stay as long as you like. " +
    "No rush. The universe can wait.";

  container.append(
    headline,
    intro,
    paragraph1,
    paragraph2,
    paragraph3
  );

  return container;
};
