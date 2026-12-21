<script setup>
import { site } from '~/data/site'

/** Split timeline copy on ` | ` into separate bullet lines. Arrays keep `|` inside a line. */
function eventLines(event) {
  if (Array.isArray(event)) {
    return event.map((line) => String(line).trim()).filter(Boolean)
  }
  if (!event || typeof event !== 'string') return []
  return event
    .split(/\s*\|\s*/)
    .map((line) => line.replace(/<\/?br\s*\/?>/gi, ' ').trim())
    .filter(Boolean)
}

/** e.g. "2026 - Present" or "2025 - 2026" → year line + range end below. */
function timeParts(time) {
  if (!time || typeof time !== 'string') return { primary: '', secondary: '' }
  const present = time.match(/^(.+?)\s*[-–]\s*Present$/i)
  if (present) {
    return { primary: `${present[1].trim()} -`, secondary: 'Present' }
  }
  const range = time.match(/^(\d{4})\s*[-–]\s*(\d{4})$/)
  if (range) {
    return { primary: `${range[1]} -`, secondary: range[2] }
  }
  return { primary: time.trim(), secondary: '' }
}
</script>

<template>
  <section id="stack" data-scroll-section class="scroll-section relative px-5 py-24 sm:py-28">
    <div class="glass-section mx-auto max-w-6xl p-5 sm:p-8 lg:p-10">
      <SectionHeading tag="// git log" title="Career timeline" />

      <ol class="space-y-4">
        <li
          v-for="(entry, i) in site.stackLog"
          :key="`${entry.time}-${i}`"
          v-reveal="{ type: 'left', delay: i * 90 }"
          class="glass grid gap-3 rounded-2xl px-6 py-5 transition hover:border-white/14 sm:grid-cols-[7.25rem_minmax(0,1fr)] sm:items-start sm:gap-8"
          :class="i === 0 ? 'border-emerald-400/30 shadow-[0_0_0_1px_rgba(52,211,153,0.12)]' : ''"
        >
          <time
            class="flex shrink-0 flex-col font-display text-lg font-bold leading-tight text-slate-200"
          >
            <span>{{ timeParts(entry.time).primary }}</span>
            <span
              v-if="timeParts(entry.time).secondary"
              :class="timeParts(entry.time).secondary === 'Present' ? 'text-emerald-400/90' : 'text-slate-100'"
            >{{ timeParts(entry.time).secondary }}</span>
          </time>
          <div class="min-w-0">
            <ul
              v-if="eventLines(entry.event).length > 1"
              class="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400 marker:text-emerald-500/70 sm:text-base"
            >
              <li v-for="(line, j) in eventLines(entry.event)" :key="j">
                {{ line }}
              </li>
            </ul>
            <p
              v-else
              class="text-sm leading-relaxed text-slate-400 sm:text-base"
            >
              {{ eventLines(entry.event)[0] ?? '' }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
