function setupProjectStarter() {
    const starter = document.querySelector(".home-brief");
    const progress = starter.querySelector(".home-brief-progress");
    const progressBar = progress.querySelector("progress");
    const progressText = progress.querySelector("span");
    const firstStep = starter.querySelector(".home-brief-first");
    const secondStep = starter.querySelector(".home-brief-next");
    const secondHeading = secondStep.querySelector("h3");
    const serviceInput = secondStep.elements.namedItem("service");
    let selectedLink = null;

    function showStep(step) {
        const needsWebsiteType = step === 2;
        firstStep.hidden = needsWebsiteType;
        secondStep.hidden = !needsWebsiteType;
        progressBar.value = step;
        progressText.textContent = `Step ${step} of 2`;
    }

    firstStep.querySelectorAll("[data-project-service]").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
                return;
            }

            event.preventDefault();
            selectedLink = link;
            serviceInput.value = link.dataset.projectService;
            showStep(2);
            secondHeading.focus();
        });
    });

    secondStep.querySelector("[data-brief-back]").addEventListener("click", () => {
        showStep(1);
        selectedLink.focus();
    });

    progress.hidden = false;
}

setupProjectStarter();
