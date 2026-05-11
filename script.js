const form = document.querySelector("#lead-form");
const note = document.querySelector("#form-note");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name")?.toString().trim() || "there";
  note.textContent = `Thank you, ${name}. Your details are ready to be sent when the form is connected.`;
  form.reset();
});
