LAUNCHER = (function(){
    function openHuntMenu() {
        if (!isLauncher()) {
            alert("Download Hunter Reborn Launcher in order to play the game");
            return;
        }
        HR.navigate("feed");
    }

    function isLauncher() {
        return false;
    }

    document.getElementById("btn-hunt").addEventListener("click", openHuntMenu);
    
    function init(){}

    return {
        openHuntMenu,
        isLauncher,
        init
    };

})();
