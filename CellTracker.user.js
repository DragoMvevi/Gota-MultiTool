// Complete Universal Cell Tracker Script

// Control Panel
class ControlPanel {
    constructor() {
        this.hotkeys = {};
    }

    registerHotkey(key, action) {
        this.hotkeys[key] = action;
    }

    activateHotkey(key) {
        if (this.hotkeys[key]) {
            this.hotkeys[key]();
        }
    }
}

const controlPanel = new ControlPanel();

// Flood Fill Algorithm
function floodFill(x, y, newColor) {
    const targetColor = getColorAt(x, y);
    if (targetColor === newColor) return;

    const queue = [[x, y]];
    while (queue.length > 0) {
        const [cx, cy] = queue.pop();
        if (getColorAt(cx, cy) === targetColor) {
            setColorAt(cx, cy, newColor);
            queue.push([cx + 1, cy]);
            queue.push([cx - 1, cy]);
            queue.push([cx, cy + 1]);
            queue.push([cx, cy - 1]);
        }
    }
}

// Shift Detection
let lastPosition = null;
function detectShift(newPosition) {
    if (lastPosition && !positionsEqual(lastPosition, newPosition)) {
        console.log('Shift detected!');
    }
    lastPosition = newPosition;
}

function positionsEqual(pos1, pos2) {
    return pos1.x === pos2.x && pos1.y === pos2.y;
}

// Visual Markers
function createMarker(x, y, label) {
    const marker = document.createElement('div');
    marker.style.position = 'absolute';
    marker.style.left = x + 'px';
    marker.style.top = y + 'px';
    marker.innerText = label;
    document.body.appendChild(marker);
}

// Full Hotkey Support
controlPanel.registerHotkey('H', () => alert('Hotkey H activated!'));
controlPanel.registerHotkey('F', () => floodFill(50, 50, '#FF0000'));

// Example Usage
createMarker(100, 100, 'Example Marker');
detectShift({x: 100, y: 100});
