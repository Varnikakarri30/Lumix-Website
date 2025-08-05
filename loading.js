// Loading Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('loading-video');
    const progressBar = document.getElementById('progress-bar');
    const loadingContainer = document.querySelector('.loading-container');
    
    let progress = 0;
    const totalDuration = 6000; // 6 seconds total
    const progressInterval = 50; // Update progress every 50ms
    
    // Start progress animation
    const progressTimer = setInterval(() => {
        progress += (progressInterval / totalDuration) * 100;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressTimer);
        }
        
        progressBar.style.width = progress + '%';
    }, progressInterval);
    
    // Handle video events
    video.addEventListener('loadedmetadata', function() {
        console.log('Video loaded, duration:', video.duration);
    });
    
    video.addEventListener('canplay', function() {
        console.log('Video can start playing');
    });
    
    video.addEventListener('ended', function() {
        console.log('Video ended');
        transitionToMainPage();
    });
    
    // Fallback: if video doesn't end properly, transition after 6 seconds
    setTimeout(() => {
        if (progress < 100) {
            progress = 100;
            progressBar.style.width = '100%';
            transitionToMainPage();
        }
    }, totalDuration);
    
    // Function to transition to main page
    function transitionToMainPage() {
        // Add fade out animation
        loadingContainer.classList.add('fade-out');
        
        // Wait for fade out animation to complete, then redirect
        setTimeout(() => {
            window.location.href = 'lumix-landing 2/index.html';
        }, 1000);
    }
    
    // Handle video errors
    video.addEventListener('error', function(e) {
        console.error('Video error:', e);
        // If video fails to load, still show loading animation and transition
        setTimeout(() => {
            transitionToMainPage();
        }, totalDuration);
    });
    
    // Handle user interaction (optional - skip loading)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' || e.key === ' ') {
            e.preventDefault();
            transitionToMainPage();
        }
    });
    
    // Handle click to skip (optional)
    document.addEventListener('click', function(e) {
        // Only allow skipping after 2 seconds to prevent accidental skips
        if (Date.now() - startTime > 2000) {
            transitionToMainPage();
        }
    });
    
    const startTime = Date.now();
    
    // Add some interactive elements
    const lumixTitle = document.querySelector('.lumix-title');
    if (lumixTitle) {
        lumixTitle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        lumixTitle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
}); 