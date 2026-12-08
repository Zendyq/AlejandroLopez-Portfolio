<template>
    <div class="slideContainer">
        <div class="video">
            <video v-if="data.video" :src="data.video" @click="data.link ? navigateToProject(data.link) : null"
            autoplay
            muted
            loop
            playsinline>
            </video>
            <img class="proyectImage" v-else :src="data.image" alt="Project Image" />
        </div>
        <div class="content">
            <h1 class="title titleContent"> {{data.title}}</h1>
            <hr class="divider">
            <p class="text">{{data.description}}</p>
            <div class="techs">
                <img width="75px" v-for="tech in data.techs" :key="tech" :src="tech" alt="Technologies">
            </div>
        </div>
    </div>
</template>
<script setup>
const props = defineProps({
    data:{
        required: true,
        type: Object
    }
});

function navigateToProject(link){
    window.open(link, '_blank');
}

</script>
<style scoped>
.slideContainer {
    width: 100%;
    height: 100%;                  /* ocupa lo que mida la celda del grid */
    min-height: 500px;
    box-sizing: border-box;
    background: #d24b4b;
    border-radius: 20px;
    padding: clamp(15px, 3vw, 35px);
    display: flex;
    gap: 5%;
}

.video {
  flex: 2;
  min-width: 0;
  border-radius: 20px;
  overflow: hidden;
  background: black;
  cursor: pointer;
}

.video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.video:hover video {
  transform: scale(1.205);
}

.proyectImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.proyectImage:hover {
  transform: scale(1.205);
}

.content {
    flex: 3;
    min-width: 0;
    display: flex;
    flex-direction: column;
}

.titleContent {
    color: white;
    font-size: clamp(1.6rem, 4vw, 4rem);
    text-align: center;
    margin: 0;
    overflow-wrap: anywhere;
}

.divider {
    background: black;
    width: 100%;
    height: 7px;
    border-radius: 20px;
    border: none;
}

p {
    color: white;
    white-space: pre-line;
    font-size: clamp(0.9rem, 1.5vw, 1.1rem);
}

.techs {
    background: #aaaaaa;
    width: 100%;
    box-sizing: border-box;
    min-height: 100px;
    padding: 10px;
    border-radius: 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-around;
    gap: 10px;
    margin-top: auto;
}

.techs img {
    width: clamp(40px, 5vw, 75px);   /* sustituye al width="75px" del template */
    height: auto;
}

/* Tablets y móviles: contenido en vertical */
@media (max-width: 768px) {
    .slideContainer {
        flex-direction: column;
        min-height: 0;
        gap: 15px;
        border-radius: 15px;
    }

    .video {
        flex: none;
        width: 100%;
        aspect-ratio: 16 / 9;
    }

    .content {
        flex: none;
    }

    .techs {
        margin-top: 10px;
        min-height: 70px;
    }
}
</style>