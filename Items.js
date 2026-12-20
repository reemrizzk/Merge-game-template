const itemsData = [
    // Paper chain
    { Id: "paper1", level: 1, category: "paper", orderable: true },
    { Id: "paper2", level: 2, category: "paper", orderable: true },
    { Id: "paper3", level: 3, category: "paper", orderable: true },
    { Id: "paper4", level: 4, category: "paper", orderable: true },
    { Id: "paper5", level: 5, category: "paper", orderable: true },
    { Id: "paper6", level: 6, category: "paper", orderable: true },
    { Id: "paper7", level: 7, category: "paper", orderable: true },

    // Paper dispensers
    { Id: "clipboard1", level: 1, category: "clipboard", orderable: false },
    { Id: "clipboard2", level: 2, category: "clipboard", orderable: false },
    {
        Id: "clipboard3",
        level: 3,
        category: "clipboard",
        orderable: false,
        usesEnergy: true,
        dispenses: [
            { Id: "paper1", probability: 1 }
        ],
        removeAfter: -1,
        rechargeAfter: 0
    },

    // Coins
    { Id: "coin1", level: 1, category: "coin", value: 1, orderable: false },
    { Id: "coin2", level: 2, category: "coin", value: 3, orderable: false },
    { Id: "coin3", level: 3, category: "coin", value: 7, orderable: false },
    { Id: "coin4", level: 4, category: "coin", value: 15, orderable: false },

    // Gems
    { Id: "gem1", level: 1, category: "gem", value: 1, orderable: false },
    { Id: "gem2", level: 2, category: "gem", value: 3, orderable: false },
    { Id: "gem3", level: 3, category: "gem", value: 7, orderable: false },
    { Id: "gem4", level: 4, category: "gem", value: 15, orderable: false },

    // Chest
    {
        Id: "chest1",
        level: 1,
        category: "chest",
        orderable: false,
        dispenses: [
            { Id: "coin1", probability: 0.5 },
            { Id: "gem1", probability: 0.5 }
        ],
        removeAfter: 6,
        rechargeAfter: 0
    }
];