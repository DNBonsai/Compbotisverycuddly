(() => {

    const robotThoughts = [
        "👀", "🤖", "🚀", "✨", "😎", "💡",
        "Need help?", "What's up?", "Beep boop!",
        "Still learning...",
        "Keep going! 💪",
        "Stay curious. 🔍",
        "Small progress is still progress.",
        "You're getting better every day.",
        "Today's bug is tomorrow's feature. 😄"
    ];

    const MAX_THOUGHTS = 1;
    const LIFE_TIME = 3000; // 3 seconds

    const thoughts = [];

    let cooldown = false;

    window.robot.addEventListener("mouseenter", () => {

        if (window.robotSettings?.emojiMode === false) {
        return;
        }

        if (cooldown) return;

        cooldown = true;

        // spawn up to 3 thoughts
        const currentCount = thoughts.length;
        const toCreate =
            Math.max(0, MAX_THOUGHTS - currentCount);

        for (let i = 0; i < toCreate; i++) {
            if (window.robotSettings?.thoughtStyle === "bouncing") {
                createBouncingThought();
            } else {
                createSimpleThought();
            }
        }

        setTimeout(() => {
            cooldown = false;
        }, 2000);

    });

    function createBouncingThought() {

        const bubble = document.createElement("div");
        bubble.className = "robot-thought";

        bubble.textContent =
            robotThoughts[
                Math.floor(Math.random() * robotThoughts.length)
            ];

        document.body.appendChild(bubble);

        const rect = window.robot.getBoundingClientRect();

        let x = rect.left + rect.width / 2;
        let y = rect.top;

        let dx = (Math.random() * 2 + 1) * (Math.random() < 0.5 ? -1 : 1);
        let dy = (Math.random() * 2 + 1) * (Math.random() < 0.5 ? -1 : 1);

        const thought = {
            bubble,
            x,
            y,
            dx,
            dy,
            alive: true
        };


        thoughts.push(thought);

        function animate() {

            if (!thought.alive) return;

            x += dx;
            y += dy;

            // bounce X
            if (x <= 0 || x >= window.innerWidth - 100) {
                dx *= -1;
            }

            // bounce Y
            if (y <= 0 || y >= window.innerHeight - 50) {
                dy *= -1;
            }

            bubble.style.left = x + "px";
            bubble.style.top = y + "px";

            requestAnimationFrame(animate);
        }

        animate();

        // destroy after 3 seconds
        setTimeout(() => {
            
            thought.alive = false;

            bubble.style.opacity = "0";

            setTimeout(() => {
                
                bubble.remove();

                const index = thoughts.indexOf(thought);

                if (index > -1) {
                    thoughts.splice(index, 1);
                }

            }, 500);

        }, LIFE_TIME);
    }

    function createSimpleThought() {

        const bubble =
            document.createElement("div");

        bubble.className = "robot-thought";

        bubble.textContent =
            robotThoughts[
                Math.floor(
                    Math.random() * robotThoughts.length
                )
            ];

        document.body.appendChild(bubble);

        const rect =
            window.robot.getBoundingClientRect();

        let x =
            rect.left + rect.width / 2;

        let y =
            rect.top;

        bubble.style.left = x + "px";
        bubble.style.top = y + "px";

        let opacity = 1;

        const interval = setInterval(() => {

            y -= 1;
            opacity -= 0.01;

            bubble.style.top =
                y + "px";

            bubble.style.opacity =
                opacity;

            if (opacity <= 0) {

                clearInterval(interval);

                bubble.remove();

                // no tracking needed for simple thoughts
                
            }

        }, 16);

    }
})(); 