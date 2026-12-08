
<template>
    <div class="lineContainer">
        <svg
            v-if="color == 'Red'"
            viewBox="0 0 648 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M2 5H635.5L608.5 30H635.5" stroke="black" stroke-width="4" stroke-linecap="round"/>
            <path d="M3.5 2C253.045 2 392.955 2 642.5 2L615.266 27H642.5" stroke="#D24B4B" stroke-width="4" stroke-linecap="round"/>
        </svg>

        <svg
            v-else
            viewBox="0 0 648 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M2 5H635.5L608.5 30H635.5" stroke="white" stroke-opacity="0.99" stroke-width="4" stroke-linecap="round"/>
            <path d="M3.5 2C253.045 2 392.955 2 642.5 2L615.266 27H642.5" stroke="black" stroke-width="4" stroke-linecap="round"/>
        </svg>
    </div>
</template>

<script setup>
const props = defineProps({
    color: {
        required: false,
        default: 'Red',
        type: String
    }
});
</script>

<style scoped>
.lineContainer {
    position: relative;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    margin-bottom: 10px;
}

.lineContainer svg {
    display: block;
    width: 100%;
    height: auto;
}
</style>
