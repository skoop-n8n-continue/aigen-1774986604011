document.addEventListener('DOMContentLoaded', () => {
    const imageContainer = document.getElementById('app-image');
    const imageUrl = "https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/n8n-continue%2Faigen-1774986604011%2Fassets%2Fhello_world_banner-1774986691039.png";
    const version = "h8x2p4";

    if (imageContainer) {
        const img = document.createElement('img');
        img.src = `${imageUrl}?v=${version}`;
        img.alt = "Hello World Greeting Banner";
        img.onload = () => {
            imageContainer.appendChild(img);
        };
        img.onerror = () => {
            imageContainer.innerHTML = '<p style="color: red;">Failed to load image.</p>';
        };
    }
});
