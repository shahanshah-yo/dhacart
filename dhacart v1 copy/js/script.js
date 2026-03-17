(function() {
  const searchIcon = document.getElementById('searchIcon');
  const searchOverlay = document.getElementById('searchOverlay');
  const closeSearch = document.getElementById('closeSearch');

  if (searchIcon && searchOverlay) {
    searchIcon.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      searchOverlay.querySelector('input').focus();
    });

    closeSearch.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        searchOverlay.classList.remove('active');
      }
    });
  }
})();
