// js/main.js
window.appState = {
    designMode: false,
    currentRoom: 'modern',
    selectedEntity: null
};

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const roomBtns = document.querySelectorAll('.room-btn');
    const designModeBtn = document.getElementById('toggle-design-mode');
    const editPanel = document.getElementById('edit-panel');
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const resetLayoutBtn = document.getElementById('reset-layout');
    
    const roomContainer = document.getElementById('room-container');
    const floor = document.getElementById('floor');
    const walls = document.getElementById('walls');
    const ambientLight = document.getElementById('ambient-light');

    // Wait for A-Frame components to be ready
    const sceneEl = document.querySelector('a-scene');
    if (sceneEl.hasLoaded) {
        initApp();
    } else {
        sceneEl.addEventListener('loaded', initApp);
    }

    function initApp() {
        renderRoom(window.appState.currentRoom);
    }

    // Event Listeners
    roomBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            roomBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const roomKey = btn.dataset.room;
            window.appState.currentRoom = roomKey;
            
            selectObject(null);
            renderRoom(roomKey);
        });
    });

    designModeBtn.addEventListener('click', () => {
        window.appState.designMode = !window.appState.designMode;
        if(window.appState.designMode) {
            designModeBtn.classList.add('active');
            designModeBtn.textContent = 'Design Mode: ON';
        } else {
            designModeBtn.classList.remove('active');
            designModeBtn.textContent = 'Design Mode: OFF';
            selectObject(null);
        }
    });

    window.addEventListener('object-selected', (e) => {
        selectObject(e.detail.entity);
    });

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', (e) => {
            const color = e.target.dataset.color;
            if(window.appState.selectedEntity) {
                window.appState.selectedEntity.setAttribute('color', color);
                
                // Also visually update material right away for immediate feedback
                // if it's currently glowing
                const mat = window.appState.selectedEntity.getAttribute('material');
                if(mat && mat.emissive && mat.emissive !== '#000000') {
                    // Update the originalEmissive stored in selectable component
                    const selectable = window.appState.selectedEntity.components.selectable;
                    if(selectable) selectable.originalEmissive = color;
                }
                
                saveLayouts();
            }
        });
    });

    resetLayoutBtn.addEventListener('click', () => {
        localStorage.removeItem('vr_interior_layouts');
        renderRoom(window.appState.currentRoom);
    });

    window.addEventListener('layout-changed', () => {
        saveLayouts();
    });

    // Helper Functions
    function renderRoom(roomKey) {
        // Clear current elements properly in A-Frame
        while (roomContainer.firstChild) {
            roomContainer.removeChild(roomContainer.firstChild);
        }
        
        const config = window.RoomsConfig[roomKey];
        if(!config) return;

        // Apply environment settings
        floor.setAttribute('color', config.floor.color);
        walls.setAttribute('color', config.walls.color);
        ambientLight.setAttribute('light', `type: ambient; color: ${config.ambientLight.color}; intensity: ${config.ambientLight.intensity}`);

        const savedLayouts = JSON.parse(localStorage.getItem('vr_interior_layouts') || '{}');
        const roomSavedData = savedLayouts[roomKey] || {};

        // Generate items
        config.items.forEach(itemData => {
            const el = document.createElement(`a-${itemData.type}`);
            el.setAttribute('id', itemData.id);
            el.setAttribute('class', 'clickable furniture');
            
            // Set basic primitive params
            if(itemData.scale) el.setAttribute('scale', itemData.scale);
            if(itemData.rotation) el.setAttribute('rotation', itemData.rotation);
            el.dataset.name = itemData.name;
            
            const savedItem = roomSavedData[itemData.id];
            el.setAttribute('position', savedItem && savedItem.pos ? savedItem.pos : itemData.pos);
            el.setAttribute('color', savedItem && savedItem.color ? savedItem.color : itemData.color);
            
            // Interaction components
            el.setAttribute('selectable', '');
            el.setAttribute('draggable', '');
            el.setAttribute('shadow', 'cast: true; receive: true');
            
            roomContainer.appendChild(el);
        });
    }

    function selectObject(entity) {
        window.appState.selectedEntity = entity;
        if (entity) {
            editPanel.classList.remove('hidden');
            const name = entity.dataset.name || entity.id;
            document.getElementById('selected-object-name').textContent = `Editing: ${name}`;
        } else {
            editPanel.classList.add('hidden');
        }
    }

    function saveLayouts() {
        const savedLayouts = JSON.parse(localStorage.getItem('vr_interior_layouts') || '{}');
        const roomKey = window.appState.currentRoom;
        
        savedLayouts[roomKey] = {};
        const items = roomContainer.querySelectorAll('.furniture');
        
        items.forEach(item => {
            const pos = item.getAttribute('position');
            // Format to 3 decimals to avoid super long strings
            const x = pos.x.toFixed(3);
            const y = pos.y.toFixed(3);
            const z = pos.z.toFixed(3);
            const posStr = `${x} ${y} ${z}`;
            
            const color = item.getAttribute('color');
            
            savedLayouts[roomKey][item.id] = { pos: posStr, color: color };
        });
        
        localStorage.setItem('vr_interior_layouts', JSON.stringify(savedLayouts));
    }
});
