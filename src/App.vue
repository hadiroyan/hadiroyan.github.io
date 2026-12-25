<script setup>
import Header from './components/layout/Header.vue';
import Footer from './components/layout/Footer.vue';
import About from './components/sections/About.vue';
import Hero from './components/sections/Hero.vue';
import Skills from './components/sections/Skills.vue';
import Education from './components/sections/Education.vue';
import Journey from './components/sections/Journey.vue';
import Project from './components/sections/Project.vue';
import Contact from './components/sections/Contact.vue';

</script>

<template>
  <div class="bg-white text-base text-ink font-sans">
    <a href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:px-4 focus:py-2">
      Skip to content
    </a>
    <Header />
    <main id="main" tabindex="-1" class="outline-none">
      <Hero />
      <Project />
      <Journey />
      <Skills />
      <Education />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
</template>
