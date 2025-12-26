<template>
	<div class="panel">
		<div class="header blue">Program</div>

		<div class="body">
			<BaseTable
				v-for="r in program"
				:key="r.roundIndex"
				:headerText="`${r.roundIndex + 1}ST Lap - ${r.distance}m`"
				:list="programRows(r)"
			/>

			<div v-if="!program.length" class="empty">
				Click “GENERATE PROGRAM”
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed } from "vue"
import { useStore } from "vuex"
import BaseTable from "./BaseTable.vue"

const store = useStore()
const program = computed(() => store.state.program)
const horsesById = computed(() => store.getters.horsesById)

function programRows(round) {
	return round.horses.slice(0, 10).map((id, idx) => {
		const h = horsesById.value.get(id)
		return {
			// horseId: id,
			position: idx + 1,
			name: h ? h.name : id
		}
	})
}
</script>

<style scoped>
.panel {
	height: 100%;
	border: 2px solid #7a7a7a;
	background: #efefef;
	display: flex;
	flex-direction: column;
	min-height: 0;
}

.body {
	flex: 1;
	min-height: 0;
	overflow: auto;
	padding: 8px;
	display: flex;
	flex-direction: column;
	gap: 10px;
	background: #f6f6f6;
}

.empty {
	padding: 18px 10px;
	text-align: center;
	color: #555;
	font-weight: 700;
}
</style>
