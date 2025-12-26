<template>
	<div class="trackPanel">
		<div class="track">
			<div class="lanes">
				<div v-for="n in 10" :key="n" class="laneRow">
					<div class="laneNo">{{ n }}</div>

					<div class="laneBody" :ref="(el) => setLaneBodyRef(el, n)">
						<div class="dash"></div>

						<div class="horse" :style="horseStyleForLane(n)">
							<img src="@/assets/horse.png" class="horseImg" />
						</div>
					</div>
				</div>

				<div class="finishLine"></div>
			</div>

			<div class="bottomText">
				<span class="lapText">{{ lapText }}</span>
				<span class="finishText">FINISH</span>
			</div>
		</div>
	</div>
</template>

<script setup>
    import { computed, onBeforeUnmount, onMounted, nextTick, ref } from "vue"
    import { useStore } from "vuex"

    const store = useStore()

    const activeRound = computed(() => store.getters.activeRound)
    const laneHorseIds = computed(() => store.state.race.laneHorseIds)
    const progress = computed(() => store.state.race.progress)

    const lapText = computed(() => {
        if (!activeRound.value) return "1.st Lap 1200m"
        return `${activeRound.value.roundIndex + 1}.st Lap ${activeRound.value.distance}m`
    })

    const isRunning = computed(() => store.state.race.status === "running")
    const laneBodyRefs = ref({})
    const laneBodyWidths = ref({})

    function setLaneBodyRef(el, laneNo) {
        if (!el) return
        laneBodyRefs.value[laneNo] = el
        laneBodyWidths.value[laneNo] = el.clientWidth
    }

    let ro

    function updateLaneWidth(laneNo) {
        const el = laneBodyRefs.value[laneNo]
        if (!el) return
        laneBodyWidths.value[laneNo] = el.clientWidth
    }

    onMounted(async () => {
        await nextTick()

        // initial width update
        for (let n = 1; n <= 10; n++) updateLaneWidth(n)

        if ("ResizeObserver" in window) {
            ro = new ResizeObserver((entries) => {
                for (const entry of entries) {
                    const laneNo = Object.keys(laneBodyRefs.value).find(
                        (k) => laneBodyRefs.value[k] === entry.target
                    )
                    if (laneNo) laneBodyWidths.value[laneNo] = entry.target.clientWidth
                }
            })

            Object.values(laneBodyRefs.value).forEach((el) => ro.observe(el))
        }
    })

    onBeforeUnmount(() => {
        if (ro) ro.disconnect()
    })

    function restrictWidth(num, min, max) {
        return Math.max(min, Math.min(max, num))
    }

    function horseStyleForLane(laneNo) {
        const idx = laneNo - 1
        const horseId = laneHorseIds.value[idx]

        if (!horseId) {
            return { transform: "translateX(0px)", transition: "none" }
        }

        const p = progress.value[horseId] ?? 0
        const laneWidth = laneBodyWidths.value[laneNo] ?? 0

        const leftPad = 5
        const horseW = 40

        const usable = Math.max(0, laneWidth - leftPad - horseW)
        const x = leftPad + usable * restrictWidth(p, 0, 1)

        return {
            transform: `translateX(${x}px)`,
            transition: isRunning.value ? "transform 80ms linear" : "none"
        }
    }
</script>


<style scoped>
.trackPanel {
	height: 100%;
	border: 2px solid #7a7a7a;
	background: #d6d6d6;
	min-height: 0;
	display: flex;
}

.track {
	flex: 1;
	position: relative;
	padding: 14px 10px 56px 10px;
	overflow: hidden;
}

.lanes {
	height: 100%;
	display: grid;
	grid-template-rows: repeat(10, 1fr);
	gap: 0;
	position: relative;
}

.laneRow {
	display: grid;
	grid-template-columns: 44px 1fr;
	align-items: stretch;
}

.laneNo {
	background: #4f7b2e;
	color: #fff;
	font-weight: 800;
	display: flex;
	align-items: center;
	justify-content: center;
	border-right: 2px solid #2f4e1a;
	border-bottom: 2px solid #bdbdbd;
	writing-mode: vertical-rl;
	transform: rotate(180deg);
}

.laneBody {
	position: relative;
	border-bottom: 2px dashed #4a4a4a;

	/* SAFETY: never show horse outside */
	overflow: hidden;
}

.dash {
	position: absolute;
	left: 0;
	right: 0;
	top: 50%;
	transform: translateY(-50%);
	height: 0;
	border-top: 2px dashed #2f2f2f;
	opacity: 0.55;
}

.horse {
	position: absolute;
	top: 50%;
	margin-top: -17px;
	transition: transform 80ms linear;
	will-change: transform;
    transform: translateX(20px);
}

/* Make width fixed so our clamp math is perfect */
.horseImg {
	display: block;
	height: 40px;
	width: 40px;
}

.finishLine {
	position: absolute;
	top: 0;
	bottom: 0px;
	right: 50px;
	width: 4px;
	background: #e0553f;
}

.bottomText {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 10px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 46px 0 100px;
	font-weight: 900;
	color: #e0553f;
}

.lapText {
	font-size: 20px;
}

.finishText {
	font-size: 22px;
}
</style>
