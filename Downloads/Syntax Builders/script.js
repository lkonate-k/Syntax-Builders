document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('.clickable-image');

  images.forEach(img => {
    const link = img.closest('a');
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        let overlay = document.getElementById('image-overlay');
        if (!overlay) {
          overlay = document.createElement('div');
          overlay.id = 'image-overlay';
          overlay.style.position = 'fixed';
          overlay.style.top = '0';
          overlay.style.left = '0';
          overlay.style.width = '100vw';
          overlay.style.height = '100vh';
          overlay.style.backgroundColor = 'rgba(0,0,0,0)';
          overlay.style.backdropFilter = 'blur(8px)';
          overlay.style.webkitBackdropFilter = 'blur(8px)';
          overlay.style.display = 'flex';
          overlay.style.justifyContent = 'center';
          overlay.style.alignItems = 'center';
          overlay.style.zIndex = '10000';
          document.body.appendChild(overlay);

          overlay.addEventListener('click', () => {
            overlay.remove();
          });
        }

        overlay.innerHTML = '';

        const bigImg = document.createElement('img');
        bigImg.src = img.src;
        bigImg.alt = img.alt;
        bigImg.style.maxWidth = '85%';
        bigImg.style.maxHeight = '85%';
        bigImg.style.borderRadius = '20px';
        bigImg.style.boxShadow = '0 20px 40px rgba(0,0,0,0.9)';
        bigImg.style.cursor = 'pointer';
        bigImg.style.padding = '10px';
        bigImg.style.boxSizing = 'border-box';
        bigImg.style.objectFit = 'contain';
        bigImg.style.filter = 'drop-shadow(0 0 10px rgba(0,0,0,0.5))';
        overlay.appendChild(bigImg);
      });
    }
  });
});
