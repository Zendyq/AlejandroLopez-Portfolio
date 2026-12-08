<template>
  <div class="carousel" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
    <div class="carousel-track">
      <div
        v-for="(slide, index) in projects"
        :key="index"
        class="carousel-slide"
        :class="{
          active: index === currentIndex,
          prev: index === prevIndex,
          next: index === nextIndex
        }"
      >
      <Slide :data="slide"/>
      </div>
    </div>
    <Arrow orientation="Left" class="prevArrow" @click="prev"/>
    <Arrow orientation="Right" class="nextArrow" @click="next"/>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import Slide from './Slide.vue'
import Arrow from './Arrow.vue'
import { projects } from '@/data/projects'

const prevIndex = computed(() => (currentIndex.value - 1 + projects.length) % projects.length)
const nextIndex = computed(() => (currentIndex.value + 1) % projects.length)

const currentIndex = ref(0)

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % projects.length
}

const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + projects.length) % projects.length
}

let touchStartX = 0

const onTouchStart = (e) => {
  touchStartX = e.changedTouches[0].clientX
}

const onTouchEnd = (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX
  if (Math.abs(dx) > 50) dx < 0 ? next() : prev()
}

</script>
<style scoped>
.carousel {
  position: relative;
  width: 80%;
  margin: clamp(60px, 10vw, 150px) auto 0 auto;
  perspective: 1000px;
  overflow: visible;
}

/* Todas las slides en la misma celda: la altura la marca la más alta */
.carousel-track {
  display: grid;
  width: 100%;
}

.carousel-slide {
  grid-area: 1 / 1;
  justify-self: center;
  width: 70%;
  min-width: 0;
  opacity: 0.3;
  transform: scale(0.8) translateX(0) translateZ(-100px);
  z-index: 1;
  border-radius: 20px;
  transition: all 0.5s ease;
}

.carousel-slide.active {
  opacity: 1;
  transform: scale(1) translateX(0) translateZ(0);
  z-index: 3;
}

.carousel-slide.prev {
  transform: scale(0.8) translateX(-120%) translateZ(-50px);
  z-index: 2;
}

.carousel-slide.next {
  transform: scale(0.8) translateX(120%) translateZ(-50px);
  z-index: 2;
}

.prevArrow,
.nextArrow {
  position: absolute;
  top: 50%;
  translate: 0 -50%;        /* no choca con el transform: rotate de Arrow */
  z-index: 10;
  --arrow-scale: 1;
}

.prevArrow { left: 0; }
.nextArrow { right: 0; }

/* Pantallas medianas */
@media (max-width: 1024px) {
  .carousel { width: 90%; }
  .carousel-slide { width: 75%; }
  .prevArrow,
  .nextArrow { --arrow-scale: 0.75; }
}

/* Tablets y móviles: solo se ve la slide activa, flechas debajo */
@media (max-width: 768px) {
  .carousel {
    width: 100%;
    margin-bottom: 90px;          /* hueco para las flechas */
  }

  .carousel-slide { width: 100%; }

  .carousel-slide.prev,
  .carousel-slide.next,
  .carousel-slide:not(.active) {
    opacity: 0;
    pointer-events: none;
    transform: scale(0.9) translateX(0) translateZ(-50px);
  }

  .carousel-slide.active {
    opacity: 1;
    pointer-events: auto;
    transform: none;
  }

  .prevArrow,
  .nextArrow {
    top: auto;
    bottom: -200px;
    translate: none;
    --arrow-scale: 0.6;
  }

  .prevArrow { left: calc(40% - 200px); }
  .nextArrow { right: calc(40% - 200px); }
}

@media (max-width: 480px) {
  .prevArrow,
  .nextArrow { --arrow-scale: 0.5; }
}
</style>
