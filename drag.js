(() => {

    window.dragging = false;
    window.mouseX = 0;
    window.mouseY = 0;
    window.offsetX = 0;
    window.offsetY = 0;

    function wait() {
        if (!window.robot || !window.updateSpeechPosition) {
            setTimeout(wait, 50);
            return;
        }
        init();
    }

    function init() {

        window.robot.addEventListener("mousedown", (e) => {
            window.dragging = true;

            const rect = window.robot.getBoundingClientRect();

            window.offsetX = e.clientX - rect.left;
            window.offsetY = e.clientY - rect.top;
        });

        document.addEventListener("mouseup", () => {
            window.dragging = false;
        });

        document.addEventListener("mousemove", (e) => {
            window.mouseX = e.clientX;
            window.mouseY = e.clientY;
        });

        function loop() {

            if (window.dragging) {

                const x = window.mouseX - window.offsetX;
                const y = window.mouseY - window.offsetY;

                window.robot.style.left = x + "px";
                window.robot.style.top = y + "px";

                if (window.updateSpeechPosition) {
                    window.updateSpeechPosition();
                }
            }

            requestAnimationFrame(loop);
        }

        loop();
    }

    wait();

})();