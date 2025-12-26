<template>
	<div class="table-wrapper">
		<div class="table-title" v-if="headerText">{{ headerText }}</div>

		<table class="table-view">
			<thead>
				<tr>
                    <th v-for="title in tableTitles" :key="title">{{ title }}</th>
				</tr>
			</thead>
            <tbody>
                <tr
                    v-for="(data, index) in list"
                    :key="data.id || index"
                >
                    <td v-for="(value, i) in Object.values(data)" :key="i">{{ value }}</td>
                </tr>

                <tr v-if="!list.length">
                    <td class="empty" colspan="3">No data</td>
                </tr>
            </tbody>
		</table>
	</div>
</template>

<script setup>
    import { computed } from 'vue';

    const props = defineProps({
        headerText: { 
            type: String, 
            required: false 
        },
        list: {
            type: Array,
            default: () => []
        }
    })

    const tableTitles = computed(() => {
        return props.list.length ? Object.keys(props.list[0]) : null
    })
</script>

<style scoped>
.table-wrapper {
	border: 1px solid #bdbdbd;
	background: #fff;
}

.table-title {
	background: #e47762;
	font-weight: 500;
	text-align: center;
	padding: 6px 8px;
	font-size: 12px;
	border-bottom: 1px solid #bdbdbd;
    color: black;
}

.table-view {
	width: 100%;
	border-collapse: collapse;
	font-size: 12px;
}

th,
td {
	border: 1px solid #bdbdbd;
	padding: 6px 6px;
    color: black;
    text-transform: capitalize;
    text-align: center;
}

th {
	background: #ededed;
	position: sticky;
	top: 0;
	z-index: 1;
    color: black;
}
</style>
