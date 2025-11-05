document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('.image-grid img');
  const lightbox = document.createElement('div');
  lightbox.classList.add('lightbox');
  document.body.appendChild(lightbox);

  const lightboxImage = document.createElement('img');
  lightbox.appendChild(lightboxImage);

  images.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImage.src = img.src;
      lightbox.classList.add('active');
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });
});
