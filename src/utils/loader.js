// Show the overlay
export function showLoadingOverlay() {
    document.getElementById('loadingOverlay').style.display = 'flex';
    document.getElementById('loadingOverlay').style.opacity = '1';
}

// Hide the overlay with a fade-out
export function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 300); // Matches the CSS transition duration
}
