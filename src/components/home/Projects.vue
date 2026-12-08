<template>
    <div class="mainContainer noselect projectsContainer">
        <h1 class="titleHome title projectsTitle">PROJECTS</h1>
        <Carrousel/>
    </div>
</template>
<script setup>
import Carrousel from '../general/Carrousel.vue';

</script>
<style scoped>
.projectsContainer {
  height: auto;
  box-sizing: border-box;
}

.projectsTitle {
  text-align: center;
  width: 100%;
  font-size: clamp(2.5rem, 5vw, 5rem);
}
</style>