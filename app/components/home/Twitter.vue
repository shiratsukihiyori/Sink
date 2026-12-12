<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import { XIcon } from 'vue3-simple-icons'

const { twitter } = useAppConfig()
</script>

<template>
  <div v-if="twitter" class="flex justify-start">
    <a
      :href="twitter"
      target="_blank"
      rel="noopener"
      title="X (Twitter)"
      class="group inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.6)] px-3 py-1.5 text-[0.75rem] font-medium text-[hsl(var(--muted-foreground))] backdrop-blur transition hover:border-[hsl(var(--primary)/0.4)] hover:text-[hsl(var(--foreground))]"
    >
      <XIcon class="h-3.5 w-3.5" />
      <span>{{ $t('home.twitter.follow') }}</span>
      <ArrowUpRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  </div>
</template>
