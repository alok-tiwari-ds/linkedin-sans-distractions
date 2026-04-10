// The list of potential containers LinkedIn uses for the feed
const feedSelectors = [
    'main.scaffold-layout__main', 
    '[role="main"]',               
    '.scaffold-finite-scroll',    
    '.share-box-feed-entry__wrapper'
];

function hideFeed() {
    const currentPath = window.location.pathname;

    // Only hide things on the home feed
    if (currentPath !== '/' && currentPath !== '/feed/') {
        return; 
    }

    feedSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            // Nuke the feed using important CSS
            el.style.setProperty('display', 'none', 'important');
        });
    });
}

// Safely initialize the script
function initFocusMode() {
    // Safety check: If the body isn't there yet, wait 100ms and try again
    if (!document.body) {
        setTimeout(initFocusMode, 100);
        return;
    }

    // 1. Hide anything currently on the page
    hideFeed();

    // 2. Set up the observer for when LinkedIn dynamically loads new content
    const observer = new MutationObserver(() => {
        hideFeed();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Start the sequence
initFocusMode();
