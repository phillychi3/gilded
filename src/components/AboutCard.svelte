<script lang="ts">
  import Icon from "@iconify/svelte";
  import { AUTHOR, SOCIAL_LINKS } from "../config";
</script>

<div class="rounded-2xl shadow-lg p-6 mb-8 border border-yellow-900/30">
  <div class="text-center mb-6">
    <div
      class="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-yellow-500/30"
    >
      <img
        src={AUTHOR.avatar}
        alt={AUTHOR.name}
        class="w-24 h-24 rounded-full object-cover"
      />
    </div>
    <h3 class="text-xl font-bold dark:text-gray-100 text-gray-800 mb-2">
      {AUTHOR.name}
    </h3>
    <p class="dark:text-gray-400 text-gray-600 text-sm">
      {AUTHOR.bio}
    </p>
  </div>

  <div class="space-y-3">
    <div class="flex items-center justify-center gap-4 flex-wrap">
      {#each SOCIAL_LINKS.filter((link) => link.link) as social}
        <a
          href={social.link}
          target="_blank"
          rel="noopener noreferrer"
          class="dark:text-gray-400 text-gray-600 hover:text-yellow-500 dark:hover:text-yellow-500 transition-colors duration-200"
          title={social.name}
        >
          <Icon icon={social.icon} width="20" height="20" />
        </a>
      {/each}
    </div>
  </div>
</div>
