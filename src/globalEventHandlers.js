export default function setupGlobalEventHandlers(store) {
    window.addEventListener('keydown', (event) => {
      if (event.key === 'PageUp') {
        store.dispatch('nextStep');
      }
    });
  
    window.addEventListener('keydown', (event) => {
      if (event.key === 'PageDown') {
      store.dispatch('previousStep');
      }
    });

    window.addEventListener('click', (event) => {
      const screenWidth = window.innerWidth;
      const clickX = event.clientX; 
      const threshold = screenWidth / 2;
    
      if (clickX <= threshold) {
        store.dispatch('previousStep');
      } else {
        store.dispatch('nextStep');
      }
    });

    window.addEventListener('touchend', (event) => {
      const screenWidth = window.innerWidth;
      const touchEndX = event.changedTouches[0].clientX; 

      const threshold = screenWidth / 2;

      if (touchEndX <= threshold) {
          store.dispatch('previousStep');
      } else {
          store.dispatch('nextStep');
      }
  });
  }