import { ssrRenderVNode } from "vue/server-renderer";

const config = useRuntimeConfig()
const API_URL = `${config.public.apiBase}/api/v1/collect`

function send(path: string) {
    const payload = {
        path: path,
        referrer: document.referrer || null,
        timestamp: Date.now(),
    };

    const body = JSON.stringify(payload);

    if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: "application/json" });
        const success = navigator.sendBeacon(API_URL, blob);

        if (!success) {
            fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: body,
                keepalive: true,
            }).catch(() => {
                console.warn("octoStats failed");
            });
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
    }
}

send(window.location.pathname);