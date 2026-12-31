<script lang="ts">
    // The resume itself is a Google Doc. See src/lib/resume.ts.
    import "bootstrap/dist/css/bootstrap.min.css";
    import Nav from "$lib/components/Nav.svelte";
    import Seo from "$lib/components/Seo.svelte";
</script>

<Seo title="Resume" desc="Nate Levison's resume, to read online or download as a PDF." keys={["resume"]} />

<Nav />
<div class="buttons">
    <a class="btn btn-primary" href="/resume.pdf?download" download="natelevison_resume.pdf">Download</a>
    <a class="btn btn-dark" href="/resume.pdf" target="_blank">Open or print</a>
</div>
<main>
    <object data="/resume.pdf#toolbar=0&navpanes=0&view=FitH" type="application/pdf" aria-label="Nate Levison's resume">
        <p>Your browser can't show the resume on this page. <a href="/resume.pdf">Open the resume</a> instead.</p>
    </object>
</main>

<style>
    .buttons {
        display: flex;
        gap: 20px;
        padding: 10px 20px;
        background-color: #f1f1f1;
    }

    main {
        max-width: 9in;
        margin: 20px auto;
        padding: 0 10px;
    }

    object {
        display: block;
        width: 100%;
        aspect-ratio: 8.5 / 11.2;
    }
</style>
