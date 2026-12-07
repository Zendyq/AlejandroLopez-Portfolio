<template>
    <div class="mainHeader" id="nav">
        <img class="logo" href="#nav" src="../../assets/imgs/Logo.svg" alt="Header logo">
        <nav class="navBar">
            <a class="title weight-700 link" v-for="route in routes" :key="route"  :href="route.hash">{{ route.name }}</a>
        </nav>
        <button class="burguerBtn" @click="isMenuOpen = !isMenuOpen" aria-label="Abrir menú">
            <img src="@/assets/imgs/NavIcon.svg" class="burguerIcon" alt="Icon navigation menu" />
        </button>
        <nav class="navBarMenu" :class="{open: isMenuOpen}">
            <router-link class="title weight-700 link" :to="route.path" v-for="route in routes" :key="route">{{ route.name }}</router-link>
        </nav>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import routes from '../../router/routes'
import { useRouter } from 'vue-router';

const isMenuOpen = ref(false);
const router = useRouter();
</script>