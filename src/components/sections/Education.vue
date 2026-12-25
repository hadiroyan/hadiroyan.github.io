<template>
    <section id="education">
        <div class="wrap py-12 md:py-20">
            <h2 class="text-3xl md:text-4xl font-bold mb-10">Education</h2>

            <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <div v-for="group in groups" :key="group.title">
                    <h3 class="text-2xl font-bold mb-5">{{ group.title }}</h3>
                    <div class="space-y-8">
                        <article v-for="item in group.items" :key="item.title">
                            <h4 class="text-xl font-semibold">{{ item.title }}</h4>
                            <p class="text-slate mb-2">
                                {{ item.badge }}, {{ item.school ?? item.provider }}<template v-if="item.year">, {{
                                    item.year }}</template>
                            </p>
                            <p class="mb-2">{{ item.description }}</p>
                            <p class="text-slate">{{ item.tags.join(', ') }}</p>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { educations, trainings } from '../../data/education';

const groups = [
    { title: 'Degrees and school', items: educations },
    { title: 'Training', items: trainings },
];
</script>
