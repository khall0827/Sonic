const interactiveDemo = document.querySelector("#interactive-demo");

if (interactiveDemo) {
    const tipButton = interactiveDemo.querySelector("#tip-button");
    const projectTip = interactiveDemo.querySelector("#project-tip");
    const previewColor = interactiveDemo.querySelector("#preview-color");
    const colorPreview = interactiveDemo.querySelector("#color-preview");
    const ideaForm = interactiveDemo.querySelector("#idea-form");
    const ideaInput = interactiveDemo.querySelector("#idea-input");
    const ideaList = interactiveDemo.querySelector("#idea-list");
    const ideaStatus = interactiveDemo.querySelector("#idea-status");
    const tips = [
        "Break a large project into smaller, testable tasks.",
        "Use semantic HTML to make pages easier to navigate.",
        "Test your page with both a keyboard and a mouse."
    ];
    let currentTip = 0;

    tipButton.addEventListener("click", () => {
        projectTip.textContent = tips[currentTip];
        currentTip = (currentTip + 1) % tips.length;
    });

    previewColor.addEventListener("input", () => {
        colorPreview.style.backgroundColor = previewColor.value;
    });

    ideaForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const ideaText = ideaInput.value.trim();

        if (!ideaText) {
            ideaStatus.textContent = "Enter an idea before adding it.";
            ideaInput.focus();
            return;
        }

        const listItem = document.createElement("li");
        const ideaLabel = document.createElement("span");
        const removeButton = document.createElement("button");

        ideaLabel.textContent = ideaText;
        removeButton.className = "idea-remove";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", `Remove idea: ${ideaText}`);
        removeButton.addEventListener("click", () => {
            listItem.remove();
            ideaStatus.textContent = `Removed idea: ${ideaText}`;
        });

        listItem.appendChild(ideaLabel);
        listItem.appendChild(removeButton);
        ideaList.appendChild(listItem);
        ideaInput.value = "";
        ideaStatus.textContent = `Added idea: ${ideaText}`;
        ideaInput.focus();
    });
}
