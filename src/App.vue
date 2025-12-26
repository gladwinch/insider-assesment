<template>
	<div class="app">
		<TopBar
			@generate="onGenerate"
			@startPause="onStartPause"
			:canStart="canStart"
			:isRunning="isRunning"
		/>

		<div class="grid">
			<section class="left">
				<HorseList />
			</section>

			<section class="middle">
				<RaceTrack />
			</section>

			<section class="right">
				<div class="rightCols">
					<ProgramPanel />
					<ResultsPanel />
				</div>
			</section>
		</div>
	</div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted } from "vue"
import { useStore } from "vuex"

import TopBar from "./components/TopBar.vue"
import HorseList from "./components/HorseList.vue"
import RaceTrack from "./components/RaceTrack.vue"
import ProgramPanel from "./components/ProgramPanel.vue"
import ResultsPanel from "./components/ResultsPanel.vue"

const store = useStore()

const canStart = computed(() => store.state.program.length > 0)
const isRunning = computed(() => store.state.race.status === "running")

function onGenerate() {
	store.dispatch("generateProgram")
}

function onStartPause() {
	if (store.state.race.status === "running") {
		store.dispatch("pause")
		return
	}
	store.dispatch("startOrResume")
}

let rafId = 0
function loop() {
	store.dispatch("tick")
	rafId = requestAnimationFrame(loop)
}

onMounted(() => {
	rafId = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
	cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.app {
	height: 100vh;
	display: flex;
	flex-direction: column;
	background: #d8d8d8;
	font-family: Arial, Helvetica, sans-serif;
}

.grid {
	flex: 1;
	display: grid;
	grid-template-columns: 320px 1fr 520px;
	gap: 16px;
	padding: 16px;
	min-height: 0;
}

.left,
.middle,
.right {
	min-height: 0;
}

.rightCols {
	height: 100%;
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 10px;
}
</style>
