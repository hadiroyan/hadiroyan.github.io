<template>
    <article>
        <h4 lang="id" class="text-xl font-semibold mb-1">{{ publication.title }}</h4>
        <p class="text-slate mb-2">
            {{ publication.type }}, {{ publication.year }}.
            <span lang="id">{{ publication.journal }}</span> ({{ publication.accreditation }}).
            By {{ publication.authors }}.
        </p>
        <p class="mb-2">{{ publication.description }}</p>
        <p class="text-slate mb-3">{{ publication.keywords.join(', ') }}</p>
        <a :href="publication.link" target="_blank" rel="noopener noreferrer"
            class="inline-block py-1 font-semibold text-cobalt underline underline-offset-4 hover:text-ink">
            Read the paper
        </a>
    </article>
</template>

<script setup>
defineProps({
    publication: {
        type: Object,
        required: true
    }
});
</script>
