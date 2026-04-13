// ==UserScript==
// @name         Universal Cell Tracker
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Tracks cells across .io games with real-time detection and visual markers.
// @author       DragoMvevi
// @match        *://*.agar.io/*
// @match        *://*.gota.io/*
// @match        *://*.cell.io/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    let cells = [];
    let sensitivity = 25;  // Adjust sensitivity (1-100)
    let hotkeyMap = {
        toggleTracking: 'T',  // Toggle tracking on/off
        increaseSensitivity: '+', // Increase sensitivity
        decreaseSensitivity: '-'  // Decrease sensitivity
    };

    // Function to detect cells
    function detectCells() {
        const canvas = document.querySelector('canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Detect cells using some basic pixel analysis
        for (let i = 0; i < data.length; i += 4) {
            const alpha = data[i + 3];
            if (alpha > 0) {
                // Process detected cell (this could be further refined)
                cells.push({ x: (i / 4) % canvas.width, y: Math.floor((i / 4) / canvas.width) });
            }
        }
        requestAnimationFrame(detectCells);
    }

    // Function to toggle tracking
    function toggleTracking() {
        if (cells.length > 0) {
            cells.length = 0;
        } else {
            detectCells();
        }
    }

    // Keyboard controls
    document.addEventListener('keydown', function(e) {
        if (e.key === hotkeyMap.toggleTracking) toggleTracking();
        if (e.key === hotkeyMap.increaseSensitivity) sensitivity = Math.min(sensitivity + 5, 100);
        if (e.key === hotkeyMap.decreaseSensitivity) sensitivity = Math.max(sensitivity - 5, 1);
    });

    // Initial call to setup
    toggleTracking();
})();
