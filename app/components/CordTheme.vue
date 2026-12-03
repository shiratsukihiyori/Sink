<script setup>
// 吊绳式深浅色开关（与 www.hiyori.xx.kg 同一套 cord）
// 通过 color-mode 适配器接管主题状态，保持 nuxt-color-mode 的持久化语义。
const colorMode = useColorMode()

useHead({
  htmlAttrs: { 'data-cord': 'ready' },
  link: [{ rel: 'stylesheet', href: '/css/cord.css?v=20261203a' }],
})

onMounted(() => {
  window.__hyThemeApply = (isDark) => {
    colorMode.preference = isDark ? 'dark' : 'light'
  }
  window.__hyThemeCurrent = () => colorMode.value === 'dark'

  if (!document.querySelector('script[data-hy-cord]')) {
    const s = document.createElement('script')
    s.src = '/js/cord-theme.js?v=20261203a'
    s.defer = true
    s.setAttribute('data-hy-cord', '1')
    document.body.appendChild(s)
  }
})
</script>

<template>
  <div
    class="hy-cord sink-cord"
    data-mode="class"
    data-target="html"
    data-off="dark"
    data-key="theme"
    data-icons="swap"
    data-len="152"
    data-len-mobile="118"
  >
    <svg width="1" height="1"><path d="M0,0 L0,152" /></svg>
    <button class="hy-cord__knob" type="button" aria-label="切换深浅色">
      <span class="hy-cord__ico hy-cord__ico--sun">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
          <path d="M12 4.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 12 4.5Zm5.126 2.374a.75.75 0 0 1 1.06 0l.353.353a.75.75 0 0 1-1.06 1.06l-.353-.353a.75.75 0 0 1 0-1.06ZM18.75 11.25H19a.75.75 0 0 1 0 1.5h-.25a.75.75 0 0 1 0-1.5Zm-6-6.75a.75.75 0 0 1 .75-.75V3a.75.75 0 0 1-1.5 0v.75A.75.75 0 0 1 12.75 4.5Zm-6.227 2.227a.75.75 0 1 1 1.06 1.06l-.353.353a.75.75 0 1 1-1.06-1.06l.353-.353ZM4.5 11.25H4a.75.75 0 0 1 0-1.5h.5a.75.75 0 0 1 0 1.5Zm.727 6.227a.75.75 0 0 1 0-1.06l.353-.353a.75.75 0 1 1 1.06 1.06l-.353.353a.75.75 0 0 1-1.06 0ZM12 19.5a.75.75 0 0 1-.75.75V21a.75.75 0 0 1 1.5 0v-.75A.75.75 0 0 1 12 19.5Zm6.227-.227a.75.75 0 0 1-1.06 0l-.353-.353a.75.75 0 0 1 1.06-1.06l.353.353a.75.75 0 0 1 0 1.06ZM12 6.75a5.25 5.25 0 1 0 0 10.5a5.25 5.25 0 0 0 0-10.5Zm0 9a3.75 3.75 0 1 1 0-7.5a3.75 3.75 0 0 1 0 7.5Z" />
        </svg>
      </span>
      <span class="hy-cord__ico hy-cord__ico--moon">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
          <path d="M21 12.79a.75.75 0 0 0-.92-.64a7.5 7.5 0 0 1-8.23-10.7a.75.75 0 0 0-.78-1.08A9 9 0 1 0 21 12.79Zm-9 8.71a7.5 7.5 0 0 1-1.57-14.79a9 9 0 0 0 7.64 12.62A7.46 7.46 0 0 1 12 21.5Z" />
        </svg>
      </span>
    </button>
  </div>
</template>

<style>
:root {
  --hy-cord-left: max(20px, calc(50% - 620px));
  --hy-cord-left-mobile: 18px;
  --hy-cord-top: 8px;
}
</style>
