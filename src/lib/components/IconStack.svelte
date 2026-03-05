<script lang="ts">
    let {browser = $bindable(), platform = $bindable()}: { browser: string, platform: string } = $props()
    let browserFile = $state("")
    let platformFile = $state("")
    switch (browser.toLowerCase()) {
        case "firefox":
            browserFile = "firefox";
            break;
        case "safari":
            browserFile = "safari";
            break;
        case "edge":
            browserFile = "edge"
            break;
        default:
            browserFile = "chrome"
    }
    switch (platform.toLowerCase()) {
        case "win":
        case "win7":
        case "win8":
        case "win10":
        case "win11":
        case "win12":
            platformFile = "windows"
            break;
        case "linux":
        case "arch":
            platformFile = "linux"
            break;
        case "android":
            platformFile = "android"
            break;
        case "ios":
        case "macos":
        case "xos":
            platformFile = "apple"
    }

</script>
<!--
Source - https://stackoverflow.com/a/77934957
Posted by brunnerh, modified by community. See post 'Timeline' for change history
Retrieved 2026-03-04, License - CC BY-SA 4.0
-->
<div>
    {#await import(`$lib/assets/browsers/${browserFile}.svg`) then {default: src}}
        <img {src} alt="{browser} logo" width="30" height="30">
    {/await}
    {#await import(`$lib/assets/platforms/${platformFile}.svg`) then {default: src}}
        <img {src} alt="{platform} logo" width="30" height="30">
    {/await}
</div>
<style>
    div {
        align-content: center;
        justify-items: center;
        width: min-content;
    }
</style>