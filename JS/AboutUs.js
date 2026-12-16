// Simple animation for stats counter
document.addEventListener('DOMContentLoaded', function() {
    const statElements = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats-section');
            
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
            
    // Check if stats section is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
            
let animated = false;
            
window.addEventListener('scroll', function() {
    if (isInViewport(statsSection) && !animated) {
        animateValue(statElements[0], 0, 200, 2000);
        animateValue(statElements[1], 0, 50, 2000);
        animateValue(statElements[2], 0, 12, 2000);
        animateValue(statElements[3], 0, 98, 2000);
        animated = true;
    }
});
            
// Trigger on load if already in viewport
if (isInViewport(statsSection)) {
    animateValue(statElements[0], 0, 200, 2000);
    animateValue(statElements[1], 0, 50, 2000);
    animateValue(statElements[2], 0, 12, 2000);
    animateValue(statElements[3], 0, 98, 2000);
    animated = true;
}
});