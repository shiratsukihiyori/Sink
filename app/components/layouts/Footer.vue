<script setup>
import { BloggerIcon, GitHubIcon, GmailIcon, MastodonIcon, TelegramIcon, XIcon } from 'vue3-simple-icons'

const { title, email, telegram, blog, twitter, mastodon, github } = useAppConfig()

const socials = computed(() => [
  { key: 'email', href: email ? `mailto:${email}` : '', icon: GmailIcon, label: 'layouts.footer.social.email' },
  { key: 'telegram', href: telegram, icon: TelegramIcon, label: 'layouts.footer.social.telegram' },
  { key: 'blog', href: blog, icon: BloggerIcon, label: 'layouts.footer.social.blog' },
  { key: 'twitter', href: twitter, icon: XIcon, label: 'layouts.footer.social.twitter' },
  { key: 'mastodon', href: mastodon, icon: MastodonIcon, label: 'layouts.footer.social.mastodon' },
  { key: 'github', href: github, icon: GitHubIcon, label: 'layouts.footer.social.github' },
].filter(item => !!item.href))
</script>

<template>
  <footer class="mt-auto border-t border-[hsl(var(--border))] bg-[hsl(var(--background)/0.55)]">
    <div class="container flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-col gap-2">
        <a
          href="/"
          class="w-fit text-[1.05rem] font-bold tracking-[-0.02em] text-[hsl(var(--foreground))] select-none"
          :title="title"
        >{{ title }}</a>
        <p class="text-[0.75rem] tracking-[0.01em] text-[hsl(var(--muted-foreground))]">
          &copy; {{ new Date().getFullYear() }} {{ $t('layouts.footer.copyright') }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.8125rem]">
        <a
          href="https://dashboard.hiyori.xx.kg/"
          target="_blank"
          rel="noopener"
          title="Dashboard"
          class="text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))]"
        >{{ $t('layouts.footer.dashboard') }}</a>
        <a
          href="https://html.zone"
          target="_blank"
          rel="noopener"
          title="HTML.ZONE"
          class="text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))]"
        >HTML.ZONE</a>
        <a
          href="https://sink.cool"
          target="_blank"
          rel="noopener"
          class="text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))]"
        >sink.cool</a>
      </div>

      <div class="flex items-center gap-1.5">
        <a
          v-for="item in socials"
          :key="item.key"
          :href="item.href"
          :title="$t(item.label)"
          target="_blank"
          rel="noopener"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[hsl(var(--muted-foreground))] transition hover:border-[hsl(var(--border))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
        >
          <span class="sr-only">{{ $t(item.label) }}</span>
          <component :is="item.icon" class="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
</template>
