<template>
	<header class="bar">
		<div class="title">Horse Racing</div>

		<div class="actions">
			<button class="btn" type="button" @click="$emit('generate')">
				GENERATE PROGRAM
			</button>

			<button class="btn" type="button" :disabled="!canStart" @click="$emit('startPause')">
				{{ isRunning ? "PAUSE" : "START" }}
			</button>
		</div>
	</header>
</template>

<script setup>
    defineProps({
        canStart: { 
            type: Boolean, default: false 
        },
        isRunning: { 
            type: Boolean, default: false 
        }
    })
    defineEmits(["generate", "startPause"])
</script>

<style scoped>
    .bar {
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 14px;
        background: #f08f86;
        border: 2px solid #a66;
    }

    .title {
        font-size: 22px;
        font-weight: 700;
        color: #1b1b1b;
    }

    .actions {
        display: flex;
        gap: 12px;
    }

    .btn {
        height: 36px;
        padding: 0 16px;
        font-weight: 700;
        border: 2px solid #6e6e6e;
        background: #efefef;
        cursor: pointer;
        box-shadow: inset 0 0 0 1px #fff;
    }

    .btn:disabled {
        opacity: 0.55;
        cursor: not-allowed;
    }
</style>
