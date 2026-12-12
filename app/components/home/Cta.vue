<template>
  <section class="py-10 md:py-16">
    <div
      class="sink-card overflow-hidden px-6 py-12 text-center sm:px-12 md:px-16 md:py-16"
    >
      <div class="mx-auto max-w-2xl">
        <h2 class="text-[1.9rem] leading-[1.15] sm:text-[2.4rem]">
          {{ $t('home.cta.title') }}
        </h2>
        <p class="mt-4 text-[0.95rem] leading-relaxed text-[hsl(var(--muted-foreground))] sm:text-base">
          {{ $t('home.cta.description') }}
        </p>
        <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <HomeLink
            href="/dashboard"
            size="lg"
            class="w-full sm:w-auto"
          >
            {{ $t('dashboard.title') }}
          </HomeLink>
          <HomeLink
            href="https://github.com/ccbikai/sink?tab=readme-ov-file#%EF%B8%8F-deployment"
            type="outline"
            size="lg"
            target="_blank"
            rel="noopener"
            :title="$t('home.cta.button')"
            class="w-full sm:w-auto"
          >
            {{ $t('home.cta.button') }}
          </HomeLink>
        </div>
      </div>
    </div>
  </section>
</template>
