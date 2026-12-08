<template>
    <div class="arrowsContainer" :class="orientation != 'Left' ? 'arrowsLeft' : ''">
        <img :src="BlackArrow" class="BlackArrow" alt="black arrow">
        <img :src="RedArrow" class="RedArrow" alt="red arrow">
        <img :src="WhiteArrow" class="WhiteArrow" alt="white arrow">
    </div>
</template>
<script setup>
import BlackArrow from '@/assets/imgs/BlackArrow.svg'
import RedArrow from '@/assets/imgs/RedArrow.svg'
import WhiteArrow from '@/assets/imgs/WhiteArrow.svg'

const props = defineProps({
    orientation:{
        type: String,
        default: 'Left'
    }
});
</script>
<style scoped>
.arrowsContainer{
    display: inline-flex;
    cursor: pointer;
    zoom: var(--arrow-scale, 1);   /* el padre controla el tamaño con esta variable */
    -webkit-tap-highlight-color: transparent;
}

.arrowsContainer img{
    flex-shrink: 0;                /* evita que flex las encoja y se descoloquen */
    display: block;
}

.arrowsLeft{
    transform: rotate(180deg);
}

.BlackArrow{
    z-index: 4;
    transition: all 0.2s ease-out;
}

.RedArrow{
    z-index: 3;
    margin-left: -80px;
    transition: all 0.2s ease-out;
}

.WhiteArrow{
    z-index: 2;
    margin-left: -80px;
    transition: all 0.2s ease-out;
}

/* El efecto hover solo en dispositivos con ratón (en móvil se quedaría "pegado") */
@media (hover: hover) {
    .arrowsContainer:hover .BlackArrow{
        transform: translateX(-40px);
    }

    .arrowsContainer:hover .WhiteArrow{
        transform: translateX(40px);
    }
}

/* En táctil, un pequeño feedback al pulsar */
@media (hover: none) {
    .arrowsContainer:active .BlackArrow{
        transform: translateX(-20px);
    }

    .arrowsContainer:active .WhiteArrow{
        transform: translateX(20px);
    }
}
</style>