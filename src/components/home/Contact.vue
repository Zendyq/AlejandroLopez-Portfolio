<template>
    <div class="mainContainer noselect contactContainer">
        <h1 class="titleHome title contactTitle">CONTACT</h1>
        <img class="arrows arrow1" :src="Arrow1" alt="arrow 1">
        <img class="arrows arrow2" :src="Arrow2" alt="arrow 2">
        <img class="arrows arrow3" :src="Arrow3" alt="arrow 3">
        <div class="contactComps">
            <ContactComponent v-for="info in contacts" :key="info" :data="info"/>
        </div>
    </div>
</template>
<script setup>
import Arrow1 from '@/assets/imgs/Arrow1.svg'
import Arrow2 from '@/assets/imgs/Arrow2.svg'
import Arrow3 from '@/assets/imgs/Arrow3.svg'
import ContactComponent from '../general/ContactComponent.vue';
import { contacts } from '@/data/contact';

</script>
<style scoped>
.contactContainer{
    position: relative;
    padding-bottom: 50px;
    box-sizing: border-box;
    overflow: hidden;
    container-type: inline-size;   /* permite usar cqw = % del ancho de esta sección */
}

.contactTitle{
    width: 100%;
    text-align: center;
    margin-bottom: 150px;
}

/* Las flechas escalan con el ancho de la sección.
   846px / 1645px (ancho de tu captura) ≈ 51cqw */
.arrows{
    position: absolute;
    top: 0;
    width: 51cqw;
    height: auto;
    pointer-events: none;
}

.arrow1{ left: 10%; }
.arrow2{ left: 28%; }
.arrow3{ right: 10%; }

.contactComps{
    display: flex;
    flex-wrap: nowrap;             /* siempre en fila mientras se muestran las flechas */
    gap: clamp(20px, 3cqw, 50px);
    justify-content: space-around;
    align-items: stretch;
    width: 100%;
    margin-top: 21cqw;             /* 350px / 1645px: el espacio de las flechas escala igual */
}

/* Punto "insostenible": las tarjetas ya no caben en fila.
   Se quitan las flechas y las tarjetas pasan a columna */
@media (max-width: 900px) {
    .arrows {
        display: none;
    }

    .contactTitle {
        margin-bottom: 40px;
    }

    .contactComps {
        flex-direction: column;
        align-items: center;
        gap: 30px;
        margin-top: 0;
    }
}

@media (max-width: 550px) {
    .contactContainer {
        padding-bottom: 35px;
    }

    .contactComps {
        gap: 25px;
    }
}
</style>