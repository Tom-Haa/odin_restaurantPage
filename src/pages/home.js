function createSpan(text, className) {
    const span = document.createElement("span");
    span.textContent = text;
    span.classList.add(className);
    return span;
}


export default function createHome() {
    const container = document.createElement("div");
    container.classList.add("home");

    const headline = document.createElement("h1");
    headline.textContent = "milkyway.cafe";

    const hero = document.createElement("div");
    hero.classList.add("home-hero");

    const text = document.createElement("p");

    text.append(
        document.createTextNode("Handmade "),
        createSpan("noodles, ", "highlight-noodles"),
        document.createElement("br"),
        document.createTextNode("delicious "),
        createSpan("broth, ", "highlight-broth"),
        document.createElement("br"),
        document.createTextNode("and "),
        createSpan("cozy vibes. ", "highlight-cozy"),
        document.createElement("br"),
        document.createTextNode("Come hungry — leave happy.")
    );

    hero.append(text);
    container.append(headline, hero);
    return container;
};