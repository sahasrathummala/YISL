// js/rooms.js
const RoomsConfig = {
    modern: {
        name: "Living Room (Modern)",
        walls: { color: "#E0E0E0" },
        floor: { color: "#8c7b6d" }, 
        ambientLight: { color: "#ffffff", intensity: 0.6 },
        items: [
            { id: "cm-sofa", type: "box", pos: "0 0.5 -3", scale: "2.5 1 1", color: "#333333", name: "Sofa" },
            { id: "cm-table", type: "box", pos: "0 0.25 -1", scale: "1 0.5 0.5", color: "#deb887", name: "Coffee Table" },
            { id: "cm-tv", type: "plane", pos: "0 1.5 -4.9", scale: "2 1.2 1", color: "#111111", name: "TV Screen" },
            { id: "cm-tv-stand", type: "box", pos: "0 0.3 -4.8", scale: "2.5 0.6 0.4", color: "#ffffff", name: "TV Stand" },
            { id: "cm-plant", type: "cylinder", pos: "3 0.5 -4", scale: "0.3 1 0.3", color: "#2e8b57", name: "Plant" }
        ]
    },
    minimalist: {
        name: "Bedroom (Minimalist)",
        walls: { color: "#f5f5f5" },
        floor: { color: "#d2b48c" },
        ambientLight: { color: "#ffebb5", intensity: 0.5 },
        items: [
            { id: "cb-bed", type: "box", pos: "0 0.4 -3", scale: "2 0.8 2.5", color: "#eeeeee", name: "Platform Bed" },
            { id: "cb-drawer", type: "box", pos: "3 0.6 -4", scale: "1 1.2 0.8", color: "#c0a080", name: "Drawer" },
            { id: "cb-lamp1", type: "cylinder", pos: "-1.5 0.5 -4", scale: "0.2 1 0.2", color: "#555555", name: "Lamp" },
            { id: "cb-lamp2", type: "cylinder", pos: "1.5 0.5 -4", scale: "0.2 1 0.2", color: "#555555", name: "Lamp" },
            { id: "cb-rug", type: "plane", pos: "0 0.01 -2", scale: "3 2.5 1", rotation: "-90 0 0", color: "#bbbbbb", name: "Area Rug" } // Fixed parameter for plane
        ]
    },
    luxury: {
        name: "Kitchen (Luxury)",
        walls: { color: "#2b2b2b" },
        floor: { color: "#1a1a1a" },
        ambientLight: { color: "#ffffff", intensity: 0.8 },
        items: [
            { id: "ck-island", type: "box", pos: "0 0.9 -2", scale: "3 1.8 1.2", color: "#e8e8e8", name: "Marble Island" },
            { id: "ck-counters", type: "box", pos: "0 0.9 -4.5", scale: "6 1.8 1", color: "#222222", name: "Back Counters" },
            { id: "ck-fridge", type: "box", pos: "-3.5 1.5 -4", scale: "1 3 1", color: "#cccccc", name: "Refrigerator" },
            { id: "ck-h1", type: "cylinder", pos: "-1 0.5 -1", scale: "0.3 1 0.3", color: "#111111", name: "Stool" },
            { id: "ck-h2", type: "cylinder", pos: "0 0.5 -1", scale: "0.3 1 0.3", color: "#111111", name: "Stool" },
            { id: "ck-h3", type: "cylinder", pos: "1 0.5 -1", scale: "0.3 1 0.3", color: "#111111", name: "Stool" }
        ]
    }
};
window.RoomsConfig = RoomsConfig;
