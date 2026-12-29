function updateCounts() {
    const bins = document.querySelectorAll(".bin-card");
    let full = 0;

    bins.forEach(bin => {
        if (bin.dataset.collected !== "yes" &&
            bin.querySelector(".danger-text")) {
            full++;
        }
    });

    document.getElementById("fullCount").innerText = full;
    document.getElementById("availableCount").innerText = 50 - full;
}

function collectWaste(button) {
    const bin = button.parentElement;

    bin.dataset.collected = "yes";
    bin.querySelector(".status").innerText = "COLLECTED";
    bin.querySelector(".status").className = "status";
    bin.querySelector(".progress .fill").style.width = "0%";
    bin.querySelector("p:nth-of-type(2)").innerText =
        "Fill Level: 0%";

    button.disabled = true;
    button.innerText = "Completed";

    document.getElementById("collectionMessage").innerText =
        "Waste collection completed for " +
        bin.querySelector("h3").innerText;

    updateCounts();
}

function searchBins() {
    const search = document.getElementById("search")
        .value.toLowerCase();

    document.querySelectorAll(".bin-card").forEach(bin => {
        bin.style.display =
            bin.innerText.toLowerCase().includes(search)
            ? "block" : "none";
    });
}

updateCounts();