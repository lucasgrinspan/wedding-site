import type { EasterEggModule } from "../types";

const HONORIFIC_RE =
  /^(mr|mrs|ms|miss|mx|dr|prof|sr|sra|srta|don|doña|dona)\.?$/i;

function getDisplayFirstName(fullName: string): string {
  const tokens = fullName.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return "";
  if (tokens.length >= 2 && HONORIFIC_RE.test(tokens[0])) {
    return `${tokens[0]} ${tokens[1]}`;
  }
  return tokens[0];
}

/**
 * Easter Egg: "Song Request Veto"
 * Adds a playful help-text hint underneath the dietary / song requests field
 * letting the party know that only the first party member is allowed to submit
 * song requests.
 */
export const songRequestVetoEffect: EasterEggModule = {
  id: "song_request_veto",
  description:
    "Adds a hint under the song requests field restricting music suggestions to the first party member.",
  trigger: {
    effectIds: ["song_request_veto", "music_veto", "dj_veto"],
    pages: ["rsvp"],
  },
  mount(ctx) {
    const form =
      ctx.formElement ??
      (document.getElementById("rsvp-form") as HTMLFormElement | null);
    const dietaryInput = form?.querySelector(
      "textarea#dietary"
    ) as HTMLTextAreaElement | null;
    if (!form || !dietaryInput) return;

    const existing = document.getElementById("song-request-veto-hint");
    if (existing) {
      existing.remove();
    }

    const allowed = ctx.party[0] ? getDisplayFirstName(ctx.party[0]) : "";
    if (!allowed) return;

    const allowedUpper = allowed.toUpperCase();
    const hintText =
      ctx.locale === "es"
        ? `Temas musicales: SOLO ${allowedUpper}`
        : `Song requests: ${allowedUpper} ONLY`;

    const hint = document.createElement("small");
    hint.id = "song-request-veto-hint";
    hint.className = "form-help-text";
    hint.textContent = hintText;

    const prevDescribedBy = dietaryInput.getAttribute("aria-describedby");
    dietaryInput.setAttribute(
      "aria-describedby",
      prevDescribedBy ? `${prevDescribedBy} ${hint.id}` : hint.id
    );

    dietaryInput.insertAdjacentElement("afterend", hint);

    return () => {
      hint.remove();
      if (prevDescribedBy === null) {
        dietaryInput.removeAttribute("aria-describedby");
      } else {
        dietaryInput.setAttribute("aria-describedby", prevDescribedBy);
      }
    };
  },
};
