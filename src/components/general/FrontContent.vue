<template>
    <div class="frontContent">
        <h2 class="titleHome title frontTitle">TECHNOLOGIES</h2>
        <img class="frontImages svg1" :src="FrontSVG1" alt="Front svg 1">
        <img class="frontImages svg2" :src="FrontSVG2" alt="Front svg 2">
        <img class="frontImages svg3" :src="FrontSVG3" alt="Front svg 3">
        <img class="frontImages svg4" :src="FrontSVG4" alt="Front svg 4">
        <div class="content">
            <div class="webContent">
                <div class="header">
                    <img :src="FrontIcon" alt="web icon">
                    <h3 class="miniTitle">Frontend</h3>
                </div>
                <SkillLine color="white"/>
                <div class="skills">
                    <Skill v-for="skill in data.front" :key="skill" :data="skill"/>
                </div>
            </div>

            <div class="desktopContent">
                <div class="header">
                    <img :src="BackIcon" alt="web icon">
                    <h3 class="miniTitle">Backend</h3>
                </div>
                <SkillLine color="white"/>
                <div class="skills">
                    <Skill v-for="skill in data.back" :key="skill" :data="skill"/>
                </div>
            </div>

            <div class="desktopContent">
                <div class="header">
                    <img :src="desktopIcon" alt="web icon">
                    <h3 class="miniTitle">Mobile</h3>
                </div>
                <SkillLine color="white"/>
                <div class="skills">
                    <Skill v-for="skill in data.mobile" :key="skill" :data="skill"/>
                </div>
            </div>

            <div class="desktopContent">
                <div class="header">
                    <img :src="CyberIcon" alt="web icon">
                    <h3 class="miniTitle">Cybersecurity</h3>
                </div>
                <SkillLine color="white"/>
                <div class="skills">
                    <Skill v-for="skill in data.cybersecurity" :key="skill" :data="skill"/>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup> 
import FrontIcon from '@/assets/icons/frontIcon.svg'
import BackIcon from '@/assets/icons/backIcon.svg'
import CyberIcon from '@/assets/icons/cyberIcon.svg'
import WebIcon from '@/assets/icons/webIcon.svg'
import DesktopIcon from '@/assets/icons/desktopIcon.svg'
import desktopIcon from '@/assets/icons/mobileIcon.svg'
import FrontSVG1 from '@/assets/imgs/FrontSVG1.svg'
import FrontSVG2 from '@/assets/imgs/FrontSVG2.svg'
import FrontSVG3 from '@/assets/imgs/FrontSVG3.svg'
import FrontSVG4 from '@/assets/imgs/FrontSVG4.svg'
import Skill from './Skill.vue'
import SkillLine from './SkillLine.vue'

const props = defineProps({
    data:{
        type: Object,
        required: true
    }
});

</script>
<style scoped>

.frontContent{
    position: relative;
    background: #d24b4b;
    max-width: 1024px;
    border-radius: 20px;
    padding: 40px 60px;
}

.frontTitle{
    font-size: 125px;
    width: 100%;
    text-align: center;
    margin: 0;
}

.content {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(2, auto);
    grid-auto-flow: column;   /* columna 1: Frontend + Backend, columna 2: Mobile + Cybersecurity */
    column-gap: 40px;
    row-gap: 20px;
    width: 100%;
    margin-top: 10px;
}

.webContent,
.desktopContent {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
}

.header{
    display: flex;
    gap: 10px;
    padding-left: 15px;
}

.miniTitle{
    font-family: 'DM Sans', sans-serif;
    font-optical-sizing: auto;
    font-style: normal;
    font-size: xx-large;
    margin: 0;
    color: white;
}

.skills{
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: -15px;
}

.frontImages{
    position: absolute;
}

.svg1{
    top: 140px;
    left: 80px;
}

.svg2{
    top: 20px;
    left: 40px;
}

.svg3{
    top: 160px;
    right: 120px;
}

.svg4{
    top: 40px;
    right: 40px;
}

/* Evita que el contenido sobresalga */
.frontContent {
    width: 100%;
    box-sizing: border-box;
}

.content,
.container1,
.container2,
.webContent,
.desktopContent {
    min-width: 0;
}

/* Pantallas medianas */
@media (max-width: 1024px) {
    .frontContent {
        padding: 35px 40px;
    }

    .frontTitle {
        font-size: clamp(65px, 10vw, 100px);
    }

    .content { column-gap: 25px; }

    .miniTitle {
        font-size: clamp(22px, 2.8vw, 30px);
    }

    .frontImages {
        max-width: 75px;
        height: auto;
    }

    .svg1 {
        left: 6%;
    }

    .svg3 {
        right: 9%;
    }
}

/* Tablets */
@media (max-width: 768px) {
    .frontContent {
        padding: 30px 25px;
    }

    .frontTitle {
        font-size: clamp(48px, 9vw, 75px);
    }

    .content { column-gap: 18px; row-gap: 15px; }

    .container1,
    .container2 {
        gap: 15px;
    }

    .webContent,
    .desktopContent {
        margin-top: 20px;
    }

    .header {
        padding-left: 5px;
        gap: 7px;
    }

    .miniTitle {
        font-size: clamp(18px, 3vw, 24px);
    }

    .frontImages {
        max-width: 55px;
    }

    .svg1 {
        top: 110px;
    }

    .svg3 {
        top: 130px;
    }
}

/* Móviles */
@media (max-width: 550px) {
    .frontContent {
        padding: 25px 20px;
        border-radius: 15px;
    }

    .frontTitle {
        font-size: clamp(35px, 9vw, 48px);
    }

    .content {
        grid-template-columns: 1fr;
        grid-template-rows: none;
        grid-auto-flow: row;   /* una sola columna en móvil */
        row-gap: 5px;
    }

    .container1,
    .container2 {
        gap: 5px;
    }

    .webContent,
    .desktopContent {
        margin-top: 20px;
    }

    .header {
        padding-left: 5px;
    }

    .miniTitle {
        font-size: 23px;
    }

    .frontImages {
        display: none;
    }
}

/* Móviles pequeños */
@media (max-width: 380px) {
    .frontContent {
        padding: 20px 14px;
    }

    .frontTitle {
        font-size: 34px;
    }

    .miniTitle {
        font-size: 20px;
    }
}

</style>