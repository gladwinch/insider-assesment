<template>
	<div class="panel">
		<div class="header green">Results</div>

		<div class="body">
			<BaseTable
				v-for="r in results"
				:key="r.roundIndex"
				:headerText="`${r.roundIndex + 1}ST Lap - ${r.distance}m`"
				:list="r.standings"
			/>

			<div v-if="!results.length" class="empty">
				Press START to run races
			</div>
		</div>
	</div>
</template>

<script setup>
    import { computed } from "vue"
    import { useStore } from "vuex"
    import BaseTable from "./BaseTable.vue"

    const store = useStore()
    const results = computed(() => store.state.results)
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

    .green {
        background: #9fcb6b;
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
