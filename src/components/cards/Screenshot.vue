<template>
    <figure>
        <div v-if="failed"
            class="aspect-16/10 rounded-xl border-2 border-dashed border-ink/25 flex items-center justify-center p-6 text-center text-slate">
            Screenshot coming soon
        </div>
        <img v-else :src="src" :alt="alt" width="1440" height="900" loading="lazy" @error="failed = true"
            class="aspect-16/10 w-full h-auto object-cover object-top rounded-xl bg-white" />
        <figcaption class="mt-3 text-slate">{{ caption }}</figcaption>
    </figure>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
    src: {
        type: String,
        required: true
    },
    alt: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        required: true
    }
});

const failed = ref(false)
</script>
