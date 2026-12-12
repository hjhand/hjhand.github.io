<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const host = ref<HTMLElement | null>(null)
let mountedPath = ''

const giscus = {
  repo: 'hjhand/hjhand.github.io',
  repoId: 'R_kgDOWQWvHw',
  category: 'Announcements',
  categoryId: 'DIC_kwDOWQWvH84DNRwD',
}

function clearComments() {
  if (!host.value)
    return
  host.value.replaceChildren()
  mountedPath = ''
}

async function mountGiscus() {
  await nextTick()

  const el = host.value
  if (!el || mountedPath === route.path)
    return

  clearComments()
  mountedPath = route.path

  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'

  script.setAttribute('data-repo', giscus.repo)
  script.setAttribute('data-repo-id', giscus.repoId)
  script.setAttribute('data-category', giscus.category)
  script.setAttribute('data-category-id', giscus.categoryId)
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-strict', '0')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-input-position', 'bottom')
  script.setAttribute('data-theme', 'preferred_color_scheme')
  script.setAttribute('data-lang', 'zh-CN')

  el.appendChild(script)
}

onMounted(mountGiscus)

watch(() => route.path, () => {
  mountedPath = ''
  mountGiscus()
}, { flush: 'post' })

onBeforeUnmount(clearComments)
</script>

<template>
  <section ref="host" class="comment yun-comment sm:p-6 lg:px-12 xl:px-16" />
</template>

<style scoped>
.yun-comment {
  box-sizing: border-box;
  width: 100%;
  min-height: 320px;
  padding: 1rem;
  border: 1px solid var(--yun-surface-line, rgb(128 128 128 / 0.25));
  border-radius: 0.75rem;
}
</style>
