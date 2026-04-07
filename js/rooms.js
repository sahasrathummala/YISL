// js/rooms.js

// Using PMNDRS Open-Source GLTF Models for Highly Aesthetic Real Shapes
const CDN = "https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/";

const RoomsConfig = {
    modern: {
        name: "Living Room (Modern)",
        walls: { color: "#D1D5DB" }, // Tailwind gray-300
        floor: { color: "#8c7b6d" }, 
        ambientLight: { color: "#ffffff", intensity: 0.6 },
        items: [
            { id: "cm-sofa", type: "entity", gltf: `${CDN}sofa/model.gltf`, pos: "0 0 -3", scale: "1.5 1.5 1.5", color: "#333333", name: "Modern Sofa" },
            { id: "cm-table", type: "entity", gltf: `${CDN}table-wood/model.gltf`, pos: "0 0 -1.5", scale: "1 1 1", color: "#deb887", name: "Wood Table" },
            { id: "cm-tv", type: "box", pos: "0 1.2 -4.8", scale: "2.4 1.4 0.1", color: "#111111", name: "TV Screen" },
            { id: "cm-tv-stand", type: "box", pos: "0 0.2 -4.8", scale: "3 0.4 0.5", color: "#ffffff", name: "Media Console" },
            { id: "cm-plant", type: "entity", gltf: `${CDN}tree-spruce/model.gltf`, pos: "3 0 -4", scale: "0.5 0.5 0.5", color: "#ffffff", name: "Spruce Plant" }
        ]
    },
    minimalist: {
        name: "Bedroom (Minimalist)",
        walls: { color: "#F3F4F6" },
        floor: { color: "#d2b48c" },
        ambientLight: { color: "#ffebb5", intensity: 0.5 },
        items: [
            // Using compound primitive for bed since generic CDNs lack perfect bed models
            { id: "cb-bed", type: "box", pos: "0 0.3 -3", scale: "2.2 0.6 2.5", color: "#eeeeee", name: "Platform Bed" },
            { id: "cb-drawer", type: "box", pos: "3 0.5 -4", scale: "1 1 0.8", color: "#c0a080", name: "Nightstand" },
            { id: "cb-lamp1", type: "entity", gltf: `${CDN}lamp-post/model.gltf`, pos: "3 0 -4", scale: "0.4 0.4 0.4", color: "#555555", name: "Standing Lamp" },
            { id: "cb-rug", type: "plane", pos: "0 0.05 -2", scale: "3.5 2.5 1", rotation: "-90 0 0", color: "#bbbbbb", name: "Area Rug" },
            { id: "cb-dog", type: "entity", gltf: `${CDN}dog/model.gltf`, pos: "-2 0 -2", scale: "0.8 0.8 0.8", color: "#ffffff", name: "Pet Dog" }
        ]
    },
    luxury: {
        name: "Kitchen (Luxury)",
        walls: { color: "#1F2937" }, // Tailwind gray-800
        floor: { color: "#111827" }, // Very dark floor
        ambientLight: { color: "#ffffff", intensity: 0.8 },
        items: [
            { id: "ck-island", type: "box", pos: "0 0.9 -2", scale: "3 1.8 1.2", color: "#F9FAFB", name: "Marble Island" },
            { id: "ck-counters", type: "box", pos: "0 0.9 -4.5", scale: "6 1.8 1", color: "#374151", name: "Back Counters" },
            { id: "ck-fridge", type: "box", pos: "-3.5 1.5 -4", scale: "1 3 1", color: "#D1D5DB", name: "Steel Refrigerator" },
            // Stools built out of basic geometry to look sleek
            { id: "ck-h1", type: "cylinder", pos: "-1 0.5 -1", scale: "0.3 1 0.3", color: "#111111", name: "Island Stool" },
            { id: "ck-h2", type: "cylinder", pos: "0 0.5 -1", scale: "0.3 1 0.3", color: "#111111", name: "Island Stool" },
            { id: "ck-h3", type: "cylinder", pos: "1 0.5 -1", scale: "0.3 1 0.3", color: "#111111", name: "Island Stool" }
        ]
    },
    office: {
        name: "Executive Office",
        walls: { color: "#F0F0F0" },
        floor: { color: "#4f4f4f" },
        ambientLight: { color: "#ffffff", intensity: 0.7 },
        items: [
            { id: "co-desk", type: "entity", gltf: `${CDN}table-wood/model.gltf`, pos: "0 0 -3", scale: "1.2 1 0.8", color: "#4A3F35", name: "Executive Desk" },
            { id: "co-laptop", type: "entity", gltf: `${CDN}macbook/model.gltf`, pos: "0 0.8 -3.2", scale: "1.5 1.5 1.5", color: "#ffffff", name: "Macbook" },
            { id: "co-chair", type: "box", pos: "0 0.5 -2", scale: "0.6 1 0.6", color: "#222222", name: "Leather Chair" },
            { id: "co-bookshelf", type: "box", pos: "-3.5 1.5 -4", scale: "1.5 3 0.6", color: "#8B4513", name: "Bookshelf" }
        ]
    },
    lounge: {
        name: "Outdoor Lounge",
        walls: { color: "#87CEEB" }, // Sky blue (creates an outdoor illusion inside the fake room)
        floor: { color: "#228B22" }, // Grass green
        ambientLight: { color: "#FFDF00", intensity: 0.9 }, // Sunny light
        items: [
            { id: "cl-bench", type: "entity", gltf: `${CDN}bench-2/model.gltf`, pos: "0 0 -3", scale: "1.5 1.5 1.5", color: "#ffffff", name: "Park Bench" },
            { id: "cl-duck", type: "entity", gltf: `${CDN}duck/model.gltf`, pos: "1 0 -1", scale: "1 1 1", color: "#ffffff", name: "Little Duck" },
            { id: "cl-tree", type: "entity", gltf: `${CDN}tree-spruce/model.gltf`, pos: "-3 0 -4", scale: "1 1 1", color: "#ffffff", name: "Large Spruce" }
        ]
    }
};

window.RoomsConfig = RoomsConfig;
