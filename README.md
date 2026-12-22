# Load Balancer Arcade

[Play the incident challenge](https://bryanbarzola7.github.io/balancer-arcade/)

Three backends process requests at different speeds. During the incident, the fastest server goes offline for 50 ms. Compare round robin, least outstanding requests and least estimated work.

With five requests per millisecond, try to finish at least 480 of 600 requests with P95 latency at or below 20 ms. Round robin finishes 432 with 43 ms P95 in this model. Least estimated work finishes 480 at 19 ms. Least outstanding completes more (502) but has a 45 ms P95. Latency and success count are separate objectives.

The experiment uses deterministic jobs, finite queues, immediate health detection and a fixed recovery time. A failed backend drops its queued work. P95 includes completed requests only; drops and remaining work are shown separately. The least-work policy has complete knowledge of queued job sizes, which a real proxy typically lacks. This is a simulation, not a production reverse proxy.

Open `index.html` locally. Run `node --test test.js` with Node.js 20+.
