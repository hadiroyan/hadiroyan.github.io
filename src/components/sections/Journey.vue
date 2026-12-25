<template>
    <section id="journey">
        <div class="wrap py-12 md:py-20">
            <h2 class="text-3xl md:text-4xl font-bold mb-10">Journey</h2>

            <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <h3 class="text-2xl font-bold mb-5">Experience</h3>
                    <div class="space-y-8">
                        <ExperienceCard v-for="experience in experiences" :key="experience.position"
                            :experience="experience" />
                    </div>
                </div>

                <div>
                    <h3 class="text-2xl font-bold mb-5">Research</h3>
                    <div class="space-y-8">
                        <PublicationCard v-for="publication in publications" :key="publication.link"
                            :publication="publication" />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { experiences, publications } from '../../data/journey';
import ExperienceCard from '../cards/ExperienceCard.vue';
import PublicationCard from '../cards/PublicationCard.vue';
</script>
