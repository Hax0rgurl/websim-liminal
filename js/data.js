// Generating 30 levels programmatically based on the core assets
const baseAssets = [
    'liminal_pool.png',
    'liminal_office.png',
    'liminal_mall.png',
];

const adjectives = ["Endless", "Hollow", "Silent", "Infinite", "Forgotten", "Subliminal", "Static", "Corrupted", "Wet", "Electric"];
const nouns = ["Corridor", "Plaza", "Void", "Threshold", "Archive", "Zone", "Sector", "Hall", "Pool", "Complex"];
const securityLevels = ["SAFE", "UNSTABLE", "DANGEROUS", "UNKNOWN", "REDACTED"];

function generateLevel(index) {
    const asset = baseAssets[index % baseAssets.length];
    const title = `${adjectives[index % adjectives.length]} ${nouns[(index + 3) % nouns.length]}`;
    const levelNum = index.toString().padStart(2, '0');
    
    // Generate some cryptic description text
    const descVariations = [
        "No entities detected. The hum is louder here. Do not linger.",
        "Structural instability detected in sector 7. Reality cohesion at 84%.",
        "It smells like ozone and old carpet. The lights flicker in Morse code.",
        "Water levels rising. No exit visible. Time flows backwards.",
        "Archive corrupted. Data fragments suggest previous habitation.",
        "A constant feeling of being watched. Mirrors do not reflect correctly.",
    ];

    return {
        id: index,
        levelCode: `LVL-${levelNum}`,
        title: title.toUpperCase(),
        description: descVariations[index % descVariations.length],
        image: asset,
        security: securityLevels[index % securityLevels.length],
        glitchFactor: Math.random() // Used to trigger visual glitches
    };
}

export const levels = Array.from({ length: 30 }, (_, i) => generateLevel(i));