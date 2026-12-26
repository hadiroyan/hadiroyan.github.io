<template>
    <section id="project" class="bg-mist">
        <div class="wrap py-12 md:py-20">
            <h2 class="text-3xl md:text-4xl font-bold mb-10">Projects</h2>

            <!-- RetailHub -->
            <article class="pb-12 grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-center">
                <div>
                    <h3 class="text-2xl font-bold">{{ retailhub.title }}</h3>
                    <p class="text-slate mb-4">In active development</p>
                    <p class="mb-4">{{ retailhub.description }}</p>
                    <p class="text-slate mb-4">{{ retailhub.tags.join(', ') }}</p>
                    <a :href="projectUrl(retailhub)" target="_blank" rel="noopener noreferrer" :class="linkClass">
                        {{ linkLabel(retailhub) }}<span class="sr-only"> for {{ retailhub.title }}</span>
                    </a>
                </div>
                <Screenshot v-bind="retailhub.screenshot" />
            </article>

            <!-- Other projects -->
            <div class="border-t-2 border-ink/10 pt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
                <article v-for="project in projects" :key="project.title">
                    <h3 class="text-xl font-bold mb-2">{{ project.title }}</h3>
                    <p class="mb-2">{{ project.description }}</p>
                    <p class="text-slate mb-2">{{ project.tags.join(', ') }}</p>
                    <a :href="projectUrl(project)" target="_blank" rel="noopener noreferrer" :class="linkClass">
                        {{ linkLabel(project) }}<span class="sr-only"> for {{ project.title }}</span>
                    </a>
                </article>
            </div>

            <div class="mt-12 border-t-2 border-ink/10 pt-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
                <div>
                    <h3 class="text-2xl font-bold mb-2">See more on Hadrolabs</h3>
                    <p>More projects, with screenshots, how they work and how to install them.</p>
                </div>
                <a v-if="hadrolabsUrl" :href="hadrolabsUrl" target="_blank" rel="noopener noreferrer"
                    class="rounded-lg bg-cobalt text-white font-semibold px-6 py-3 hover:bg-ink">Visit hadrolabs.id</a>
                <p v-else class="text-slate">hadrolabs.id, coming soon</p>
            </div>
        </div>
    </section>
</template>

<script setup>
import { hadrolabsUrl, projects, retailhub } from '../../data/projects';
import Screenshot from '../cards/Screenshot.vue';

const linkClass = 'inline-block py-1 font-semibold text-cobalt underline underline-offset-4 hover:text-ink';

const onHadrolabs = (project) => hadrolabsUrl && project.slug;
const projectUrl = (project) => onHadrolabs(project) ? `${hadrolabsUrl}/${project.slug}` : project.githubUrl;
const linkLabel = (project) => onHadrolabs(project) ? 'View details' : 'Source code';
</script>
