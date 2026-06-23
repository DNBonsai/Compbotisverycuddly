(() => {

    function warnUser(message) {
        console.log("⚠️ Robot Warning:", message);
    }

    function executeAction(action) {

        if (action.type === "closeTab") {

            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                const tabId = tabs[0]?.id;

                if (tabId) {
                    chrome.tabs.remove(tabId);
                }
            });

        }

    }

    window.robotActions = {
        warnUser,
        executeAction
    };

    
})();