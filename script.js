document.addEventListener("DOMContentLoaded", function () {

    const players = document.querySelectorAll(".player-card");

    players.forEach(function (player) {

        const scorecard = player.querySelector(".score-card");
        if (!scorecard) return;

        const playerName = player.querySelector("summary").textContent.trim();
        const teamName = player.closest(".team-card")
            ?.querySelector("h3")?.textContent.trim() || "KPL";

        const storageKey = "KPL_" + teamName + "_" + playerName;

        const fields = [
            "Matches",
            "Runs",
            "Sixes",
            "Fours",
            "Wickets",
            "Balls Faced"
        ];

        function loadScore(data) {
            fields.forEach(function (field) {
                const paragraph = [...scorecard.querySelectorAll("p")]
                    .find(p => p.textContent.startsWith(field + ":"));

                if (paragraph && data[field] !== undefined) {
                    paragraph.textContent = field + ": " + data[field];
                }
            });
        }

        // Load saved score
        const savedScore = localStorage.getItem(storageKey);

        if (savedScore) {
            loadScore(JSON.parse(savedScore));
        }

        // Create edit button
        const button = document.createElement("button");
        button.textContent = "EDIT SCORE";

        button.addEventListener("click", function () {

            const data = {};

            fields.forEach(function (field) {

                const paragraph = [...scorecard.querySelectorAll("p")]
                    .find(p => p.textContent.startsWith(field + ":"));

                if (!paragraph) return;

                const oldValue = paragraph.textContent
                    .split(":")[1].trim();

                const newValue = prompt("Enter " + field, oldValue);

                data[field] = newValue === null
                    ? oldValue
                    : newValue.trim() || oldValue;
            });

            loadScore(data);

            // Save scores in browser
            localStorage.setItem(storageKey, JSON.stringify(data));

            alert("Player score saved successfully!");
        });

        scorecard.appendChild(button);

    });

});