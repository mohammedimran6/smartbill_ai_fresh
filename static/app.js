async function loadDashboard() {
    try {
        const response = await fetch("/api/dashboard");
        const data = await response.json();

        document.getElementById("total").textContent = data.total_meters;
        document.getElementById("high").textContent = data.high_risk;
        document.getElementById("medium").textContent = data.medium_risk;
        document.getElementById("low").textContent = data.low_risk;

        loadCases();
    } catch (error) {
        console.error("Dashboard error:", error);
        document.getElementById("case-list").textContent =
            "Unable to connect to backend.";
    }
}

async function loadCases() {
    try {
        const response = await fetch("/api/cases");
        const cases = await response.json();

        const container = document.getElementById("case-list");
        container.innerHTML = "";

        cases.forEach(item => {
            const card = document.createElement("div");
            card.style.cssText =
                "padding:15px;border-bottom:1px solid #eee;";

            const heading = document.createElement("h3");
            heading.textContent =
                item.meter_id + " — " + item.customer;

            const details = document.createElement("p");
            details.textContent =
                "Area: " + item.area +
                " | Usage: " + item.usage +
                " | Risk: " + item.risk + "/100";

            const status = document.createElement("p");
            status.textContent =
                "Status: " + item.status +
                " | " + item.reason;

            card.append(heading, details, status);
            container.appendChild(card);
        });
    } catch (error) {
        document.getElementById("case-list").textContent =
            "Unable to load meter cases.";
    }
}

loadDashboard();
