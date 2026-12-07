function setupFeatureCarousel() {
    const carousel = document.querySelector(".home-features");
    const track = carousel.querySelector(".home-feature-track");
    const cards = [...track.querySelectorAll(".home-feature")];
    const controls = carousel.querySelector(".home-feature-controls");
    const dots = carousel.querySelector(".home-feature-dots");
    const previousButton = controls.querySelector('[data-feature-direction="-1"]');
    const nextButton = controls.querySelector('[data-feature-direction="1"]');
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const positionButtons = cards.map((card, index) => {
        const button = document.createElement("button");
        button.className = "home-feature-dot";
        button.type = "button";
        button.setAttribute("aria-label", `Show ${card.querySelector("h3").textContent}`);
        button.setAttribute("aria-controls", track.id);
        button.addEventListener("click", () => goToPosition(index));
        return button;
    });

    function cardSpacing() {
        return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    }

    function lastPosition() {
        const visibleCards = Number(getComputedStyle(track).getPropertyValue("--feature-columns"));
        return Math.max(0, cards.length - visibleCards);
    }

    function currentPosition() {
        return Math.min(lastPosition(), Math.round(track.scrollLeft / cardSpacing()));
    }

    function goToPosition(position) {
        const target = Math.max(0, Math.min(lastPosition(), position));
        track.scrollTo({
            left: target * cardSpacing(),
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    }

    function updateControls() {
        const current = currentPosition();
        const last = lastPosition();

        controls.hidden = last === 0;
        track.tabIndex = last === 0 ? -1 : 0;
        previousButton.setAttribute("aria-disabled", String(current === 0));
        nextButton.setAttribute("aria-disabled", String(current === last));
        positionButtons.forEach((button, position) => {
            button.hidden = position > last;
            if (position === current) {
                button.setAttribute("aria-current", "true");
            } else {
                button.removeAttribute("aria-current");
            }
        });
    }

    dots.append(...positionButtons);
    carousel.classList.add("is-enhanced");
    previousButton.addEventListener("click", () => goToPosition(currentPosition() - 1));
    nextButton.addEventListener("click", () => goToPosition(currentPosition() + 1));
    track.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();
}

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

setupFeatureCarousel();
setupProjectStarter();
