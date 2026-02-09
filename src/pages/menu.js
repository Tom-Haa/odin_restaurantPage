function createSpan(text, className) {
  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add(className);
  return span;
}

function createMenuSection({ title, items, imgSrc, imgAlt, reverse = false }) {
  const section = document.createElement("section");
  section.classList.add("menu-section");
  if (reverse) section.classList.add("reverse");

  const media = document.createElement("div");
  media.classList.add("menu-media");

  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = imgAlt || title;

  media.append(img);

  const content = document.createElement("div");
  content.classList.add("menu-content");

  const h2 = document.createElement("h2");
  h2.classList.add("menu-title");
  h2.append(createSpan(title, "menu-title-gradient"));

  const ul = document.createElement("ul");
  ul.classList.add("menu-list");

  items.forEach((label) => {
    const li = document.createElement("li");
    li.textContent = label;
    ul.append(li);
  });

  content.append(h2, ul);
  section.append(media, content);

  return section;
}

export default function createMenu() {
  const wrapper = document.createElement("div");
  wrapper.classList.add("menu");

  wrapper.append(
    createMenuSection({
      title: "Sushi",
      items: ["Nebula Maki", "Lunar Nigiri", "Starfall Uramaki", "Comet Temaki", "Orbit Rolls"],
      imgSrc: new URL("../assets/sushi.png", import.meta.url),
      imgAlt: "Sushi",
      reverse: false,
    }),
    createMenuSection({
      title: "Ramen",
      items: ["Stardust Shoyu", "Cosmic Miso", "Void Tantan", "Meteor Tonkotsu", "Moon Egg Deluxe"],
      imgSrc: new URL("../assets/ramen.png", import.meta.url),
      imgAlt: "Ramen bowl",
      reverse: true,
    }),
    createMenuSection({
      title: "Onigiri",
      items: ["Solar Salmon", "Galaxy Tuna Mayo", "Plum Nebula", "Spicy Comet", "Sesame Stardust"],
      imgSrc: new URL("../assets/onigiri.png", import.meta.url),
      imgAlt: "Onigiri",
      reverse: false,
    }),
    createMenuSection({
      title: "Drinks",
      items: ["Milkyway Soda", "Starlight Tea", "Nebula Latte", "Zero-G Matcha", "Cosmic Citrus"],
      imgSrc: new URL("../assets/cocktail.png", import.meta.url),
      imgAlt: "Drink",
      reverse: true,
    })
  );

  return wrapper;
}
