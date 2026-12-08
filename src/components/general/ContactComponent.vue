
<template>
    <div class="container">
        <div class="copyBtn" @click="copyToClipboard">
            <img class="copyIcon" :src="CopySVG" alt="copy icon">
            <p v-if="showTooltip" class="tooltip">✓ Copiado</p>
        </div>

        <div class="infoImageContainer">
            <img class="infoImage" :src="data.img" alt="info icon">
        </div>

        <h1 class="title infoTitle">{{ data.title }}</h1>

        <p class="title info">{{ data.info }}</p>
    </div>
</template>

<script setup>
import CopySVG from '@/assets/imgs/Copy.svg'
import { ref } from 'vue';

const props = defineProps({
    data: {
        type: Object,
        required: true
    }
});

const showTooltip = ref(false);

function copyToClipboard() {
    navigator.clipboard.writeText(props.data.link);
    showTooltip.value = true;

    setTimeout(() => {
        showTooltip.value = false;
    }, 1000);
}
</script>

<style scoped>
.container {
    position: relative;
    flex: 1 1 250px;
    min-width: 0;
    max-width: 380px;
    min-height: 450px;
    box-sizing: border-box;
    padding: 30px 20px;
    background: #d9d9d9;
    border-radius: 20px;
    box-shadow: -10px 10px 0px #d24b4b;
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* Image */
.infoImageContainer {
    width: 100%;
    padding-top: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.infoImage {
    width: clamp(90px, 40%, 160px);
    height: auto;
    object-fit: contain;
}

/* Title */
.infoTitle {
    width: 100%;
    text-align: center;
    font-size: clamp(32px, 4vw, 65px);
    margin: 35px 0 0;
    color: #2a2a2a;
    overflow-wrap: anywhere;
}

/* Information */
.info {
    width: 100%;
    color: #2a2a2a;
    text-align: center;
    font-weight: bold;
    font-size: clamp(16px, 1.5vw, 24px);
    margin-top: 25px;
    overflow-wrap: anywhere;
}

/* Copy button */
.copyBtn {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 20px;
    width: 60px;
    height: 60px;
    background: #2a2a2a;
    box-shadow:
        -6px 6px 0px #464646,
        -6px 6px 12px rgba(0, 0, 0, 0.25);
    position: absolute;
    top: 15px;
    right: 15px;
    cursor: pointer;
    transition:
        transform 0.12s ease-out,
        box-shadow 0.12s ease-out,
        background 0.12s ease-out;
}

.copyBtn:hover {
    transform: translate(-2px, 2px);
    background: #333;
    box-shadow:
        -4px 4px 0px #464646,
        -4px 4px 8px rgba(0, 0, 0, 0.25);
}

.copyBtn:active {
    transform: translate(-6px, 6px);
    background: #1f1f1f;
    box-shadow:
        0px 0px 0px #464646,
        0px 0px 4px rgba(0, 0, 0, 0.3);
}

.copyIcon {
    width: 65%;
}

/* Tooltip */
.tooltip {
    position: absolute;
    bottom: -45px;
    right: -10px;
    width: 100px;
    text-align: center;
    background: #d24b4b;
    border-radius: 20px;
    padding: 5px;
    color: #d9d9d9;
    font-weight: bold;
    z-index: 10;
}

/* Tablet */
@media (max-width: 1024px) {
    .container {
        flex-basis: 220px;
        min-height: 380px;
    }

    .infoImageContainer {
        padding-top: 50px;
    }
}

/* Mobile */
@media (max-width: 768px) {
    .container {
        width: 100%;
        max-width: 350px;
        flex: none;
        min-height: 350px;
    }

    .infoImageContainer {
        padding-top: 45px;
    }

    .infoTitle {
        margin-top: 25px;
    }

    .info {
        margin-top: 15px;
    }

    .copyBtn {
        width: 50px;
        height: 50px;
    }
}
@media (max-width: 380px) {
    .container {
        padding: 25px 15px;
        min-height: 320px;
    }

    .tooltip {
        right: 0;
    }
}
</style>
