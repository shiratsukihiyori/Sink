<script setup>
import { GitHubIcon } from 'vue3-simple-icons'
import { Moon, Sun } from 'lucide-vue-next'

const showMenu = ref(false)
const { title, github } = useAppConfig()
const colorMode = useColorMode()
const route = useRoute()
const showNav = computed(() => route.path === '/')

const links = [
  { to: '/dashboard/links', label: 'nav.links' },
  { to: '/dashboard/analysis', label: 'nav.analysis' },
  { to: '/dashboard/realtime', label: 'nav.realtime' },
]

const isDark = computed(() => colorMode.value === 'dark')

function toggleMode() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-[hsl(var(--border)/0.75)] bg-[hsl(var(--background)/0.72)] backdrop-blur-xl"
  >
    <div class="container flex h-[66px] items-center gap-3">
      <a
        href="/"
        :title="title"
        class="group flex items-center gap-2.5"
      >
        <img
          src="/sink.png"
          :alt="title"
          class="h-7 w-7 rounded-[9px] ring-1 ring-[hsl(var(--border))] transition group-hover:ring-[hsl(var(--primary)/0.5)]"
        >
        <span class="flex flex-col leading-none">
          <span class="text-[0.9375rem] font-bold tracking-[-0.02em]">{{ title }}</span>
          <span
            class="mt-1 hidden text-[0.5625rem] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))] sm:block"
          >Link Studio</span>
        </span>
      </a>

      <nav v-if="showNav" class="ml-5 hidden items-center gap-1 md:flex">
        <a
          v-for="link in links"
          :key="link.to"
          :href="link.to"
          class="rounded-full px-3 py-1.5 text-[0.8125rem] font-medium text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
        >
          {{ $t(link.label) }}
        </a>
      </nav>

      <div class="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))] min-[1280px]:hidden"
          :aria-label="$t('theme.toggle')"
          @click="toggleMode"
        >
          <Moon v-if="isDark" class="h-4 w-4" />
          <Sun v-else class="h-4 w-4" />
        </button>


        <ClientOnly>
          <div class="hidden sm:block">
            <SwitchLanguage />
          </div>
        </ClientOnly>

        <a
          :href="github"
          target="_blank"
          rel="noopener"
          title="GitHub"
          class="hidden h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] transition hover:border-[hsl(var(--primary)/0.4)] hover:text-[hsl(var(--foreground))] sm:inline-flex"
        >
          <GitHubIcon class="h-4 w-4" />
        </a>

        <a
          href="/dashboard"
          class="rounded-full bg-[hsl(var(--primary))] px-4 py-2 text-[0.8125rem] font-semibold text-[hsl(var(--primary-foreground))] shadow-[0_10px_26px_-14px_hsl(var(--primary)/0.9)] transition hover:brightness-[1.06]"
        >
          {{ $t('dashboard.title') }}
        </a>

        <button
          type="button"
          class="ml-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--accent))] md:hidden"
          aria-label="Menu"
          @click="showMenu = !showMenu"
        >
          <svg
            v-if="!showMenu"
            viewBox="0 0 24 24"
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-show="showMenu"
      class="border-t border-[hsl(var(--border))] bg-[hsl(var(--background)/0.96)] backdrop-blur-xl md:hidden"
    >
      <nav class="container flex flex-col py-2">
        <a
          v-for="link in links"
          :key="link.to"
          :href="link.to"
          class="rounded-xl px-3 py-2.5 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
          @click="showMenu = false"
        >
          {{ $t(link.label) }}
        </a>
        <a
          :href="github"
          target="_blank"
          rel="noopener"
          class="rounded-xl px-3 py-2.5 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
        >
          GitHub
        </a>
        <div class="flex items-center gap-2 px-3 py-2 sm:hidden">
          <span class="text-sm font-medium text-[hsl(var(--muted-foreground))]">{{ $t('common.i18n') }}</span>
          <div class="ml-auto">
            <ClientOnly>
              <SwitchLanguage />
            </ClientOnly>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<style>
/* 吊绳：宽屏时挂在正文左侧留白里，窄屏交给顶栏的深浅色按钮 */
@media (max-width: 1279.98px) {
  .sink-cord { display: none !important; }
}
@media (min-width: 1280px) {
  .sink-cord { --hy-cord-left: 20px; --hy-cord-top: 10px; }
}
</style>
