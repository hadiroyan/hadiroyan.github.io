<template>
    <section id="skills" class="bg-mist">
        <div class="wrap py-12 md:py-20 grid gap-8 lg:grid-cols-[1fr_2fr]">
            <h2 class="text-3xl md:text-4xl font-bold">Skills</h2>

            <dl class="space-y-5">
                <div v-for="group in [...skills, { name: 'Tools', skills: tools }]" :key="group.name"
                    class="sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6">
                    <dt class="font-semibold">{{ group.name }}</dt>
                    <dd class="text-slate">{{ group.skills.join(', ') }}</dd>
                </div>
            </dl>
        </div>
    </section>
</template>

<script setup>
import { skills, tools } from '../../data/skills';
</script>
