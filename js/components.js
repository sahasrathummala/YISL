// js/components.js

AFRAME.registerComponent('gltf-material-modifier', {
    schema: {
        color: {type: 'color', default: '#ffffff'}
    },
    update: function () {
        const mesh = this.el.getObject3D('mesh');
        const color = this.data.color;
        if (mesh) {
            mesh.traverse(function (node) {
                if (node.isMesh && node.material) {
                    node.material.color.set(color);
                }
            });
        } else {
            this.el.addEventListener('model-loaded', () => {
                this.update();
            });
        }
    }
});

// Component for highlighting objects when mouse/raycaster is over them in design mode
AFRAME.registerComponent('selectable', {
    schema: {
        color: {type: 'color', default: '#ffaa00'}
    },
    init: function () {
        this.originalEmissive = null;
        this.el.classList.add('clickable');

        this.el.addEventListener('mouseenter', () => {
             if (window.appState && window.appState.designMode) {
                 const material = this.el.getAttribute('material');
                 if (material) {
                     this.originalEmissive = material.emissive || '#000000';
                     this.el.setAttribute('material', 'emissive', this.data.color);
                 }
             }
        });

        this.el.addEventListener('mouseleave', () => {
             if (window.appState && window.appState.designMode && this.originalEmissive !== null) {
                 this.el.setAttribute('material', 'emissive', this.originalEmissive);
                 this.originalEmissive = null;
             }
        });

        this.el.addEventListener('mousedown', () => {
             if (window.appState && window.appState.designMode) {
                 window.dispatchEvent(new CustomEvent('object-selected', { detail: { entity: this.el } }));
             }
        });
    }
});

// Dragging system on the XZ plane for design mode
AFRAME.registerComponent('draggable', {
    init: function () {
        this.isDragging = false;
        
        this.onDragStart = this.onDragStart.bind(this);
        this.onDragEnd = this.onDragEnd.bind(this);
        
        this.el.addEventListener('mousedown', this.onDragStart);
        this.el.addEventListener('mouseup', this.onDragEnd);
        this.el.sceneEl.addEventListener('mouseup', this.onDragEnd); 
    },
    
    onDragStart: function (evt) {
        if (!window.appState || !window.appState.designMode) return;
        this.isDragging = true;
        this.raycaster = null;
        
        // Pause camera rotation while dragging so the view is stable
        const rig = document.querySelector('#camera');
        if(rig && rig.components['look-controls']) {
            rig.components['look-controls'].pause();
        }
        
        if (evt.detail.cursorEl) {
             const raycaster = evt.detail.cursorEl.components.raycaster;
             if (raycaster) {
                 this.raycaster = raycaster;
             }
        }
    },
    
    onDragEnd: function () {
        if(this.isDragging) {
           this.isDragging = false;
           
           const rig = document.querySelector('#camera');
           if(rig && rig.components['look-controls']) {
               rig.components['look-controls'].play();
           }
           
           window.dispatchEvent(new Event('layout-changed'));
        }
    },
    
    tick: function () {
        if (this.isDragging && this.raycaster) {
            const intersections = this.raycaster.intersections;
            let floorIntersection = null;
            
            for(let i = 0; i < intersections.length; i++) {
                if(intersections[i].object.el.classList.contains('floor')) {
                    floorIntersection = intersections[i];
                    break;
                }
            }
            
            if (floorIntersection) {
                const p = floorIntersection.point;
                // Snap to 0.5m grid
                const snap = 0.5;
                const newX = Math.round(p.x / snap) * snap;
                const newZ = Math.round(p.z / snap) * snap;
                
                const pos = this.el.getAttribute('position');
                this.el.setAttribute('position', {x: newX, y: pos.y, z: newZ});
            }
        }
    }
});
