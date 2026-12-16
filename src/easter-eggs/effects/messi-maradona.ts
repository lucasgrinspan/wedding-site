import type { EasterEggModule } from "../types";

/**
 * Easter Egg: "¿Messi o Maradona?"
 * Adds a radio question on the RSVP form asking "Messi or Maradona?" ("¿Messi o Maradona?" in Spanish).
 * Response is automatically captured in `extras` for the host notification email.
 */
export const messiMaradonaEffect: EasterEggModule = {
  id: "messi_o_maradona",
  description:
    "Custom RSVP field: '¿Messi o Maradona?' radio question.",
  trigger: {
    effectIds: ["messi_o_maradona", "messi_or_maradona", "messi_maradona"],
    pages: ["rsvp"],
  },
  mount(ctx) {
    const form =
      ctx.formElement ??
      (document.getElementById("rsvp-form") as HTMLFormElement | null);
    if (!form) return;

    // Remove any previously injected instance to avoid duplicates
    const existing = document.getElementById("messi-maradona-field");
    if (existing) {
      existing.remove();
    }

    const fieldset = document.createElement("fieldset");
    fieldset.className = "form-group messi-maradona-group";
    fieldset.id = "messi-maradona-field";

    const legend = document.createElement("legend");
    legend.textContent =
      ctx.locale === "es" ? "¿Messi o Maradona?" : "Messi or Maradona?";

    const optionsGroup = document.createElement("div");
    optionsGroup.className = "guest-options-group";

    for (const choice of ["Messi", "Maradona"] as const) {
      const label = document.createElement("label");
      label.className = "radio-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "messi_o_maradona";
      radio.value = choice;

      const text = document.createElement("span");
      text.textContent = choice;

      label.appendChild(radio);
      label.appendChild(text);
      optionsGroup.appendChild(label);
    }

    fieldset.appendChild(legend);
    fieldset.appendChild(optionsGroup);

    // Insert before submit-error or before the button row
    const submitError = form.querySelector("#submit-error");
    if (submitError) {
      submitError.insertAdjacentElement("beforebegin", fieldset);
    } else {
      const submitBtn = document.getElementById("btn-submit-rsvp");
      if (submitBtn?.parentElement) {
        submitBtn.parentElement.insertAdjacentElement("beforebegin", fieldset);
      } else {
        form.appendChild(fieldset);
      }
    }

    return () => {
      fieldset.remove();
    };
  },
};
