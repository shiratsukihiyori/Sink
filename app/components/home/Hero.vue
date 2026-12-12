<script setup>
import { AreaChart, ArrowDown, Check, Copy } from 'lucide-vue-next'
import { GitHubIcon } from 'vue3-simple-icons'

const { title, description, github } = useAppConfig()

const highlights = ['301 / 302', 'Edge analytics', 'AI slug', 'Link expiry', 'QR code']
</script>

<template>
  <section class="sink-aurora">
    <div
      class="grid items-center gap-12 pb-4 pt-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:pb-10 lg:pt-12"
    >
      <div class="min-w-0 max-w-xl">
        <span class="sink-eyebrow">
          <span class="sink-eyebrow__dot" />
          Serverless · Runs on Cloudflare
        </span>

        <h1
          class="mt-6 text-[2.85rem] leading-[1.04] tracking-[-0.032em] sm:text-[3.6rem] lg:text-[4.15rem]"
        >
          {{ title }}
        </h1>

        <p class="mt-5 max-w-lg text-[0.975rem] leading-[1.75] text-[hsl(var(--muted-foreground))] sm:text-base">
          {{ description }}
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <HomeLink
            href="/dashboard"
            size="lg"
            rel="noopener"
            class="w-full sm:w-auto"
          >
            <AreaChart class="h-[18px] w-[18px]" />
            {{ $t('dashboard.title') }}
          </HomeLink>
          <HomeLink
            size="lg"
            type="outline"
            rel="noopener"
            :href="github"
            title="GitHub"
            class="w-full sm:w-auto"
            target="_blank"
          >
            <GitHubIcon class="h-[18px] w-[18px]" />
            GitHub
          </HomeLink>
        </div>

        <ul
          class="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem] text-[hsl(var(--muted-foreground))]"
        >
          <li
            v-for="item in highlights"
            :key="item"
            class="flex items-center gap-1.5"
          >
            <Check class="h-3.5 w-3.5 text-[hsl(var(--primary))]" />
            {{ item }}
          </li>
        </ul>
      </div>

      <div class="sink-demo min-w-0">
        <div class="flex items-center justify-between gap-3 pb-4">
          <span class="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[hsl(var(--muted-foreground))]">
            Shorten
          </span>
          <span class="sink-demo__tag">
            <span class="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" />
            live
          </span>
        </div>

        <div class="sink-demo__line">
          <span class="truncate">https://example.com/2026/12/notes/very-long-article-headline</span>
        </div>

        <div class="flex justify-center py-3 text-[hsl(var(--muted-foreground))]">
          <ArrowDown class="h-4 w-4" />
        </div>

        <div class="sink-demo__line sink-demo__line--out">
          <span class="truncate">
            <span class="text-[hsl(var(--muted-foreground))]">hiyori.xx.kg/</span>
            <span class="font-semibold text-[hsl(var(--primary))]">x7k2p9</span>
          </span>
          <Copy class="ml-auto h-3.5 w-3.5 shrink-0 text-[hsl(var(--muted-foreground))]" />
        </div>

        <div class="mt-5 grid grid-cols-3 gap-2">
          <div class="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.5)] px-3 py-2.5">
            <div class="text-[1.05rem] font-semibold tabular-nums">1 284</div>
            <div class="mt-0.5 text-[0.6875rem] uppercase tracking-[0.08em] text-[hsl(var(--muted-foreground))]">
              Clicks
            </div>
          </div>
          <div class="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.5)] px-3 py-2.5">
            <div class="text-[1.05rem] font-semibold tabular-nums">62</div>
            <div class="mt-0.5 text-[0.6875rem] uppercase tracking-[0.08em] text-[hsl(var(--muted-foreground))]">
              Countries
            </div>
          </div>
          <div class="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.5)] px-3 py-2.5">
            <div class="text-[1.05rem] font-semibold tabular-nums">0 ms</div>
            <div class="mt-0.5 text-[0.6875rem] uppercase tracking-[0.08em] text-[hsl(var(--muted-foreground))]">
              Cold start
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
