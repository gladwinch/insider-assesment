<template>
	<div class="panel">
		<div class="header yellow">Horse List (1 - 20)</div>
		<BaseTable :list="horses" />
	</div>
</template>

<script setup>
import { computed } from "vue"
import { useStore } from "vuex"

import BaseTable from "./BaseTable.vue";

const store = useStore()
const horses = computed(() => store.state.horses.map(h => ({ 
    name: h.name,
    condition: h.condition, 
    color: h.colorName
})))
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

.empty {
	text-align: center;
	padding: 18px 10px;
	color: #555;
}
</style>
