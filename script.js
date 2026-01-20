let images = document.querySelectorAll('.gallery img');
let currentIndex = 0;

/* Open Lightbox */
images.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentIndex = index;
        document.getElementById('lightbox').style.display = 'flex';
        document.getElementById('lightbox-img').src = img.src;
    });
});

/* Close Lightbox */
function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

/* Next / Previous */
function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    document.getElementById('lightbox-img').src = images[currentIndex].src;
}

/* Filter Images */
function filterImages(category) {
    images.forEach(img => {
        if (category === 'all' || img.dataset.category === category) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
