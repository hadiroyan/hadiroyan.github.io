<template>
    <header class="sticky top-0 bg-white border-b border-mist z-50" @keydown.esc="closeWithEscape">
        <nav aria-label="Main" class="wrap flex items-center justify-between h-16">
            <a href="#home" class="font-bold text-xl hover:text-cobalt" @click="closeMobileMenu">
                Hadi Royan
            </a>

            <!-- Mobile navigation button -->
            <button ref="menuToggle" type="button" @click="toggleMobileMenu" :aria-expanded="isMobileMenuOpen"
                aria-controls="mobile-menu" aria-label="Menu" class="md:hidden p-2.5 -mr-2.5 rounded-md hover:bg-mist">
                <img :src="isMobileMenuOpen ? closeButton : menuButton" alt="" width="24" height="24">
            </button>

            <!-- Desktop navigation -->
            <div class="hidden md:flex gap-6">
                <a v-for="item in menuItems" :key="item.href" :href="item.href"
                    class="py-2 underline-offset-8 decoration-2 hover:text-cobalt hover:underline">
                    {{ item.label }}
                </a>
            </div>

            <!-- Mobile Menu - Floating dropdown -->
            <div v-show="isMobileMenuOpen" id="mobile-menu"
                class="md:hidden absolute top-full inset-x-0 bg-white border-b border-mist shadow-lg px-6 py-3">
                <a v-for="item in menuItems" :key="item.href" :href="item.href" @click="closeMobileMenu"
                    class="block py-2.5 font-semibold hover:text-cobalt">
                    {{ item.label }}
                </a>
            </div>
        </nav>
    </header>
</template>

<script setup>
import { ref } from 'vue'
import menuButton from '../../assets/icons/menu_24dp-black.svg'
import closeButton from '../../assets/icons/close_24dp-black.svg'

const isMobileMenuOpen = ref(false)
const menuToggle = ref(null)

const menuItems = [
    { href: '#project', label: 'Projects' },
    { href: '#journey', label: 'Journey' },
    { href: '#skills', label: 'Skills' },
    { href: '#education', label: 'Education' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
]

const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
    isMobileMenuOpen.value = false
}

const closeWithEscape = () => {
    if (!isMobileMenuOpen.value) return
    closeMobileMenu()
    menuToggle.value.focus()
}
</script>
