<template>
    <article>
        <h4 class="text-xl font-semibold">{{ experience.position }}</h4>
        <p class="text-slate mb-2">
            {{ experience.type }} at {{ experience.company }}<template v-if="experience.client">, assigned to {{
                experience.client }}</template>, {{ experience.period }}
        </p>
        <p class="mb-2">{{ experience.description }}</p>
        <p class="text-slate">{{ experience.technologies.join(', ') }}</p>
    </article>
</template>

<script setup>
defineProps({
    experience: {
        type: Object,
        required: true
    }
});
</script>
