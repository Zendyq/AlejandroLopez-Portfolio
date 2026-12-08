<template>
    <div class="mainHeader" id="nav">
        <div class="container">
            <img class="logo" href="#nav" src="../../assets/imgs/Logo.svg" alt="Header logo">
            <nav class="navBar">
                <a class="title weight-700 link" v-for="route in routes" :key="route.hash" :href="route.hash">{{ route.name }}</a>
            </nav>
        </div>

        <button ref="burgerBtnRef" class="burguerBtn" @click="isMenuOpen = !isMenuOpen" aria-label="Abrir menú">
            <img src="@/assets/imgs/NavIcon.svg" class="burguerIcon" alt="Icon navigation menu" />
        </button>

        <nav ref="navMenuRef" class="navBarMenu" :class="{ open: isMenuOpen }">
            <a 
              class="title weight-700 link" 
              v-for="route in routes" 
              :href="route.hash" 
              :key="route.hash"
              @click="isMenuOpen = false"
            >
              {{ route.name }}
            </a>
        </nav>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import routes from '../../router/routes';
import { useRouter } from 'vue-router';

const isMenuOpen = ref(false);
const navMenuRef = ref(null);
const burgerBtnRef = ref(null);
const router = useRouter();

const handleClickOutside = (event) => {
    if (!isMenuOpen.value) return;

    const clickedInsideMenu = navMenuRef.value?.contains(event.target);
    const clickedBurgerBtn = burgerBtnRef.value?.contains(event.target);

    if (!clickedInsideMenu && !clickedBurgerBtn) {
        isMenuOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});
</script>
