<template>
  <div class="mainContainer noselect">
    <div class="homeSchedule">
      <div class="profileContainer">
        <div class="profileImgWrapper">
          <img class="profileImg" src="@/assets/imgs/FrontSidePicture.svg" alt="Picture of the client">
        </div>
      </div>

      <div>
        <h1 class="titleHome title">Alejandro López Gasco Fernández</h1>
        <p class="subtitleHome title">Software Developer | Full-stack | Cybersecurity <span style="color: #f03b3c;">Red Hat</span></p>
        <div class="skillsHome">
          <img v-for="tech in techsSvg" :key="tech" :src="tech" alt="Technologies">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import FlutterSVG from '@/assets/imgs/Flutter.svg';
import JavaScriptSVG from '@/assets/imgs/JavaScript.svg';
import QuasarSVG from '@/assets/imgs/Quasar.svg';
import TailwindSVG from '@/assets/imgs/Tailwind.svg';
import VueSVG from '@/assets/imgs/Vue.svg';

const techsSvg = [TailwindSVG, VueSVG, QuasarSVG, JavaScriptSVG, FlutterSVG];

</script>
<style scoped>
.titleHome{
  width: 100%;;
}

@media (max-width: 1200px) {
  .homeSchedule {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 50px;
  }

  .profileContainer {
    width: 100%;
  }

  .profileImgWrapper {
    width: clamp(220px, 55vw, 450px);
  }

  .titleHome {
    text-align: center;
    font-size: 3rem;
  }
}

@media (max-width: 768px) {
  .profileImgWrapper {
    width: clamp(180px, 70vw, 350px);
  }

  .subtitleHome{
    text-align: center;
    font-size: 1rem;
  }

  .titleHome {
    font-size: clamp(2rem, 7vw, 3rem);
  }

  .skillsHome{
    margin-top: 50px;
  }
}
</style>