<script lang="ts">
  import { onMount } from "svelte";
  import Icon from "@iconify/svelte";

  let theme = $state("dark");
  let mounted = $state(false);

  onMount(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    theme = savedTheme;
    document.documentElement.setAttribute("data-theme", theme);
    mounted = true;
  });

  function toggleTheme() {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }
</script>

{#if mounted}
  <button onclick={toggleTheme} class="theme-toggle" aria-label="切換主題">
    {#if theme === "dark"}
      <Icon icon="ph:sun-duotone" width="20" height="20" />
    {:else}
      <Icon icon="ph:moon-duotone" width="20" height="20" />
    {/if}
  </button>
{/if}

<style>
  .theme-toggle {
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 0.5rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    color: var(--text-primary);
  }

  .theme-toggle:hover {
    background: var(--accent-bg);
    border-color: var(--accent);
    transform: scale(1.05);
    box-shadow: var(--glow-shadow);
  }
</style>
