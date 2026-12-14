
const settingsButton = document.getElementById("settingsButton");
const settingsPanel = document.getElementById("settingsPanel");
const closeSettings = document.getElementById("closeSettings");

// Open and close settings
settingsButton.addEventListener("click", function() {

    settingsPanel.hidden = !settingsPanel.hidden;

    settingsButton.setAttribute(
        "aria-expanded",
        !settingsPanel.hidden
    );

});

// Close settings with the X button
closeSettings.addEventListener("click", function() {

    settingsPanel.hidden = true;

    settingsButton.setAttribute("aria-expanded", "false");

});
