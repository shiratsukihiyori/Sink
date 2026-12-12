<template>
  <section class="py-10 md:py-12">
    <div class="flex flex-col items-center gap-6">
      <h2 class="text-center text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
        {{ $t('home.logos.title') }}
      </h2>
      <div class="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70 transition hover:opacity-100">
        <img
          class="h-9 w-auto dark:invert dark:hue-rotate-180 dark:brightness-125"
          alt="Cloudflare"
          src="@/assets/images/cloudflare.png"
        >
        <img
          class="h-9 w-auto dark:brightness-0 dark:invert"
          alt="Nuxt.js"
          src="@/assets/images/nuxtjs.png"
        >
      </div>
    </div>
  </section>
</template>
