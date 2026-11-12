ssLAUNCHER = (function(){

    function openHuntMenu() {
        if (!isLauncher()) {
            alert("Download Hunter Reborn Launcher in order to play the game");
            return;
        }
        window.location.hash="#hunt";
    }

    function isLauncher() {
        return false;
    }

    document.getElementById("btn-hunt").addEventListener("click", openHuntMenu);
    document.getElementById("btn-start-game").addEventListener("click", function() {
        if (!isLauncher)
            return;

        console.log("Hmmm, this should not of been called. Clearly, this wasn't done through the launcher. Start the game from the launcher, don't do it from the web browser. It won't work");
    });

    return {
        openHuntMenu,
        isLauncher
    };

})();