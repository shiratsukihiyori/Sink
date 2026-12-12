<script setup>
import { AreaChart, Hourglass, Link, Paintbrush, ServerOff, Sparkles } from 'lucide-vue-next'

const { t } = useI18n()
const features = computed(() => [
  {
    title: t('home.features.url_shortening.title'),
    description: t('home.features.url_shortening.description'),
    icon: Link,
  },
  {
    title: t('home.features.analytics.title'),
    description: t('home.features.analytics.description'),
    icon: AreaChart,
  },
  {
    title: t('home.features.serverless.title'),
    description: t('home.features.serverless.description'),
    icon: ServerOff,
  },
  {
    title: t('home.features.customizable_slug.title'),
    description: t('home.features.customizable_slug.description'),
    icon: Paintbrush,
  },
  {
    title: t('home.features.ai_slug.title'),
    description: t('home.features.ai_slug.description'),
    icon: Sparkles,
  },
  {
    title: t('home.features.link_expiration.title'),
    description: t('home.features.link_expiration.description'),
    icon: Hourglass,
  },
])
</script>

<template>
  <section class="py-14 md:py-20">
    <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div class="max-w-2xl">
        <h2 class="text-[1.85rem] sm:text-[2.15rem]">
          {{ $t('home.features.title') }}
        </h2>
        <p class="mt-3 text-[0.95rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
          {{ $t('home.features.subtitle') }}
        </p>
      </div>
      <span
        class="hidden shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[hsl(var(--muted-foreground))] md:block"
      >
        {{ String(features.length).padStart(2, '0') }} modules
      </span>
    </div>

    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(item, i) in features"
        :key="item.title"
        class="sink-card group p-6"
      >
        <div class="flex items-start justify-between">
          <span class="sink-icon-tile">
            <component
              :is="item.icon"
              class="h-[18px] w-[18px]"
            />
          </span>
          <span
            class="font-mono text-[0.6875rem] tabular-nums text-[hsl(var(--muted-foreground)/0.7)]"
          >
            {{ String(i + 1).padStart(2, '0') }}
          </span>
        </div>
        <h3 class="mt-5 text-[1.0625rem] font-semibold tracking-[-0.01em]">
          {{ item.title }}
        </h3>
        <p class="mt-2 text-[0.875rem] leading-[1.7] text-[hsl(var(--muted-foreground))]">
          {{ item.description }}
        </p>
      </article>
    </div>
  </section>
</template>
