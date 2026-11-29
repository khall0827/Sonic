const form = document.querySelector(".contact-form");

if (form) {
    const fields = form.querySelectorAll("input, textarea");
    const status = form.querySelector(".form-status");

    fields.forEach((field) => {
        const error = document.getElementById(`${field.id}-error`);

        field.addEventListener("input", () => {
            if (field.value.trim() === "") {
                field.setAttribute("aria-invalid", "true");
                error.textContent = "This field is required.";
            } else if (field.validity.valid) {
                field.setAttribute("aria-invalid", "false");
                error.textContent = "";
            } else {
                field.setAttribute("aria-invalid", "true");
                error.textContent = field.type === "email"
                    ? "Enter a valid email address."
                    : "This field is required.";
            }
            status.textContent = "";
        });
    });

    form.addEventListener("submit", (event) => {
        let firstInvalidField = null;

        fields.forEach((field) => {
            const error = document.getElementById(`${field.id}-error`);
            const isEmpty = field.value.trim() === "";
            const isInvalid = isEmpty || !field.validity.valid;

            field.setAttribute("aria-invalid", String(isInvalid));
            error.textContent = isEmpty
                ? "This field is required."
                : field.type === "email" && !field.validity.valid
                    ? "Enter a valid email address."
                    : "";

            if (isInvalid && !firstInvalidField) {
                firstInvalidField = field;
            }
        });

        if (firstInvalidField) {
            event.preventDefault();
            status.textContent = "Please correct the highlighted fields.";
            firstInvalidField.focus();
        } else {
            status.textContent = "Opening your email app to send the message.";
        }
    });
}
