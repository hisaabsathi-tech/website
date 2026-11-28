const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgakbyob";

// All site forms submit here. `type` and `_subject` tell the submissions apart.
export const submitForm = (
  data: { type: string; _subject: string } & Record<string, string>,
): Promise<Response> =>
  fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
