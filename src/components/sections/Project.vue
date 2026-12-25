<template>
    <section id="project" class="bg-mist">
        <div class="wrap py-12 md:py-20">
            <h2 class="text-3xl md:text-4xl font-bold mb-10">Projects</h2>

            <!-- RetailHub -->
            <article class="pb-12 md:pb-16">
                <div class="grid gap-x-16 gap-y-4 lg:grid-cols-2 mb-10">
                    <div>
                        <h3 class="text-2xl font-bold">{{ retailhub.title }}</h3>
                        <p class="text-slate mb-4">In active development</p>
                        <p class="mb-4">{{ retailhub.description }}</p>
                        <p class="text-slate mb-4">{{ retailhub.tags.join(', ') }}</p>
                        <a :href="retailhub.githubUrl" target="_blank" rel="noopener noreferrer" :class="linkClass">
                            Source code<span class="sr-only"> for {{ retailhub.title }}</span>
                        </a>
                    </div>
                    <ul class="list-disc pl-5 space-y-2 lg:pt-18">
                        <li v-for="point in retailhub.points" :key="point">{{ point }}</li>
                    </ul>
                </div>
                <div class="grid gap-8 md:grid-cols-2">
                    <Screenshot v-for="screenshot in retailhub.screenshots" :key="screenshot.src" v-bind="screenshot" />
                </div>
            </article>

            <!-- Planet Explorer -->
            <article class="border-t-2 border-ink/10 py-12 md:py-16 grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-center">
                <div class="grid grid-cols-2 gap-4 order-last lg:order-none">
                    <img v-for="image in planetExplorer.images" :key="image.src" :src="image.src" :alt="image.alt"
                        width="640" height="732" loading="lazy" class="w-full h-auto rounded-xl" />
                </div>
                <div>
                    <h3 class="text-2xl font-bold mb-4">{{ planetExplorer.title }}</h3>
                    <p class="mb-6">{{ planetExplorer.description }}</p>
                    <p class="text-slate mb-4">{{ planetExplorer.tags.join(', ') }}</p>
                    <a :href="planetExplorer.githubUrl" target="_blank" rel="noopener noreferrer" :class="linkClass">
                        Source code<span class="sr-only"> for {{ planetExplorer.title }}</span>
                    </a>
                </div>
            </article>

            <!-- Other projects -->
            <article v-for="project in projects" :key="project.title"
                class="border-t-2 border-ink/10 py-8 last:pb-0 grid gap-6 md:grid-cols-2 md:gap-12">
                <div>
                    <h3 class="text-2xl font-bold mb-2">{{ project.title }}</h3>
                    <p class="mb-3">{{ project.description }}</p>
                    <p class="text-slate mb-3">{{ project.tags.join(', ') }}</p>
                    <a :href="project.githubUrl" target="_blank" rel="noopener noreferrer" :class="linkClass">
                        Source code<span class="sr-only"> for {{ project.title }}</span>
                    </a>
                </div>
                <ol class="self-center" :aria-label="`How ${project.title} works`">
                    <li v-for="step in project.steps" :key="step"
                        class="relative pl-7 pb-3 last:pb-0 before:absolute before:left-0 before:top-2 before:size-3 before:rounded-full before:bg-cobalt after:absolute after:left-[5px] after:top-5 after:-bottom-2 after:w-0.5 after:bg-cobalt/30 last:after:hidden">
                        {{ step }}
                    </li>
                </ol>
            </article>
        </div>
    </section>
</template>

<script setup>
import { planetExplorer, projects, retailhub } from '../../data/projects';
import Screenshot from '../cards/Screenshot.vue';

const linkClass = 'inline-block py-1 font-semibold text-cobalt underline underline-offset-4 hover:text-ink';
</script>
