function send(API_URL: string, path: string) {
    const payload = {
        path: path,
        referrer: document.referrer || null,
        timestamp: Date.now(),
    };

    const body = JSON.stringify(payload);

    if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: "application/json" });
        const success = navigator.sendBeacon(API_URL, blob);
        console.log(`${success} octostats navigator send beacon path`)

        if (!success) {
            fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: body,
                keepalive: true,
            }).catch(() => {
                console.warn("octoStats failed");
            });
            console.log(`${success} octostats navigator send beacon path fallback`)
        }
    } else {
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: body,
            keepalive: true,
        }).catch(() => {
            console.warn("octoStats failed");
        });
        console.log(`octostats fallback path`)
    }
}

export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig()
    const API_URL = `${config.public.apiBase}/api/v1/collect`
    send(API_URL, window.location.pathname);
})