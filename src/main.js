import './style.css';

import { initializeApp } from './app/initialize.js';

initializeApp().catch((error) => {
    console.error('CB Pricing Visualization error:', error);

    const coordinateDisplay = document.querySelector('#coordinates');

    if (coordinateDisplay) {
        coordinateDisplay.textContent = `Error: ${error.message}`;
    }
});
