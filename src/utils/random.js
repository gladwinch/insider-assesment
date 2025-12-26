export function sampleUnique(items, count) {
    const pool = [...items]
    const result = []

    const limit = Math.min(count, pool.length)

    for (let i = 0; i < limit; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length)
        result.push(pool[randomIndex])
        pool.splice(randomIndex, 1)
    }

    return result
}