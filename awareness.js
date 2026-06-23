window.robotContext = {
    title: document.title,
    url: location.href,
    domain: location.hostname
};

console.log("Robot sees:", window.robotContext);