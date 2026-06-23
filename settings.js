(() => {

    console.log("SETTINGS JS LOADED ✔");

    window.__robot = window.__robot || {};

    window.__robot.settings = {
        thoughtsEnabled: true,
        strictMode: false,
        maxThoughts: 3,
        thoughtLifetime: 120000
    };

    console.log("robot settings ready:", window.__robot.settings);

})();