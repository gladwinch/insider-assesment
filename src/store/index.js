import { createStore } from "vuex"
import { makeHorses, ROUND_DISTANCES } from "../utils/horses"
import { sampleUnique } from "../utils/random"

function nowMs() {
    return performance.now()
}

function computeFinishTimeMs({ condition, distance }) {
    const basePerMeter = 2.2
    const conditionBoost = 0.65 + (condition / 100) * 0.9
    const randomness = 0.9 + Math.random() * 0.25
    const time = (distance * basePerMeter) / conditionBoost * randomness
    return Math.max(1200, Math.round(time))
}

export default createStore({
    state() {
        return {
            horses: [],
            program: [],
            results: [],
            race: {
                status: "idle",
                activeRoundIndex: -1,
                roundStartAt: 0,
                pausedAt: 0,
                totalPauseTime: 0,
                laneHorseIds: [],
                finishTimes: {},
                progress: {}
            }
        }
    },

    getters: {
        horsesById(state) {
            const map = new Map()
            state.horses.forEach(h => map.set(h.id, h))
            return map
        },
        activeRound(state) {
            return state.program[state.race.activeRoundIndex] || null
        }
    },

    mutations: {
        SET_HORSES(state, horses) {
            state.horses = horses
        },
        SET_PROGRAM(state, program) {
            state.program = program
        },
        SET_STATUS(state, status) {
            state.race.status = status
        },
        SET_ACTIVE_ROUND(state, roundIndex) {
            state.race.activeRoundIndex = roundIndex
        },
        SET_ROUND_RUNTIME(state, payload) {
            state.race.roundStartAt = payload.roundStartAt
            state.race.pausedAt = payload.pausedAt
            state.race.totalPauseTime = payload.totalPauseTime
        },
        SET_LANE_HORSES(state, laneHorseIds) {
            state.race.laneHorseIds = laneHorseIds
        },
        SET_FINISH_TIMES(state, finishTimes) {
            state.race.finishTimes = finishTimes
        },
        SET_PROGRESS(state, progress) {
            state.race.progress = progress
        },
        APPEND_RESULT_ROUND(state, roundResult) {
            state.results.push(roundResult)
        },
        RESET_RESULTS(state) {
            state.results = []
        }
    },

    actions: {
        generateProgram({ commit: c }) {
            const horses = makeHorses(20)
            c("SET_HORSES", horses)

            const program = ROUND_DISTANCES.map((distance, idx) => {
                const picked = sampleUnique(horses.map(h => h.id), 10)
                return {
                    roundIndex: idx,
                    distance,
                    horses: picked
                }
            })

            c("SET_PROGRAM", program)
            c("SET_STATUS", "ready")
            c("SET_ACTIVE_ROUND", -1)
            c("SET_LANE_HORSES", [])
            c("SET_FINISH_TIMES", {})
            c("SET_PROGRESS", {})
            c("RESET_RESULTS")
        },

        startOrResume({ commit: c, state, dispatch: d }) {
            if (!state.program.length) return

            if (state.race.status === "ready" || state.race.status === "idle") {
                d("startNextRound")
                return
            }

            if (state.race.status === "paused") {
                c("SET_STATUS", "running")
                c("SET_ROUND_RUNTIME", {
                    roundStartAt: state.race.roundStartAt,
                    pausedAt: 0,
                    totalPauseTime: state.race.totalPauseTime + (nowMs() - state.race.pausedAt)
                })
                return
            }

            if (state.race.status === "finished") {
                c("RESET_RESULTS")
                c("SET_ACTIVE_ROUND", -1)
                d("startNextRound")
            }
        },

        pause({ commit: c, state }) {
            if (state.race.status !== "running") return
            c("SET_STATUS", "paused")
            c("SET_ROUND_RUNTIME", {
                roundStartAt: state.race.roundStartAt,
                pausedAt: nowMs(),
                totalPauseTime: state.race.totalPauseTime
            })
        },

        startNextRound({ commit: c, state, getters }) {
            const next = state.race.activeRoundIndex + 1
            if (next >= state.program.length) {
                c("SET_STATUS", "finished")
                return
            }

            c("SET_ACTIVE_ROUND", next)

            const round = state.program[next]
            const horsesById = getters.horsesById

            // prepare lanes & reset
            const laneHorseIds = round.horses.slice(0, 10)
            const finishTimes = {}
            const progress = {}

            laneHorseIds.forEach(id => {
                const h = horsesById.get(id)
                finishTimes[id] = computeFinishTimeMs({
                    condition: h.condition,
                    distance: round.distance
                })
                progress[id] = 0
            })

            c("SET_LANE_HORSES", laneHorseIds)
            c("SET_FINISH_TIMES", finishTimes)
            c("SET_PROGRESS", progress)

            if (next === 0) {
                c("SET_STATUS", "running")
                c("SET_ROUND_RUNTIME", {
                    roundStartAt: performance.now(),
                    pausedAt: 0,
                    totalPauseTime: 0
                })
                return
            }

            c("SET_STATUS", "paused")

            setTimeout(() => {
                c("SET_STATUS", "running")
                c("SET_ROUND_RUNTIME", {
                    roundStartAt: performance.now(),
                    pausedAt: 0,
                    totalPauseTime: 0
                })
            }, 1500)
        },

        tick({ commit: c, state, getters, dispatch: d }) {
            if (state.race.status !== "running") return
            const round = getters.activeRound
            if (!round) return

            const t = nowMs()
            const elapsed = t - state.race.roundStartAt - state.race.totalPauseTime

            const progress = { ...state.race.progress }
            let finishedCount = 0

            state.race.laneHorseIds.forEach(id => {
                const t = state.race.finishTimes[id]
                const p = Math.min(1, elapsed / t)
                progress[id] = p
                if (p >= 1) finishedCount++
            })

            c("SET_PROGRESS", progress)

            if (finishedCount === state.race.laneHorseIds.length) {
                const horsesById = getters.horsesById
                const standings = state.race.laneHorseIds
                    .map(id => {
                        const h = horsesById.get(id)
                        return {
                            id,
                            name: h.name,
                            timeMs: state.race.finishTimes[id]
                        }
                    })
                    .sort((a, b) => a.timeMs - b.timeMs)
                    .map((row, idx) => ({
                        position: idx + 1,
                        name: row.name
                    }))

                c("APPEND_RESULT_ROUND", {
                    roundIndex: round.roundIndex,
                    distance: round.distance,
                    standings
                })

                d("startNextRound")
            }
        }
    }
})
