<template>
  <div class="mainContainer noselect">
    <h1 class="titleHome title aboutTitle">ABOUT ME</h1>
    <div class="aboutMeContainer">
      <div class="firstContainer">
        <p class="subtitleHome title aboutSubtitle">Hi! I´m Alex 😉 A software developer passionate about solving creative challenges with responsive with cross-platform tools, adaptable and critic</p>
        <div class="buttonsContainer">
          <CoolButtons label="Projects" @click="goTo('projects')"/>
          <CoolButtons label="Experience" @click="goTo('experience')" style="decorated"/>
        </div>
      </div>
      <div class="secondContainer">
        <img :src="BlackAndWhitePicture" width="50%" alt="black and white picture">
        <p class="subtitleHome title cite">- "Don't go to sleep without learning something new"</p>
      </div>
    </div>
    </div>
</template>

<script setup>
import BlackAndWhitePicture from '@/assets/imgs/BlackWhitePicture.svg';
import CoolButtons from '@/components/general/CoolButtons.vue';

const goTo = (anchor) => {
  document.getElementById(anchor)?.scrollIntoView({
    behavior: 'smooth'
  });
};
</script>

<style scoped>
.aboutMeContainer{
  display: flex;
  width: 100%;
  margin-top: 5%;
}

.firstContainer{
  flex: 3;
  max-height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.secondContainer{
  flex: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-height: fit-content;
}

.aboutTitle{
  width: 100%;
  text-align: center;
}

.aboutSubtitle{
  width: 100%;
}

.cite{
  width: 75%;
  text-align: center;
}

.buttonsContainer{
  display: flex;
  gap: 15%;
  width: 100%;
  margin-top: 15%;
}

@media (max-width: 1200px) {
  .aboutMeContainer{
    flex-direction: column;
    align-items: center;
    gap: 50px;
  }

  .buttonsContainer{
    justify-content: center;
  }

  .firstContainer{
    width: 100%;
  }

  .aboutSubtitle{
    text-align: center;
  }

  .secondContainer{
    width: 100%;
  }
}

@media (max-width: 670px) {
  .buttonsContainer{
    flex-direction: column;
    gap: 40px;
    justify-content: center;
    align-items: center;
  }

  .secondContainer > img{
    width: 80%;
  }

}

</style>