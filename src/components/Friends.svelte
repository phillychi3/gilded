<script lang="ts">
  interface Friend {
    name: string;
    url: string;
    avatar: string;
    desc: string;
  }

  interface Props {
    friends: Friend[];
  }

  let { friends }: Props = $props();
</script>

<div class="w-full px-6 py-12">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-12">
      <h1
        class="text-4xl md:text-5xl font-bold dark:text-gray-100 text-gray-700 mb-4"
      >
        友情鏈接
      </h1>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each friends as friend}
        <a
          href={friend.url}
          target="_blank"
          rel="noopener noreferrer"
          class="group block h-full"
        >
          <div
            class="h-full flex flex-col rounded-xl border border-yellow-900/30 dark:bg-gray-800/50 bg-gray-100 hover:bg-gray-800/50 hover:border-yellow-500/50 transition-all duration-300 p-6"
          >
            <div class="flex items-start gap-4 flex-1">
              <div class="flex-shrink-0">
                <img
                  src={friend.avatar}
                  alt={friend.name}
                  class="w-16 h-16 rounded-full border-2 border-gray-600 group-hover:border-yellow-500 transition-colors duration-300"
                />
              </div>

              <div class="flex-1 min-w-0">
                <h3
                  class="text-lg font-bold dark:text-gray-100 text-gray-800 mb-2 group-hover:text-yellow-500 transition-colors duration-200"
                >
                  {friend.name}
                </h3>
                <p
                  class="text-gray-700 dark:text-gray-400 text-sm line-clamp-2"
                >
                  {friend.desc}
                </p>
              </div>
            </div>
          </div>
        </a>
      {/each}
    </div>
  </div>
</div>
