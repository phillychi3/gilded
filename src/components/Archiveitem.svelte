<script lang="ts">
  interface Post {
    id: string;
    data: {
      title: string;
      published: Date;
      description: string;
      category?: string;
      tags?: string[];
    };
  }

  interface Props {
    posts: Post[];
  }

  let { posts }: Props = $props();

  interface TimelineGroup {
    yearMonth: string;
    year: number;
    month: number;
    posts: Post[];
  }

  const timelineGroups = $derived.by(() => {
    const grouped: Record<string, Post[]> = {};

    posts.forEach((post) => {
      const date = new Date(post.data.published);
      const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      if (!grouped[yearMonth]) {
        grouped[yearMonth] = [];
      }
      grouped[yearMonth].push(post);
    });

    const groups: TimelineGroup[] = Object.entries(grouped).map(
      ([yearMonth, posts]) => {
        const [year, month] = yearMonth.split("-").map(Number);
        return { yearMonth, year, month, posts };
      },
    );

    return groups.sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      return b.month - a.month;
    });
  });

  function formatDay(date: Date): string {
    return String(new Date(date).getDate()).padStart(2, "0");
  }

  function formatYearMonth(year: number, month: number): string {
    return `${year}年${String(month).padStart(2, "0")}月`;
  }
</script>

<div class="w-full px-6 py-12">
  <div class="max-w-4xl mx-auto">
    <div class="text-center mb-16">
      <h1 class="text-4xl md:text-5xl font-bold dark:text-gray-100 text-gray-700 mb-4">
        文章歸檔
      </h1>
      <p class="text-gray-400">總共 {posts.length} 篇文章</p>
    </div>

    <div class="relative">
      {#each timelineGroups as group, groupIndex}
        <div class="relative">
          <div class="flex items-center mb-8">
            <div
              class="text-white px-4 py-2 rounded-full font-bold text-sm bg-gray-500"
            >
              {formatYearMonth(group.year, group.month)}
            </div>
          </div>

          {#each group.posts as post, postIndex}
            <div class="relative flex gap-6 pb-8">
              <div
                class="w-16 text-right flex-shrink-0 items-center justify-center flex"
              >
                <div class="text-gray-400 text-sm text-center">
                  {formatDay(post.data.published)}日
                </div>
              </div>

              <div class="flex-1 -mt-1">
                <a href="/blog/{post.id}/" class="group inline-block">
                  <h3
                    class="text-lg font-medium dark:text-gray-200 text-gray-800 group-hover:text-yellow-500 transition-colors duration-200"
                  >
                    {post.data.title}
                  </h3>
                </a>
              </div>
            </div>
          {/each}
        </div>
      {/each}
    </div>
  </div>
</div>
