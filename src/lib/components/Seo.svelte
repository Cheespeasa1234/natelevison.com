<script lang="ts">
    import { page } from "$app/state";
    import { generalSeoTags } from "$lib/frontend_util";

    const SITE = "https://natelevison.com";

    interface Props {
        /** The page's own name. " | Nate Levison" is added to it. */
        title: string;
        /** One or two sentences, shown under the link in search results. */
        desc: string;
        /** Extra keywords, on top of the ones every page gets. */
        keys?: string[];
        /** "article" for blog posts, "website" for everything else. */
        type?: "website" | "article";
        /** When the article was published. */
        published?: Date;
        /** Keeps the page out of search results. */
        hidden?: boolean;
    }

    const { title, desc, keys = [], type = "website", published, hidden = false }: Props = $props();

    const fullTitle = $derived(`${title} | Nate Levison`);
    // Leaves out the ?search part, so every search of the blog counts as one page
    const url = $derived(SITE + page.url.pathname);
    const image = `${SITE}/favicon.png`;
</script>

<svelte:head>
    <title>{fullTitle}</title>
    <meta name="description" content={desc} />
    <meta name="keywords" content={[generalSeoTags, ...keys].join(",")} />
    <meta name="author" content="Nate Levison" />
    {#if hidden}
        <meta name="robots" content="noindex" />
    {:else}
        <link rel="canonical" href={url} />
    {/if}

    <meta property="og:site_name" content="Nate Levison" />
    <meta property="og:type" content={type} />
    <meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={desc} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />
    {#if published}
        <meta property="article:published_time" content={published.toISOString()} />
    {/if}

    <meta name="twitter:card" content="summary" />
</svelte:head>
