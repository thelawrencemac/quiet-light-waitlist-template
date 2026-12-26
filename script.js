(() => {
  "use strict";
  const config = window.WAITLIST_CONFIG || { copy: {}, lessons: [], testimonials: [] };
  document.querySelectorAll("[data-copy]").forEach(el => {
    const copy = config.copy[el.dataset.copy];
    if (typeof copy === "string") el.textContent = copy;
  });
  const logo = document.querySelector("[data-logo-image]");
  const wordmark = document.querySelector("[data-wordmark]");
  if (logo && wordmark && config.logoImage) {
    logo.alt = config.copy.brand || "Course logo";
    logo.addEventListener("load", () => {
      logo.hidden = false;
      wordmark.hidden = true;
    }, { once: true });
    logo.addEventListener("error", () => {
      logo.hidden = true;
      wordmark.hidden = false;
    }, { once: true });
    logo.src = config.logoImage;
  }
  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt) node.textContent = txt;
    return node;
  };
  for (const lesson of config.lessons || []) {
    const article = el("article", "lesson-card");
    const image = el("img", "lesson-image");
    image.src = lesson.image;
    image.alt = lesson.alt || lesson.title;
    image.loading = "lazy";
    image.width = 600;
    image.height = 600;
    article.append(image, el("h3", "", lesson.title), el("p", "", lesson.detail));
    document.querySelector("#lesson-grid").append(article);
  }
  for (const testimonial of config.testimonials || []) {
    const article = el("article","quote-card");
    article.append(el("blockquote","",testimonial.quote),el("cite","",testimonial.name),el("span","quote-label",testimonial.label));
    document.querySelector("#quote-grid").append(article);
  }
  for (const form of document.querySelectorAll("[data-form]")) {
    const note = form.querySelector("[data-form-note]");
    const message = form.querySelector("[data-form-message]");
    const button = form.querySelector("button");
    const setMessage = (kind, text) => {
      message.dataset.kind = kind;
      message.textContent = text;
    };
    if (config.endpoint) note.textContent = "We'll email you when enrollment opens.";
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (!config.endpoint) {
        setMessage("success", "Thanks for trying the template! This is a demo, so your details were not sent or saved.");
        form.reset();
        return;
      }
      button.disabled = true;
      button.textContent = "Joining…";
      setMessage("", "");
      try {
        const fields = new FormData(form);
        const response = await fetch(config.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: String(fields.get("name")).trim(), email: String(fields.get("email")).trim(), source: "quiet-light-waitlist" })
        });
        if (!response.ok) throw new Error("Signup failed");
        form.reset();
        setMessage("success", "You're on the list! We'll be in touch when enrollment opens.");
      } catch (error) {
        setMessage("error", "Something went wrong. Please try again in a moment.");
      } finally {
        button.disabled = false;
        button.textContent = config.copy.button || "Join the waitlist";
      }
    });
  }
})();
