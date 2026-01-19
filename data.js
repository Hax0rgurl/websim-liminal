// Archive Data - 30 Levels
// Using the generated assets for key levels, reusing them for others to simulate the "infinite" nature

const images = [
    'level_0.png',
    'level_11.png',
    'level_37.png'
];

const levelNames = [
    "The Lobby", "Habitable Zone", "Pipe Dreams", "Electrical Station", "Abandoned Office", 
    "Terror Hotel", "Lights Out", "Thalassophobia", "Cave System", "The Suburbs",
    "The Field", "Concrete City", "Matrix", "Infinite Apartments", "Paradise",
    "Futuristic Halls", "Topography", "Carrier", "Memories", "Attic",
    "Warehouse", "Playground", "Garden", "Mall", "Moon",
    "Bunker", "Sewers", "Woodrooms", "Ocean", "Poolrooms"
];

const crypticNotes = [
    "Don't look at the lights for too long.",
    "The almond water is safe here.",
    "I heard something in the vents.",
    "NO CLIP ZONE DETECTED.",
    "Entity count: UNKNOWN.",
    "The walls are humming.",
    "It smells like ozone and mold.",
    "Is this real or a render?",
    "Data corrupted...",
    "Run if you see the smiley."
];

export const levels = Array.from({ length: 30 }, (_, i) => {
    let img;
    let desc;
    
    // Assign specific assets to specific levels, random for others
    if (i === 0) {
        img = 'level_0.png';
        desc = "Level 0. Non-linear space, resembling the back rooms of a retail outlet. All rooms share the same mono-yellow wallpaper. The hum is deafening.";
    } else if (i === 11) {
        img = 'level_11.png';
        desc = "Level 11. An infinite city. The buildings are uninhabited. The temperature is cool. No entities detected in this sector.";
    } else if (i === 29 || i === 37) { // 37 isn't in index 30, so let's map it to end
        img = 'level_37.png';
        desc = "Level 37. The Poolrooms. Sound echoes strangely here. The water is lukewarm. You feel an overwhelming sense of nostalgia.";
    } else {
        img = images[i % images.length];
        desc = `Level ${i}. ${crypticNotes[i % crypticNotes.length]} Analysis incomplete. Structural instability detected in sector ${Math.floor(Math.random() * 999)}.`;
    }

    return {
        id: i,
        title: `LEVEL ${i}: ${levelNames[i] || 'Unknown'}`,
        image: img,
        description: desc,
        glitchFactor: Math.random()
    };
});