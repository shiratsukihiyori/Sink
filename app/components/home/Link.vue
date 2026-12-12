<script setup>
defineProps({
  href: {
    type: String,
    required: true,
  },
  block: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: 'md',
  },
  type: {
    type: String,
    default: 'primary',
  },
  className: {
    type: String,
    default: '',
  },
})

const sizes = {
  sm: 'px-3.5 py-2 text-[13px]',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-sm',
}

const styles = {
  primary:
    'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border border-transparent hover:brightness-[1.06] shadow-[0_10px_30px_-14px_hsl(var(--primary)/0.8)]',
  outline:
    'bg-transparent text-[hsl(var(--foreground))] border border-[hsl(var(--border))] hover:bg-[hsl(var(--accent))] hover:border-[hsl(var(--primary)/0.45)]',
  inverted:
    'bg-[hsl(var(--card))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] hover:bg-[hsl(var(--accent))]',
  muted:
    'bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] border border-transparent hover:bg-[hsl(var(--accent))]',
}
</script>

<template>
  <a
    :href="href"
    class="inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition duration-200 ease-[cubic-bezier(.2,.7,.2,1)] focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring)/0.6)] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))]"
    :class="[
      block && 'w-full',
      sizes[size],
      styles[type],
      className,
    ]"
    v-bind="$attrs"
  >
    <slot />
  </a>
</template>
