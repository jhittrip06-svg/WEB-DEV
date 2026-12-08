const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('site-search');

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const query = searchInput.value.trim();
  if (query) {
    console.log(`Searching for: ${query}`);
  }
});


const clearBtn = document.getElementById('clear-search-btn');

function toggleClearButton() {
  if (searchInput.value.trim().length > 0) {
    clearBtn.classList.add('visible');
  } else {
    clearBtn.classList.remove('visible');
  }
}

searchInput.addEventListener('input', toggleClearButton);

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  toggleClearButton();
  searchInput.focus();
});