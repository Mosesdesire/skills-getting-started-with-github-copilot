document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("report-form");
  const contactFields = document.getElementById("contact-fields");
  const email = document.getElementById("email");
  const contactRequired = document.querySelector(".contact-required");
  const details = document.getElementById("details");
  const charCount = document.getElementById("char-count");
  const confirmation = document.getElementById("confirmation");
  const editButton = document.getElementById("edit-report");

  function updateIdentityFields() {
    const wantsFollowUp = document.querySelector('input[name="identity"]:checked')?.value === "contact";
    contactFields.classList.toggle("hidden", !wantsFollowUp);
    contactRequired.classList.toggle("hidden", !wantsFollowUp);
    email.required = wantsFollowUp;
  }

  document.querySelectorAll('input[name="identity"]').forEach((input) => {
    input.addEventListener("change", updateIdentityFields);
  });

  details.addEventListener("input", () => {
    charCount.textContent = `${details.value.length} / 5000`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    // This interface is intentionally a non-persistent prototype. Do not send complaint
    // details to analytics, local storage, or a backend until a secure service is configured.
    form.classList.add("hidden");
    confirmation.classList.remove("hidden");
    confirmation.focus();
    confirmation.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  editButton.addEventListener("click", () => {
    confirmation.classList.add("hidden");
    form.classList.remove("hidden");
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
