export const levels = [
    {
        id: "lvl_0",
        title: "LEVEL 0",
        subtitle: "The Lobby",
        class: "1",
        safety: "Secure",
        image: "level_0_yellow.png",
        description: "If you're not careful and you noclip out of reality in the wrong areas, you'll end up here. The mono-yellow madness. The hum of fluorescent lights at maximum buzz.",
        glitchIndex: 0.1
    },
    {
        id: "lvl_1",
        title: "LEVEL 1",
        subtitle: "Habitable Zone",
        class: "1",
        safety: "Secure",
        image: "level_1_habitable.png",
        description: "A massive, sprawling warehouse complex featuring concrete floors and walls, exposed rebar, and a low-hanging fog. Crates of supplies appear randomly.",
        glitchIndex: 0.2
    },
    {
        id: "lvl_37",
        title: "LEVEL 37",
        subtitle: "Poolrooms",
        class: "0",
        safety: "Sanctuary",
        image: "level_37_poolrooms.png",
        description: "An interconnected complex of rooms and corridors, submerged in lukewarm water. The light is bright and calming. There is no danger here, only memory.",
        glitchIndex: 0.05
    },
    {
        id: "lvl_run",
        title: "LEVEL !",
        subtitle: "Run For Your Life",
        class: "5",
        safety: "CRITICAL",
        image: "level_run_red.png",
        description: "A 10-kilometer hallway in a hospital setting. The lights are red. The alarm is blaring. Do not look back. Just run.",
        glitchIndex: 0.9
    }
];

// Procedurally generate the other 26 "corrupted" levels to hit the 30 target
for (let i = 4; i < 30; i++) {
    const isGlitch = Math.random() > 0.7;
    levels.push({
        id: `lvl_${i}`,
        title: `LEVEL ${i}`,
        subtitle: isGlitch ? "CORRUPTED DATA" : "Archival Pending",
        class: isGlitch ? "?" : Math.floor(Math.random() * 5).toString(),
        safety: isGlitch ? "UNKNOWN" : "Variable",
        image: i % 2 === 0 ? "level_0_yellow.png" : "level_1_habitable.png", // Reuse assets with filters
        description: isGlitch ? "Data stream interrupted. Entity presence detected in sector." : "Standard surveillance logs available. Access restricted to clearance level 4.",
        glitchIndex: Math.random()
    });
}