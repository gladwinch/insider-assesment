const NAMES = [
    "Ada Lovelace",
    "Grace Hopper",
    "Margaret Hamilton",
    "Joan Clarke",
    "Katherine Johnson",
    "Radia Perlman",
    "Barbara Liskov",
    "Hedy Lamarr",
    "Mary Jackson",
    "Dorothy Vaughan",
    "Edsger Dijkstra",
    "Alan Turing",
    "Linus Torvalds",
    "Tim Berners-Lee",
    "Ken Thompson",
    "Dennis Ritchie",
    "John McCarthy",
    "Donald Knuth",
    "Nikola Tesla",
    "Marie Curie"
]

const COLORS = [
    "Red",
    "Blue",
    "Yellow",
    "Green",
    "Orange",
    "Purple",
    "Cyan",
    "Magenta",
    "Brown",
    "Teal",
    "Navy",
    "Maroon",
    "Olive",
    "Lime",
    "Pink",
    "Gold",
    "Gray",
    "Black",
    "Indigo",
    "Coral"
]

export const ROUND_DISTANCES = [1200, 1400, 1600, 1800, 2000, 2200]

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

export function makeHorses(count = 20) {
    const horses = []
    for (let i = 0; i < count; i++) {
        horses.push({
            id: `H${i + 1}`,
            name: NAMES[i % NAMES.length],
            condition: randInt(1, 100),
            colorName: COLORS[i % COLORS.length]
        })
    }
    return horses
}
