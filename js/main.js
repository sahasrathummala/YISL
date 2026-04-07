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
    const sizeSlider = document.getElementById('size-slider');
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
                // Determine if it's a primitive or gltf
                const isGltf = window.appState.selectedEntity.hasAttribute('gltf-model');
                
                if (isGltf) {
                    window.appState.selectedEntity.setAttribute('gltf-material-modifier', `color: ${color}`);
                } else {
                    window.appState.selectedEntity.setAttribute('color', color);
                    const mat = window.appState.selectedEntity.getAttribute('material');
                    if(mat && mat.emissive && mat.emissive !== '#000000') {
                        const selectable = window.appState.selectedEntity.components.selectable;
                        if(selectable) selectable.originalEmissive = color;
                    }
                }
                
                window.appState.selectedEntity.dataset.savedColor = color; // Store manually to read easily
                saveLayouts();
            }
        });
    });

    sizeSlider.addEventListener('input', (e) => {
        if(window.appState.selectedEntity) {
            const val = parseFloat(e.target.value);
            // Objects have a base scale defined in rooms.js, we multiply by this ratio
            const baseScaleX = parseFloat(window.appState.selectedEntity.dataset.baseScaleX || 1);
            const baseScaleY = parseFloat(window.appState.selectedEntity.dataset.baseScaleY || 1);
            const baseScaleZ = parseFloat(window.appState.selectedEntity.dataset.baseScaleZ || 1);
            
            const newScale = `${baseScaleX * val} ${baseScaleY * val} ${baseScaleZ * val}`;
            window.appState.selectedEntity.setAttribute('scale', newScale);
            window.appState.selectedEntity.dataset.scaleMultiplier = val; // Store scalar explicitly
            saveLayouts();
        }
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
            let el;
            if (itemData.gltf) {
                el = document.createElement('a-entity');
                el.setAttribute('gltf-model', itemData.gltf);
                el.setAttribute('gltf-material-modifier', `color: ${itemData.color}`);
            } else {
                el = document.createElement(`a-${itemData.type}`);
                el.setAttribute('color', itemData.color);
            }
            
            el.setAttribute('id', itemData.id);
            el.setAttribute('class', 'clickable furniture');
            
            // Extract and store base scale from config to allow dynamic slider multiplication
            const [bsX, bsY, bsZ] = (itemData.scale || "1 1 1").split(" ");
            el.dataset.baseScaleX = bsX;
            el.dataset.baseScaleY = bsY;
            el.dataset.baseScaleZ = bsZ;
            
            el.dataset.name = itemData.name;
            el.dataset.savedColor = itemData.color; // Initial fallback
            
            const savedItem = roomSavedData[itemData.id];
            el.setAttribute('position', savedItem && savedItem.pos ? savedItem.pos : itemData.pos);
            
            if (savedItem && savedItem.color) {
                el.dataset.savedColor = savedItem.color;
                if (itemData.gltf) el.setAttribute('gltf-material-modifier', `color: ${savedItem.color}`);
                else el.setAttribute('color', savedItem.color);
            }
            
            let applyScaleMult = 1;
            if (savedItem && savedItem.scaleMultiplier) {
               applyScaleMult = parseFloat(savedItem.scaleMultiplier);
            }
            el.dataset.scaleMultiplier = applyScaleMult;
            el.setAttribute('scale', `${bsX * applyScaleMult} ${bsY * applyScaleMult} ${bsZ * applyScaleMult}`);
            
            if(itemData.rotation) el.setAttribute('rotation', itemData.rotation);
            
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
            
            // Sync slider to current item scale multiplier
            if(entity.dataset.scaleMultiplier) {
                sizeSlider.value = entity.dataset.scaleMultiplier;
            } else {
                sizeSlider.value = 1;
            }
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
            const color = item.dataset.savedColor;
            const scaleMult = item.dataset.scaleMultiplier || 1;
            
            savedLayouts[roomKey][item.id] = { pos: posStr, color: color, scaleMultiplier: scaleMult };
        });
        
        localStorage.setItem('vr_interior_layouts', JSON.stringify(savedLayouts));
    }
});
