<template>
    <footer class="on-ink bg-ink text-white">
        <div class="wrap py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Muhammad Hadi Royan Firdaus</p>
            <div class="flex flex-wrap gap-x-6">
                <a v-for="link in links" :key="link.href" :href="link.href" target="_blank" rel="noopener noreferrer"
                    class="py-1.5 underline underline-offset-4 hover:no-underline">
                    {{ link.label }}
                </a>
            </div>
        </div>
    </footer>
</template>

<script setup>
const links = [
    { href: 'https://github.com/hadiroyan', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/hadi-royan', label: 'LinkedIn' },
    { href: 'https://www.instagram.com/hadiroyan3/', label: 'Instagram' },
]
</script>
