import { describe, it, expect } from "vitest"
import store from "../store"

describe("store (minimal)", () => {
    it("generateProgram creates 20 horses and 6 rounds", async () => {
        await store.dispatch("generateProgram")

        expect(store.state.horses.length).toBe(20)
        expect(store.state.program.length).toBe(6)

        // each round should have 10 horses
        for (const round of store.state.program) {
            expect(round.horses.length).toBe(10)
            expect(typeof round.distance).toBe("number")
        }

        // after generating, status should be ready
        expect(store.state.race.status).toBe("ready")
    })
})
