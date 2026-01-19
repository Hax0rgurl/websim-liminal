export const levels = [
    {
        id: "lvl_0",
        title: "LEVEL 0",
        subtitle: "The Lobby",
        class: "CLASS 1",
        safety: "Secure",
        entities: "Minimal",
        description: "If you're not careful and you noclip out of reality in the wrong areas, you'll end up here. Mono-yellow madness. The hum of fluorescent lights at maximum buzz. Approximately six hundred million square miles of randomly segmented empty rooms.",
        image: "level_lobby.png",
        glitchFactor: 0.1
    },
    {
        id: "lvl_1",
        title: "LEVEL 1",
        subtitle: "Habitable Zone",
        class: "CLASS 1",
        safety: "Secure",
        entities: "Low",
        description: "A massive, endless warehouse with concrete floors and walls. Rebar is exposed. A low-hanging fog is often present. Crates of supplies appear randomly. It is the first habitable stop for wanderers.",
        image: "level_habitable.png",
        glitchFactor: 0.2
    },
    {
        id: "lvl_37",
        title: "LEVEL 37",
        subtitle: "Poolrooms",
        class: "CLASS 0",
        safety: "Safe",
        entities: "None",
        description: "An interconnected complex of rooms submerged in lukewarm water. The light is diffuse and calming. There is no danger here, only the overwhelming urge to rest. Do not stay too long, or you may forget to leave.",
        image: "level_poolrooms.png",
        glitchFactor: 0.05
    },
    {
        id: "lvl_run",
        title: "LEVEL !",
        subtitle: "Run For Your Life",
        class: "CLASS 5",
        safety: "CRITICAL",
        entities: "Horde",
        description: "A ten-kilometer hallway styled like a hospital. Red emergency lights flash. An alarm blares. A horde of entities chases you. Do not stop. Do not hide. Just run. Obstacles will attempt to trip you.",
        image: "level_run.png",
        glitchFactor: 0.8
    }
];

// Procedural generation for "filler" levels to hit that 30 mark feeling without huge assets
for (let i = 4; i <= 30; i++) {
    levels.push({
        id: `lvl_${i}`,
        title: `LEVEL ${i}`,
        subtitle: `[DATA CORRUPTED]`,
        class: Math.random() > 0.7 ? "CLASS 4" : "CLASS 2",
        safety: "Unknown",
        entities: "Undetermined",
        description: "Archives incomplete. Spatial geometry unstable. Scanning for visual data... SIGNAL LOST. Proceed with extreme caution.",
        image: i % 2 === 0 ? "level_habitable.png" : "level_lobby.png", // Reuse assets with heavy filters
        glitchFactor: 0.5
    });
}

export const levels = [
    {
        id: "lvl_0",
        title: "LEVEL 0",
        subtitle: "The Lobby",
        class: "CLASS 1",
        safety: "Secure",
        entities: "Minimal",
        description: "If you're not careful and you noclip out of reality in the wrong areas, you'll end up here. Mono-yellow madness. The hum of fluorescent lights at maximum buzz. Approximately six hundred million square miles of randomly segmented empty rooms.",
        image: "level_lobby.png",
        glitchFactor: 0.1
    },
    {
        id: "lvl_1",
        title: "LEVEL 1",
        subtitle: "Habitable Zone",
        class: "CLASS 1",
        safety: "Secure",
        entities: "Low",
        description: "A massive, endless warehouse with concrete floors and walls. Rebar is exposed. A low-hanging fog is often present. Crates of supplies appear randomly. It is the first habitable stop for wanderers.",
        image: "level_habitable.png",
        glitchFactor: 0.2
    },
    {
        id: "lvl_37",
        title: "LEVEL 37",
        subtitle: "Poolrooms",
        class: "CLASS 0",
        safety: "Safe",
        entities: "None",
        description: "An interconnected complex of rooms submerged in lukewarm water. The light is diffuse and calming. There is no danger here, only the overwhelming urge to rest. Do not stay too long, or you may forget to leave.",
        image: "level_poolrooms.png",
        glitchFactor: 0.05
    },
    {
        id: "lvl_run",
        title: "LEVEL !",
        subtitle: "Run For Your Life",
        class: "CLASS 5",
        safety: "CRITICAL",
        entities: "Horde",
        description: "A ten-kilometer hallway styled like a hospital. Red emergency lights flash. An alarm blares. A horde of entities chases you. Do not stop. Do not hide. Just run. Obstacles will attempt to trip you.",
        image: "level_run.png",
        glitchFactor: 0.8
    }
];

// Procedural generation for "filler" levels to hit that 30 mark feeling without huge assets
for (let i = 4; i <= 30; i++) {
    levels.push({
        id: `lvl_${i}`,
        title: `LEVEL ${i}`,
        subtitle: `[DATA CORRUPTED]`,
        class: Math.random() > 0.7 ? "CLASS 4" : "CLASS 2",
        safety: "Unknown",
        entities: "Undetermined",
        description: "Archives incomplete. Spatial geometry unstable. Scanning for visual data... SIGNAL LOST. Proceed with extreme caution.",
        image: i % 2 === 0 ? "level_habitable.png" : "level_lobby.png", // Reuse assets with heavy filters
        glitchFactor: 0.5
    });
}