export type Difficulty = "Core" | "Common" | "Advanced";

export type Decision = {
  decision: string;
  choice: string;
  tradeoff: string;
};

export type DesignQuestion = {
  id: string;
  title: string;
  difficulty: Difficulty;
  themes: string[];
  /** The one-sentence framing of what makes this question interesting. */
  crux: string;
  functional: string[];
  nonFunctional: string[];
  estimates: string[];
  outline: string[];
  api: string[];
  dataModel: string[];
  decisions: Decision[];
  deepDives: string[];
  pitfalls: string[];
};

export const difficulties: Difficulty[] = ["Core", "Common", "Advanced"];

export const questions: DesignQuestion[] = [
  {
    id: "url-shortener",
    title: "Design a URL shortener",
    difficulty: "Core",
    themes: ["Key generation", "Read-heavy", "Caching"],
    crux: "Generating short unique keys without coordination, then serving a read-heavy redirect path cheaply.",
    functional: [
      "Create a short link for a long URL, optionally with a custom alias",
      "Redirect a short link to its target",
      "Optional expiry and click analytics",
    ],
    nonFunctional: [
      "Redirects must be fast - tens of milliseconds",
      "Read:write ratio is extreme, on the order of 100:1 or worse",
      "Links must never collide or be reassigned",
    ],
    estimates: [
      "100M new links/day is ~1,000 writes/s; at 100:1 that is ~100,000 reads/s",
      "500 bytes/record x 100M/day is ~50 GB/day, ~18 TB/year",
      "A 7-character base62 key gives 62^7, about 3.5 trillion combinations",
    ],
    outline: [
      "Write path: generate key, store the mapping, return the short URL",
      "Read path: look up key in cache, fall back to the store, return a 301 or 302",
      "Put the redirect behind a CDN or edge cache - the mapping is immutable once created",
      "Analytics go onto a queue, never into the redirect's critical path",
    ],
    api: [
      "POST /links {url, alias?, expiresAt?} -> {shortUrl}",
      "GET /{key} -> 302 redirect to the target",
      "GET /links/{key}/stats -> aggregated click counts",
    ],
    dataModel: [
      "links: key (PK), long_url, owner_id, created_at, expires_at",
      "Single access pattern - point lookup by key - so a key-value store fits naturally",
      "Partition by hash of key; there are no range queries to preserve",
    ],
    decisions: [
      {
        decision: "How to generate keys",
        choice: "Pre-generate a key pool, or encode an ID from a ranged counter service",
        tradeoff:
          "Hashing the URL needs collision handling and leaks that two users shortened the same link; a central counter is a coordination point, so hand out ranges in blocks rather than one ID at a time.",
      },
      {
        decision: "301 or 302",
        choice: "302 if you want analytics, 301 if you want speed",
        tradeoff:
          "301 is cached by the browser, so later clicks never reach you - fast, but your click counts go dark.",
      },
      {
        decision: "Where to cache",
        choice: "CDN at the edge plus an in-memory cache near the service",
        tradeoff:
          "Mappings are immutable, so caching is nearly free - but custom aliases and deletions need an invalidation path.",
      },
    ],
    deepDives: [
      "How do you guarantee uniqueness across several regions generating keys at once?",
      "A link goes viral at 50,000 requests/s to one key. What absorbs it?",
      "How would you support deletion and expiry without scanning the whole table?",
    ],
    pitfalls: [
      "Hashing the long URL and hand-waving collisions",
      "Putting the click counter as a synchronous database increment in the redirect path",
      "Forgetting that custom aliases must be checked for uniqueness against generated keys",
    ],
  },
  {
    id: "rate-limiter",
    title: "Design a distributed rate limiter",
    difficulty: "Core",
    themes: ["Algorithms", "Shared state", "Latency"],
    crux: "Enforcing one global limit from many nodes without the counter becoming a bottleneck or a lie.",
    functional: [
      "Limit requests per client per window, by API key, user or IP",
      "Support several tiers and per-endpoint rules",
      "Return remaining quota and a retry-after hint",
    ],
    nonFunctional: [
      "Adds no more than a millisecond or two to each request",
      "Must stay roughly correct when a node or the counter store fails",
      "Enforced across every gateway node, not per node",
    ],
    estimates: [
      "1M requests/s across 20 gateway nodes is 50,000 decisions/s per node",
      "One counter per client per window - small values, enormous key count, short TTLs",
      "A Redis round trip inside a datacenter is ~0.5 ms, which caps your budget",
    ],
    outline: [
      "Run the check at the gateway, before any business logic",
      "Keep counters in a shared in-memory store keyed by client and window",
      "Use token bucket for burst tolerance, sliding window log or counter when fairness at the boundary matters",
      "Reject with 429 plus Retry-After; never queue the rejected request",
    ],
    api: [
      "Internal: allow(clientId, endpoint) -> {allowed, remaining, resetAt}",
      "Response headers: X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After",
    ],
    dataModel: [
      "Token bucket: {tokens, lastRefillAt} per client, refilled lazily on read",
      "Fixed window: a single integer counter per client per window with a TTL",
      "Sliding window log: a sorted set of timestamps - exact, but far more memory",
    ],
    decisions: [
      {
        decision: "Which algorithm",
        choice: "Token bucket for general APIs",
        tradeoff:
          "Fixed windows allow double the limit across a boundary; sliding window logs fix that but cost memory proportional to request count.",
      },
      {
        decision: "Central or local counters",
        choice: "Central store, with a local fallback when it is unreachable",
        tradeoff:
          "Central is accurate but adds a network hop and a dependency; local counters are fast but let each node grant the full limit.",
      },
      {
        decision: "Fail open or closed",
        choice: "Usually fail open for public APIs, closed for anything metered",
        tradeoff:
          "Fail open protects availability but lets abuse through exactly when you are already fragile.",
      },
    ],
    deepDives: [
      "Make the token bucket update atomic without a round trip per request",
      "How do you handle a client whose limit must be enforced across regions?",
      "What breaks if clocks on your gateway nodes drift by a second?",
    ],
    pitfalls: [
      "Fixed windows without acknowledging the boundary burst",
      "A synchronous read-modify-write that is not atomic, so concurrent requests all pass",
      "Rate limiting after authentication, so unauthenticated floods still cost you",
    ],
  },
  {
    id: "news-feed",
    title: "Design a news feed",
    difficulty: "Core",
    themes: ["Fan-out", "Hot keys", "Ranking"],
    crux: "Choosing where to pay the cost - writing to every follower's feed, or assembling at read time - and handling the accounts that break either choice.",
    functional: [
      "Post content, follow and unfollow accounts",
      "Return a ranked feed of posts from followed accounts, paginated",
      "Support media attachments and engagement counts",
    ],
    nonFunctional: [
      "Feed loads in under about 200 ms",
      "Read-dominated; eventual consistency is acceptable for the feed itself",
      "Follower counts are wildly skewed - a few accounts have tens of millions",
    ],
    estimates: [
      "300M DAU each opening 10 times/day is ~30,000 feed reads/s",
      "Average 200 followers x 50M posts/day is ~10B fan-out writes/day if you push",
      "Feed entries are small - post IDs, not post bodies - so cache the ID list, hydrate separately",
    ],
    outline: [
      "Fan-out on write for ordinary accounts: push new post IDs into each follower's cached feed list",
      "Fan-out on read for high-follower accounts: merge their recent posts in at request time",
      "Store feeds as capped lists of post IDs in memory; hydrate post bodies from a separate store or cache",
      "Do ranking after retrieval, over a candidate set rather than the whole corpus",
    ],
    api: [
      "POST /posts {body, mediaIds} -> {postId}",
      "GET /feed?cursor=&limit= -> {posts, nextCursor}",
      "POST /follows {targetId}, DELETE /follows/{targetId}",
    ],
    dataModel: [
      "posts: post_id (PK), author_id, body, created_at, media_ids",
      "follows: follower_id + followee_id, indexed both directions",
      "feed: per-user capped list of (post_id, score), kept in memory",
    ],
    decisions: [
      {
        decision: "Push or pull",
        choice: "Hybrid, switching on follower count",
        tradeoff:
          "Push makes reads cheap but costs a write per follower - unusable for celebrities; pull makes writes cheap but reads must merge many timelines.",
      },
      {
        decision: "Cursor or offset pagination",
        choice: "Cursor on (score, post_id)",
        tradeoff:
          "Offsets shift as new posts arrive, duplicating or skipping items; cursors prevent that but make jumping to page 50 impossible.",
      },
      {
        decision: "Where ranking happens",
        choice: "Retrieve a candidate set chronologically, then score it",
        tradeoff:
          "Ranking at write time bakes in a score that goes stale; ranking at read time costs latency on every request.",
      },
    ],
    deepDives: [
      "An account with 100M followers posts. Trace exactly what happens.",
      "How does unfollowing remove existing entries from a materialised feed?",
      "How do you keep engagement counts fresh without writing to a hot row per like?",
    ],
    pitfalls: [
      "Pure fan-out on write with no special case for large accounts",
      "Storing whole post bodies in every follower's feed, multiplying storage",
      "Treating ranking as a sort over all posts rather than over a candidate set",
    ],
  },
  {
    id: "chat",
    title: "Design a chat system",
    difficulty: "Core",
    themes: ["Connections", "Ordering", "Delivery"],
    crux: "Keeping millions of stateful connections addressable, and defining what ordering and delivery actually guarantee.",
    functional: [
      "One-to-one and group messaging with history",
      "Delivery and read receipts, presence, typing indicators",
      "Push notifications when a recipient is offline",
    ],
    nonFunctional: [
      "Message delivery in well under a second when both parties are online",
      "Messages are never lost and never shown out of order within a conversation",
      "Millions of concurrent long-lived connections",
    ],
    estimates: [
      "50M concurrent connections across nodes holding ~100k each is ~500 nodes",
      "10B messages/day is ~120,000 writes/s average, 2-3x at peak",
      "100 bytes/message x 10B/day is ~1 TB/day before media",
    ],
    outline: [
      "Clients hold a WebSocket to a gateway node; a registry maps user to the node holding their connection",
      "Send: gateway persists the message, then routes to the recipient's node, or enqueues a push if offline",
      "Order within a conversation by a server-assigned per-conversation sequence number, not client clocks",
      "Store history partitioned by conversation so loading a thread is one partition scan",
    ],
    api: [
      "WebSocket frames: send, ack, receipt, typing, presence",
      "GET /conversations/{id}/messages?before=&limit= for history",
      "Client supplies a message UUID so retries deduplicate",
    ],
    dataModel: [
      "messages: (conversation_id, seq) as the key, sender_id, body, created_at",
      "conversation_members: conversation_id + user_id, with last_read_seq",
      "connection registry: user_id -> gateway node, short TTL, refreshed by heartbeat",
    ],
    decisions: [
      {
        decision: "How to address a recipient's connection",
        choice: "A registry keyed by user, with gateways subscribing to their own channel",
        tradeoff:
          "A central registry is another dependency on the send path; broadcasting to all gateways avoids it but wastes fan-out.",
      },
      {
        decision: "Ordering guarantee",
        choice: "Per-conversation sequence assigned server-side",
        tradeoff:
          "Global ordering across conversations would need coordination nobody needs; client timestamps are unreliable and trivially spoofed.",
      },
      {
        decision: "Group message fan-out",
        choice: "Write once, fan out on read for large groups",
        tradeoff:
          "Writing a copy per member is simple and fast to read, but multiplies storage and breaks down for big groups.",
      },
    ],
    deepDives: [
      "A user is connected on three devices. How do receipts and history sync?",
      "A gateway node dies holding 100k connections. What do clients experience?",
      "How do you support end-to-end encryption, and what features does it cost you?",
    ],
    pitfalls: [
      "Ordering by client-supplied timestamps",
      "No message deduplication, so a retried send appears twice",
      "Treating presence as strongly consistent, which makes it enormously expensive",
    ],
  },
  {
    id: "notification-system",
    title: "Design a notification system",
    difficulty: "Common",
    themes: ["Fan-out", "Third-party", "Idempotency"],
    crux: "Fanning out across channels you do not control, with retries that neither lose nor duplicate messages.",
    functional: [
      "Send push, email and SMS from one API",
      "Per-user preferences, channels and quiet hours",
      "Templates, scheduling and delivery status tracking",
    ],
    nonFunctional: [
      "A user is never notified twice for the same event",
      "Absorb bursts of millions without dropping work",
      "Survive a provider being slow or down",
    ],
    estimates: [
      "10M notifications/day is ~120/s average, but campaigns arrive as spikes of millions",
      "A push provider might accept ~1,000 requests/s per connection - so batch",
      "Status records are write-heavy and short-lived - good candidate for TTL",
    ],
    outline: [
      "An API accepts an event and resolves it against user preferences into concrete sends",
      "Per-channel queues feed workers that call each provider, so a slow provider cannot block others",
      "Deduplicate on an event key before enqueueing, and make each send idempotent",
      "Record every attempt's status; retry with exponential backoff and a dead-letter queue",
    ],
    api: [
      "POST /notifications {userId, templateId, data, channels?, sendAt?}",
      "GET /notifications/{id} -> {status per channel, attempts}",
      "PUT /users/{id}/preferences {channels, quietHours}",
    ],
    dataModel: [
      "notifications: id, user_id, template_id, payload, dedupe_key, created_at",
      "deliveries: notification_id + channel, status, attempts, provider_message_id",
      "preferences: user_id, per-channel opt-in, timezone, quiet hours",
    ],
    decisions: [
      {
        decision: "One queue or one per channel",
        choice: "One per channel",
        tradeoff:
          "Separate queues isolate failures and let you tune concurrency per provider, at the cost of more infrastructure to run.",
      },
      {
        decision: "Preventing duplicates",
        choice: "Dedupe key per (user, event) checked before enqueue, plus idempotent sends",
        tradeoff:
          "Requires storing keys with a TTL; at-least-once delivery means you cannot skip this.",
      },
      {
        decision: "Handling a degraded provider",
        choice: "Circuit breaker plus a fallback provider for critical channels",
        tradeoff:
          "A second provider means two integrations, two sets of quirks, and reconciling two status vocabularies.",
      },
    ],
    deepDives: [
      "A campaign enqueues 50M notifications. How do you avoid starving transactional sends?",
      "A provider accepts the request then fails asynchronously. How does status stay accurate?",
      "How do quiet hours interact with already-queued work?",
    ],
    pitfalls: [
      "Calling providers synchronously from the request path",
      "Retrying non-idempotent sends and double-notifying",
      "One shared queue, so a marketing blast delays password resets",
    ],
  },
  {
    id: "web-crawler",
    title: "Design a web crawler",
    difficulty: "Common",
    themes: ["Frontier", "Politeness", "Dedup"],
    crux: "Scheduling a near-infinite frontier politely per host, while recognising content you have already seen.",
    functional: [
      "Crawl from seed URLs, extract links, follow them to a depth or budget",
      "Respect robots.txt and per-host crawl delays",
      "Store raw pages and extracted text for downstream indexing",
    ],
    nonFunctional: [
      "Scale to billions of pages with horizontal workers",
      "Never overwhelm a single host",
      "Resume without re-crawling after a restart",
    ],
    estimates: [
      "1B pages/month is ~400 pages/s sustained",
      "100 KB/page x 1B is ~100 TB/month of raw content",
      "A URL-seen set of 10B entries needs a Bloom filter, not a hash set",
    ],
    outline: [
      "A frontier of queues partitioned by host, so one worker owns a host's politeness",
      "Workers fetch, parse, extract links, normalise them, and enqueue unseen URLs",
      "Dedupe URLs with a Bloom filter in front of durable storage; dedupe content by hash or simhash",
      "Write raw pages to object storage and metadata to a database",
    ],
    api: [
      "Internal: frontier.next(workerId) -> url, honouring per-host delay",
      "POST /seeds {urls, depth, budget}",
    ],
    dataModel: [
      "urls: url_hash (PK), url, host, status, last_crawled_at, etag",
      "frontier: per-host queue with a next-eligible timestamp",
      "content: content_hash -> object storage key, for exact-duplicate detection",
    ],
    decisions: [
      {
        decision: "How to partition the frontier",
        choice: "By host, so one worker is responsible for a host's rate",
        tradeoff:
          "Host partitioning makes politeness trivial but creates skew, since a few hosts have millions of pages.",
      },
      {
        decision: "URL deduplication",
        choice: "Bloom filter in memory, backed by durable storage",
        tradeoff:
          "False positives mean occasionally skipping a page you have not crawled - usually acceptable, and far cheaper than an exact set.",
      },
      {
        decision: "Detecting duplicate content",
        choice: "Exact hash for identical pages, simhash for near-duplicates",
        tradeoff:
          "Simhash catches boilerplate variants but needs tuning and costs comparison work.",
      },
    ],
    deepDives: [
      "How do you avoid crawler traps - infinite calendars, session IDs in URLs?",
      "How do you prioritise re-crawling pages that change often?",
      "One host holds 100M URLs. How do you make progress elsewhere?",
    ],
    pitfalls: [
      "A single global queue, which destroys per-host politeness",
      "Not normalising URLs, so the same page is crawled many times",
      "Keeping the seen-set in a plain hash set and running out of memory",
    ],
  },
  {
    id: "autocomplete",
    title: "Design search autocomplete",
    difficulty: "Common",
    themes: ["Tries", "Precomputation", "Latency"],
    crux: "Sub-50ms suggestions, which forces you to precompute the top results per prefix rather than rank at request time.",
    functional: [
      "Return the top k suggestions for a prefix as the user types",
      "Rank by popularity, optionally personalised",
      "Reflect trending queries within minutes",
    ],
    nonFunctional: [
      "Under ~50 ms, because it fires on every keystroke",
      "Very read-heavy; slight staleness is fine",
      "Must filter unsafe or abusive suggestions",
    ],
    estimates: [
      "10M searches/day with 20 keystrokes each is ~2,000 prefix lookups/s",
      "Debouncing on the client cuts that several-fold - mention it",
      "A trie over a few million prefixes with top-10 cached each is a few GB",
    ],
    outline: [
      "Offline: aggregate query logs into counts, build a trie with the top k precomputed at each node",
      "Serve from an in-memory copy of that structure, replicated behind a load balancer",
      "Rebuild periodically; apply a fast path for trending terms between rebuilds",
      "Cache at the CDN and in the browser, since popular prefixes repeat enormously",
    ],
    api: [
      "GET /suggest?q=prefix&limit=10 -> {suggestions}",
      "Client debounces ~100-150 ms and cancels in-flight requests",
    ],
    dataModel: [
      "Trie nodes store the top k completions with scores, so a lookup is a walk plus a read",
      "Aggregated query counts in a warehouse feed the periodic build",
      "A separate denylist consulted at build time and at serve time",
    ],
    decisions: [
      {
        decision: "Rank at read time or precompute",
        choice: "Precompute top k per prefix",
        tradeoff:
          "Precomputation makes reads trivial but means suggestions are as fresh as the last build, so trends need a side channel.",
      },
      {
        decision: "Trie or a search engine",
        choice: "Trie for prefix completion; an engine if you need fuzzy and typo tolerance",
        tradeoff:
          "A trie is far faster and simpler but only handles prefixes - no typos, no mid-word matching.",
      },
      {
        decision: "Personalisation",
        choice: "Blend a small per-user history client-side over global results",
        tradeoff:
          "Server-side personalisation destroys cache hit rates, which is the thing keeping latency low.",
      },
    ],
    deepDives: [
      "How do you get a term trending within five minutes of a news event?",
      "How do you handle multiple languages and non-Latin scripts?",
      "Where exactly does caching happen, and what is the hit rate?",
    ],
    pitfalls: [
      "Querying the main search index per keystroke",
      "Ignoring client-side debouncing, then over-estimating QPS",
      "Personalising everything and losing all cacheability",
    ],
  },
  {
    id: "video-streaming",
    title: "Design a video streaming service",
    difficulty: "Common",
    themes: ["Transcoding", "CDN", "Adaptive bitrate"],
    crux: "A pipeline that converts one upload into many renditions, and a delivery path where the CDN does nearly all the work.",
    functional: [
      "Upload video, transcode to multiple resolutions, stream with adaptive bitrate",
      "Thumbnails, subtitles, resume-where-you-left-off",
      "Search and recommendations",
    ],
    nonFunctional: [
      "Playback starts in a couple of seconds and rarely rebuffers",
      "Petabyte-scale storage, global audience",
      "Upload to availability within minutes for short videos",
    ],
    estimates: [
      "1M uploads/day at 100 MB each is ~100 TB/day of source material",
      "Renditions multiply storage roughly 2-3x the source",
      "10M concurrent viewers at 3 Mbps is ~30 Tbps - which is why this is a CDN problem",
    ],
    outline: [
      "Client uploads directly to object storage with a pre-signed URL, in chunks",
      "Upload completion emits an event; a transcoding pipeline fans out per rendition",
      "Segment each rendition into a few seconds each, publish HLS or DASH manifests",
      "Serve segments from the CDN; the origin is touched only on a cache miss",
    ],
    api: [
      "POST /videos -> {videoId, uploadUrls} for chunked upload",
      "GET /videos/{id}/manifest.m3u8 -> rendition manifest",
      "POST /videos/{id}/progress {positionSeconds}",
    ],
    dataModel: [
      "videos: id, owner_id, status, duration, created_at",
      "renditions: video_id + resolution, codec, manifest_key, status",
      "watch_progress: user_id + video_id -> position, written frequently and tolerant of loss",
    ],
    decisions: [
      {
        decision: "Where upload bytes go",
        choice: "Straight to object storage via a pre-signed URL",
        tradeoff:
          "Bypassing your API saves enormous bandwidth and makes resumable upload easy, but validation must now happen after the fact.",
      },
      {
        decision: "Transcode everything or on demand",
        choice: "Eagerly transcode popular resolutions, lazily transcode rare ones",
        tradeoff:
          "Eager transcoding wastes compute on videos nobody watches; lazy means the first viewer of a rendition waits.",
      },
      {
        decision: "Adaptive bitrate",
        choice: "HLS or DASH with segments of a few seconds",
        tradeoff:
          "Short segments adapt faster to bandwidth changes but add request overhead and manifest churn.",
      },
    ],
    deepDives: [
      "Walk the transcoding pipeline for a two-hour 4K upload. Where does it parallelise?",
      "How does the player decide to switch rendition mid-playback?",
      "A premiere draws 10M simultaneous viewers. What protects the origin?",
    ],
    pitfalls: [
      "Routing video bytes through your application servers",
      "Treating transcoding as synchronous work",
      "Ignoring that delivery cost dwarfs storage and compute here",
    ],
  },
  {
    id: "ride-hailing",
    title: "Design a ride-hailing service",
    difficulty: "Common",
    themes: ["Geospatial", "Matching", "State machine"],
    crux: "Indexing moving locations for fast proximity search, and matching riders to drivers without double-assigning either.",
    functional: [
      "Drivers publish location; riders request a ride and are matched",
      "Live tracking during a trip, fare calculation at the end",
      "Trip lifecycle: requested, matched, in progress, completed, cancelled",
    ],
    nonFunctional: [
      "Matching within a few seconds",
      "A driver is never assigned two trips at once",
      "Location updates are high-volume and individually disposable",
    ],
    estimates: [
      "1M active drivers updating every 4 s is ~250,000 writes/s of location",
      "Locations are tiny and overwritten constantly - memory, not durable storage",
      "100k ride requests/hour is ~30/s, four orders of magnitude below location traffic",
    ],
    outline: [
      "Location service holds current driver positions in memory, indexed by geohash or S2 cell",
      "Matching queries nearby cells, filters by availability and rating, then offers to candidates in order",
      "Trip state lives in a strongly consistent store with a conditional update, so one driver accepts",
      "Location history streams to a log for analytics and fare reconstruction, off the hot path",
    ],
    api: [
      "POST /drivers/{id}/location {lat, lng} - fire and forget",
      "POST /rides {pickup, dropoff} -> {rideId, status}",
      "GET /rides/{id} -> {status, driverLocation, eta}",
    ],
    dataModel: [
      "driver_locations: driver_id -> (cell, lat, lng, updatedAt) in memory with a TTL",
      "A per-cell index of driver IDs for proximity lookup",
      "trips: id, rider_id, driver_id, state, timestamps - durable and transactional",
    ],
    decisions: [
      {
        decision: "Geospatial index",
        choice: "Geohash or S2 cells over a quadtree",
        tradeoff:
          "Cell schemes are simple and shardable but need neighbour-cell queries at boundaries; quadtrees adapt to density but are costlier to update.",
      },
      {
        decision: "Where location lives",
        choice: "In memory, treated as disposable",
        tradeoff:
          "Durably writing 250,000 locations/s is expensive and pointless, since a position is stale in seconds - but a restart loses the index.",
      },
      {
        decision: "Preventing double assignment",
        choice: "A conditional update on trip state, one winner",
        tradeoff:
          "Requires a strongly consistent store on the matching path, so you accept that latency where it matters.",
      },
    ],
    deepDives: [
      "Two riders are matched to the same driver simultaneously. What guarantees one loses?",
      "How do you search near a cell boundary without missing closer drivers?",
      "How does surge pricing get computed and applied consistently?",
    ],
    pitfalls: [
      "Durably persisting every location update",
      "A naive distance query over all drivers instead of an index",
      "Modelling trip state without a real state machine, allowing illegal transitions",
    ],
  },
  {
    id: "ticket-booking",
    title: "Design a ticket booking system",
    difficulty: "Common",
    themes: ["Inventory", "Locking", "Fairness"],
    crux: "Overselling is unacceptable, so this is a question about holding inventory under extreme contention.",
    functional: [
      "Browse events, select seats, hold them while paying, confirm or release",
      "Prevent two users buying the same seat",
      "Handle abandoned checkouts",
    ],
    nonFunctional: [
      "Never oversell - this is a hard correctness requirement",
      "Survive a stampede when a popular event opens",
      "Browsing must stay fast while booking is contended",
    ],
    estimates: [
      "A 50,000-seat venue selling out in 60 s is ~800 bookings/s against one event",
      "Browsing traffic may be 100x booking traffic and is highly cacheable",
      "Holds are short-lived - a few minutes - so TTL state fits naturally",
    ],
    outline: [
      "Separate read-optimised browsing from the transactional booking path",
      "Booking takes a time-limited hold on specific seats in a transaction, then payment confirms it",
      "Holds expire automatically, returning inventory without manual cleanup",
      "Put a queue or waiting room in front of high-demand events to flatten the spike",
    ],
    api: [
      "GET /events/{id}/seats -> seat map with availability (cached, slightly stale)",
      "POST /holds {eventId, seatIds} -> {holdId, expiresAt}",
      "POST /bookings {holdId, paymentToken} -> {bookingId}",
    ],
    dataModel: [
      "seats: event_id + seat_id, state (available, held, booked), hold_id, hold_expires_at",
      "holds: id, user_id, seat_ids, expires_at",
      "bookings: id, user_id, seat_ids, payment_id, created_at",
    ],
    decisions: [
      {
        decision: "How to reserve",
        choice: "A short, explicit hold with a TTL, not a long database lock",
        tradeoff:
          "Holds let you release abandoned carts automatically, but inventory is briefly invisible to others.",
      },
      {
        decision: "Optimistic or pessimistic concurrency",
        choice: "A conditional update on seat state - optimistic, with one winner",
        tradeoff:
          "Optimistic avoids held locks but means losers retry, which needs a decent error experience under contention.",
      },
      {
        decision: "Handling the opening spike",
        choice: "A waiting room that admits users at a controlled rate",
        tradeoff:
          "Queueing is a worse experience than instant access but is what keeps the system standing - and it is more honest than timeouts.",
      },
    ],
    deepDives: [
      "Payment succeeds at the provider but your confirmation write fails. What then?",
      "How do you support 'any 4 seats together' rather than specific seats?",
      "How do you stop bots taking all the inventory?",
    ],
    pitfalls: [
      "Checking availability and then writing, without atomicity",
      "Holding a database transaction open across a payment call",
      "Caching the seat map so aggressively that users repeatedly pick taken seats",
    ],
  },
  {
    id: "distributed-cache",
    title: "Design a distributed cache",
    difficulty: "Advanced",
    themes: ["Consistent hashing", "Eviction", "Membership"],
    crux: "Spreading keys over a changing set of nodes while keeping lookups one hop and rebalancing cheap.",
    functional: [
      "get, set and delete by key with a TTL",
      "Scale by adding nodes with minimal key movement",
      "Optional replication for hot or important keys",
    ],
    nonFunctional: [
      "Sub-millisecond reads within a datacenter",
      "A node loss degrades hit rate without taking the cache down",
      "Clients find the right node without a central lookup per request",
    ],
    estimates: [
      "1M ops/s over nodes doing ~100k ops/s each is ~10-20 nodes",
      "1 TB of cached data at 1 KB/entry is ~1B entries",
      "Each node holds a slice plus replicas, so size for roughly 2x the logical data",
    ],
    outline: [
      "Place keys on a consistent hash ring with virtual nodes to even out distribution",
      "Clients hold the ring and route directly, so a read is a single hop",
      "Gossip or a coordination service propagates membership changes",
      "LRU with TTL per node; optionally replicate each key to the next node on the ring",
    ],
    api: [
      "get(key) -> value | miss",
      "set(key, value, ttl)",
      "delete(key)",
    ],
    dataModel: [
      "Per node: a hash map plus an intrusive LRU list, with sizes in bytes not entries",
      "Ring metadata: virtual node to physical node assignments, versioned",
    ],
    decisions: [
      {
        decision: "Key placement",
        choice: "Consistent hashing with virtual nodes",
        tradeoff:
          "Modulo hashing moves nearly every key when the node count changes; consistent hashing moves a fraction but needs ring metadata everywhere.",
      },
      {
        decision: "Client-side or proxy routing",
        choice: "Client-side, with the ring pushed to clients",
        tradeoff:
          "Client routing is one hop and has no bottleneck, but every client must agree on membership, and upgrades are harder.",
      },
      {
        decision: "Replication",
        choice: "Replicate hot keys only",
        tradeoff:
          "Replication protects hit rate when a node dies and spreads hot keys, but doubles memory and introduces staleness between copies.",
      },
    ],
    deepDives: [
      "A node is added. Exactly which keys move, and what happens to requests mid-move?",
      "How do you detect and mitigate a single hot key saturating one node?",
      "Two clients hold different ring versions. What do they observe?",
    ],
    pitfalls: [
      "Modulo hashing, then discovering a resize empties the cache",
      "Counting entries rather than bytes, then being surprised by memory",
      "No bound on value size, so one huge value evicts thousands of useful ones",
    ],
  },
  {
    id: "object-store",
    title: "Design an object storage service",
    difficulty: "Advanced",
    themes: ["Durability", "Metadata", "Erasure coding"],
    crux: "Achieving extreme durability economically, which means erasure coding rather than naive replication.",
    functional: [
      "Put, get and delete objects by bucket and key",
      "Multipart upload for large objects, range reads",
      "Versioning and lifecycle rules",
    ],
    nonFunctional: [
      "Very high durability - many nines",
      "Scale to exabytes and very large individual objects",
      "Read latency in the tens of milliseconds is acceptable",
    ],
    estimates: [
      "Replication x3 costs 200% overhead; 6+3 erasure coding costs 50% for similar durability",
      "Metadata is small per object but there are trillions of objects - metadata is its own scaling problem",
      "Large objects are split into chunks of tens of megabytes",
    ],
    outline: [
      "Split the data plane from the metadata plane and scale them independently",
      "Chunk objects, erasure code each chunk, spread fragments across failure domains",
      "Metadata service maps bucket and key to the chunk and fragment locations",
      "Background scrubbers verify checksums and rebuild lost fragments",
    ],
    api: [
      "PUT /{bucket}/{key}, GET /{bucket}/{key} with Range support",
      "POST /{bucket}/{key}?uploads for multipart, then part uploads and a completion call",
      "Pre-signed URLs so clients transfer bytes directly",
    ],
    dataModel: [
      "objects: bucket + key + version -> size, etag, chunk list, created_at",
      "chunks: chunk_id -> fragment locations, erasure scheme, checksums",
      "Metadata sharded by hash of bucket and key",
    ],
    decisions: [
      {
        decision: "Replication or erasure coding",
        choice: "Erasure coding for durability at a fraction of the storage cost",
        tradeoff:
          "Erasure coding needs several nodes to serve one read and makes small objects and rebuilds CPU-expensive; replication is simpler and faster.",
      },
      {
        decision: "Consistency of listings",
        choice: "Strong read-after-write for objects, eventually consistent listings",
        tradeoff:
          "Strongly consistent listing across a sharded metadata store is very costly for a rarely critical operation.",
      },
      {
        decision: "Where deletes happen",
        choice: "Mark deleted, reclaim space asynchronously",
        tradeoff:
          "Space is not freed immediately and tombstones accumulate, but deletes stay fast and versioning stays possible.",
      },
    ],
    deepDives: [
      "Trace a 5 GB multipart upload, including a failure on part 7.",
      "A disk fails. How is the lost fragment rebuilt, and what does it cost?",
      "Why is storing a trillion 1 KB objects harder than a billion 1 MB objects?",
    ],
    pitfalls: [
      "Treating metadata as a side concern - at this scale it is the hard part",
      "Erasure coding tiny objects, where overhead exceeds the data",
      "No background integrity checking, so silent corruption goes unnoticed",
    ],
  },
  {
    id: "collaborative-editor",
    title: "Design a collaborative document editor",
    difficulty: "Advanced",
    themes: ["OT vs CRDT", "Convergence", "Presence"],
    crux: "Concurrent edits to the same text must converge to one document regardless of the order they arrive.",
    functional: [
      "Multiple users edit a document simultaneously and see each other's changes live",
      "Cursors and selections, comments, revision history",
      "Offline editing that reconciles on reconnect",
    ],
    nonFunctional: [
      "Local edits feel instant; remote edits appear within a few hundred milliseconds",
      "All clients converge on the same document - non-negotiable",
      "No edit is lost, including across disconnections",
    ],
    estimates: [
      "An active document might see 10 edits/s across collaborators",
      "Edits are tiny but frequent - batch them into frames rather than one message per keystroke",
      "History grows without bound, so snapshot periodically and compact",
    ],
    outline: [
      "Clients apply edits locally first, then send operations over a WebSocket",
      "A per-document server process orders incoming operations and broadcasts them",
      "Resolve concurrency with operational transformation or a CRDT",
      "Persist an operation log plus periodic snapshots so loading is a snapshot plus a short tail",
    ],
    api: [
      "WebSocket: op, ack, presence, cursor frames",
      "GET /documents/{id} -> latest snapshot plus version",
      "GET /documents/{id}/history",
    ],
    dataModel: [
      "operations: document_id + version -> op payload, author, timestamp",
      "snapshots: document_id + version -> full content",
      "presence: ephemeral, in memory, TTL-based",
    ],
    decisions: [
      {
        decision: "OT or CRDT",
        choice: "OT with a central server, or a CRDT if offline and peer-to-peer matter",
        tradeoff:
          "OT needs a central ordering authority but keeps documents compact; CRDTs work without a server yet carry per-character metadata that bloats the document.",
      },
      {
        decision: "Document ownership",
        choice: "One server process owns a document at a time",
        tradeoff:
          "Single ownership makes ordering trivial and is a failover problem; sharding by document makes it tractable.",
      },
      {
        decision: "History retention",
        choice: "Snapshot periodically and compact old operations",
        tradeoff:
          "Compaction loses fine-grained undo history in exchange for bounded storage and fast loads.",
      },
    ],
    deepDives: [
      "Two users type at the same position simultaneously. Walk through convergence.",
      "A user edits offline for an hour then reconnects. What happens?",
      "Why do CRDTs grow, and what do implementations do about it?",
    ],
    pitfalls: [
      "Last-write-wins on the whole document, which silently discards work",
      "Sending one message per keystroke instead of batching",
      "Treating presence and cursors as durable state",
    ],
  },
  {
    id: "click-aggregator",
    title: "Design an ad click aggregator",
    difficulty: "Advanced",
    themes: ["Streaming", "Windowing", "Exactly-once"],
    crux: "Counting an enormous event stream accurately enough to bill on, while also showing near-real-time numbers.",
    functional: [
      "Ingest click events, aggregate by ad, campaign and time window",
      "Near-real-time dashboards plus accurate daily totals for billing",
      "Support late-arriving events and fraud filtering",
    ],
    nonFunctional: [
      "Billing figures must be correct and reproducible",
      "Dashboards within a minute or so",
      "Absorb bursts without dropping events",
    ],
    estimates: [
      "1B clicks/day is ~12,000 events/s average, far higher at peak",
      "100 bytes/event x 1B is ~100 GB/day raw",
      "Aggregates are tiny by comparison - minutes x ads, not raw events",
    ],
    outline: [
      "Ingest into a partitioned log, partitioned by ad ID so one ad's events stay ordered",
      "A stream processor aggregates into tumbling windows, keyed by ad and minute",
      "Write aggregates to a store the dashboard reads; keep raw events in cold storage for reprocessing",
      "Run a slower batch job over raw events to produce the authoritative billing numbers",
    ],
    api: [
      "POST /events {adId, userId, timestamp, context} - fire and forget",
      "GET /campaigns/{id}/metrics?from=&to=&granularity=",
    ],
    dataModel: [
      "Raw events in object storage, partitioned by date and hour",
      "aggregates: (ad_id, window_start) -> count, unique_users estimate",
      "Dedupe keys on event IDs within a bounded window",
    ],
    decisions: [
      {
        decision: "Stream or batch",
        choice: "Both - streaming for freshness, batch for correctness",
        tradeoff:
          "Running two paths means two implementations that must agree; a single streaming path is simpler but harder to make billing-accurate and to reprocess.",
      },
      {
        decision: "Handling duplicates",
        choice: "Event IDs plus idempotent aggregation within a window",
        tradeoff:
          "Dedupe state is bounded by the window, so a duplicate arriving a day late slips through unless batch catches it.",
      },
      {
        decision: "Late events",
        choice: "A watermark with a grace period, then corrections via batch",
        tradeoff:
          "A longer grace period delays finality; a shorter one means more corrections after the fact.",
      },
    ],
    deepDives: [
      "An event arrives six hours late. Which numbers change, and when?",
      "How do you count unique users without storing every user ID per ad?",
      "A consumer falls an hour behind. How do you catch up without losing ordering?",
    ],
    pitfalls: [
      "Incrementing a row per click in a relational database",
      "Claiming exactly-once without saying where the dedupe state lives",
      "One number serving both dashboards and billing, satisfying neither",
    ],
  },
  {
    id: "payment-system",
    title: "Design a payment system",
    difficulty: "Advanced",
    themes: ["Idempotency", "Ledger", "Reconciliation"],
    crux: "Money cannot be lost or created, so every operation is idempotent, auditable and reconciled against an external truth.",
    functional: [
      "Charge a customer, handle refunds, record every state transition",
      "Integrate external payment service providers",
      "Produce statements and reconcile against provider reports",
    ],
    nonFunctional: [
      "No double charges and no lost payments, ever",
      "A complete immutable audit trail",
      "Correct behaviour when the provider times out or answers twice",
    ],
    estimates: [
      "10M payments/day is ~120/s - low volume, extreme correctness requirements",
      "Ledger entries are append-only and never deleted, so storage grows monotonically",
      "Provider webhooks arrive out of order and more than once - plan for it",
    ],
    outline: [
      "Every request carries an idempotency key; the first attempt records intent before calling out",
      "A double-entry ledger records debits and credits, append-only, as the source of truth",
      "Model the payment as an explicit state machine with legal transitions only",
      "Reconcile daily against provider settlement files and flag mismatches for humans",
    ],
    api: [
      "POST /payments {amount, currency, method, idempotencyKey} -> {paymentId, status}",
      "POST /payments/{id}/refunds {amount, idempotencyKey}",
      "POST /webhooks/provider - verified, idempotent, order-independent",
    ],
    dataModel: [
      "payments: id, idempotency_key (unique), amount, currency, state, provider_ref",
      "ledger_entries: id, account, direction, amount, payment_id, created_at - append-only",
      "A state transition table recording who or what changed state and when",
    ],
    decisions: [
      {
        decision: "Preventing double charges",
        choice: "A unique idempotency key, written before the provider call",
        tradeoff:
          "Requires durable state on the write path and a clear policy for a retry whose first attempt is still in flight.",
      },
      {
        decision: "Balance as a column or derived from a ledger",
        choice: "Derived from an append-only ledger, with periodic snapshots",
        tradeoff:
          "Deriving is auditable and correct but costs a sum, so you snapshot - a mutable balance column is fast and loses history.",
      },
      {
        decision: "Spanning services",
        choice: "A saga with explicit compensating refunds",
        tradeoff:
          "No isolation, so intermediate states are visible, and every compensation must be built and tested.",
      },
    ],
    deepDives: [
      "The provider call times out. You do not know if it succeeded. What now?",
      "The same webhook arrives three times, out of order. How is state kept correct?",
      "Reconciliation shows the provider charged someone you have no record of. What happens?",
    ],
    pitfalls: [
      "Storing a mutable balance with no ledger behind it",
      "Trusting webhooks to arrive once, in order",
      "Using floating point for money instead of minor units or decimals",
    ],
  },
];
