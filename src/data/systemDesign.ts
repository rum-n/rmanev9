export type FrameworkStep = {
  minutes: string;
  title: string;
  detail: string;
  watchFor: string;
};

/** The order to work in, and roughly how long each part should take. */
export const framework: FrameworkStep[] = [
  {
    minutes: "5 min",
    title: "Clarify requirements",
    detail:
      "Separate functional (what it does) from non-functional (scale, latency, consistency, availability). Name what you are explicitly cutting - read-only, single region, no payments - and get agreement before designing.",
    watchFor:
      "Designing before you know the read:write ratio. It decides almost every later choice.",
  },
  {
    minutes: "5 min",
    title: "Estimate scale",
    detail:
      "Users, requests per second, storage per year, bandwidth. Round aggressively: one day is about 100,000 seconds. State the peak multiplier you assume over the average.",
    watchFor:
      "Precision theatre. Nobody checks your arithmetic, but they do check whether the number changed your design.",
  },
  {
    minutes: "5 min",
    title: "Sketch the API",
    detail:
      "A handful of endpoints or RPCs with their parameters and return shapes. This pins down the contract and often exposes a missing requirement.",
    watchFor:
      "Forgetting pagination, idempotency keys, and who authenticates the caller.",
  },
  {
    minutes: "5 min",
    title: "Model the data",
    detail:
      "Entities, relationships, and the access patterns that matter. Choose a store because of an access pattern, not because of a brand name.",
    watchFor:
      "Picking NoSQL without saying which query it makes cheap and which it makes impossible.",
  },
  {
    minutes: "10 min",
    title: "Draw the high-level design",
    detail:
      "Client, edge, services, stores, async paths. Then walk one write and one read end to end through the boxes you drew.",
    watchFor:
      "Boxes with no arrows, or arrows you cannot explain. Trace a real request out loud.",
  },
  {
    minutes: "10 min",
    title: "Deep dive",
    detail:
      "Pick the one or two components where the problem actually lives and go deeper: the partitioning scheme, the fan-out, the consistency boundary. Let the interviewer steer if they have a preference.",
    watchFor:
      "Spreading thin across everything. Depth on the hard part beats breadth on the easy parts.",
  },
  {
    minutes: "5 min",
    title: "Bottlenecks and tradeoffs",
    detail:
      "Where it breaks first, what you would monitor, what you would do at ten times the load, and which requirement you would relax under pressure.",
    watchFor:
      "Claiming the design has no weaknesses. Naming them yourself is the strongest signal available.",
  },
];

export type ConceptCategory =
  | "Networking"
  | "Storage"
  | "Caching"
  | "Consistency"
  | "Async"
  | "Reliability";

export type Concept = {
  id: string;
  name: string;
  category: ConceptCategory;
  definition: string;
  useWhen: string;
  /** What it costs you. The part most prep material leaves out. */
  tradeoff: string;
  followUp: string;
};

export const conceptCategories: ConceptCategory[] = [
  "Networking",
  "Storage",
  "Caching",
  "Consistency",
  "Async",
  "Reliability",
];

export const concepts: Concept[] = [
  {
    id: "load-balancer",
    name: "Load balancer (L4 vs L7)",
    category: "Networking",
    definition:
      "Distributes requests across healthy instances. L4 routes on TCP/IP; L7 reads the request and can route on path, header or cookie.",
    useWhen:
      "Any time you have more than one instance of anything. L7 when you need path-based routing, TLS termination or request-level retries.",
    tradeoff:
      "L7 costs CPU and adds latency because it parses the request; L4 is faster but cannot make content-based decisions.",
    followUp: "How does it know an instance is unhealthy, and how fast?",
  },
  {
    id: "cdn",
    name: "CDN",
    category: "Networking",
    definition:
      "Geographically distributed caches that serve content from a point of presence near the user.",
    useWhen:
      "Static assets, images, video segments, and any cacheable response with a global audience.",
    tradeoff:
      "Invalidation becomes a distributed problem. Stale content at the edge is the usual cause of 'I deployed but nothing changed'.",
    followUp: "How do you invalidate a file that is already cached worldwide?",
  },
  {
    id: "api-gateway",
    name: "API gateway",
    category: "Networking",
    definition:
      "A single entry point that handles auth, rate limiting, routing and request shaping in front of many services.",
    useWhen:
      "More than a couple of backend services, or when clients should not know your internal topology.",
    tradeoff:
      "A shared choke point and a deployment dependency for every team behind it.",
    followUp: "What happens to the whole system when the gateway degrades?",
  },
  {
    id: "push-vs-pull",
    name: "WebSockets, SSE and long polling",
    category: "Networking",
    definition:
      "Three ways to get server-initiated data to a client: full duplex sockets, one-way server-sent events, or held-open HTTP requests.",
    useWhen:
      "WebSockets for chat and collaboration; SSE for one-way feeds like notifications; long polling as the compatible fallback.",
    tradeoff:
      "Persistent connections consume server memory and complicate load balancing, since connections are stateful and long-lived.",
    followUp: "A million idle connections - where does that cost actually land?",
  },
  {
    id: "sql-vs-nosql",
    name: "Relational vs non-relational",
    category: "Storage",
    definition:
      "Relational stores give you joins, constraints and transactions; document and wide-column stores give you horizontal scale and flexible shape.",
    useWhen:
      "Relational unless you can name the specific access pattern or scale requirement that breaks it.",
    tradeoff:
      "NoSQL buys write throughput and scale by giving up joins and multi-row transactions, pushing that work into your application.",
    followUp: "Which query gets slow at ten times the data?",
  },
  {
    id: "sharding",
    name: "Sharding and partitioning",
    category: "Storage",
    definition:
      "Splitting one logical dataset across many machines by a partition key, either by range or by hash.",
    useWhen:
      "A single node can no longer hold the data or absorb the write rate.",
    tradeoff:
      "Cross-shard queries and transactions become expensive or impossible, and a badly chosen key creates hot shards.",
    followUp: "What is your partition key, and what query does it ruin?",
  },
  {
    id: "replication",
    name: "Replication",
    category: "Storage",
    definition:
      "Keeping copies of data on multiple nodes: single-leader, multi-leader, or leaderless.",
    useWhen:
      "You need read scale, failover, or data close to users in another region.",
    tradeoff:
      "Asynchronous replication means read-your-own-writes breaks; synchronous replication means a slow replica slows every write.",
    followUp: "A user writes then immediately reads a replica. What do they see?",
  },
  {
    id: "indexing",
    name: "Indexing",
    category: "Storage",
    definition:
      "A secondary structure that turns a table scan into a lookup, usually a B-tree or an inverted index.",
    useWhen: "Any query you run often that filters or sorts on a column.",
    tradeoff:
      "Every index slows writes and takes space, because each insert must update each index.",
    followUp: "You added five indexes. What happened to your write latency?",
  },
  {
    id: "object-storage",
    name: "Object storage",
    category: "Storage",
    definition:
      "Flat key-to-blob storage with HTTP access, built for durability and size rather than low latency.",
    useWhen:
      "Images, video, backups, logs - anything large, immutable and served by key.",
    tradeoff:
      "No partial updates and no queries. Latency is tens of milliseconds, so never put it on a hot read path without a CDN.",
    followUp: "How does a client upload a 2GB file without it passing through your API?",
  },
  {
    id: "lsm-vs-btree",
    name: "LSM tree vs B-tree",
    category: "Storage",
    definition:
      "B-trees update pages in place; LSM trees append to memory then compact sorted files on disk.",
    useWhen:
      "LSM for write-heavy workloads like time series and event logs; B-tree for read-heavy transactional workloads.",
    tradeoff:
      "LSM gives fast writes but suffers read amplification and unpredictable compaction pauses.",
    followUp: "Why is Cassandra fast at writes and Postgres fast at point reads?",
  },
  {
    id: "bloom-filter",
    name: "Bloom filter",
    category: "Storage",
    definition:
      "A small probabilistic structure that answers 'definitely not present' or 'possibly present'.",
    useWhen:
      "Avoiding an expensive lookup - a disk seek, a network call - for keys that do not exist.",
    tradeoff:
      "False positives are possible and you cannot delete entries from a standard one.",
    followUp: "What do you do with a 'possibly present' answer?",
  },
  {
    id: "cdc",
    name: "Change data capture",
    category: "Storage",
    definition:
      "Streaming a database's commit log as events so other systems can react to writes.",
    useWhen:
      "Keeping a search index, cache or analytics store in sync without dual writes.",
    tradeoff:
      "Consumers see eventual consistency, and schema changes in the source ripple downstream.",
    followUp: "Why is this better than writing to the database and the index in one request?",
  },
  {
    id: "cache-patterns",
    name: "Cache-aside, write-through, write-back",
    category: "Caching",
    definition:
      "Cache-aside: the app fills the cache on a miss. Write-through: writes go through the cache to the store. Write-back: writes land in the cache and flush later.",
    useWhen:
      "Cache-aside as the default. Write-through when reads must never be stale. Write-back only when you can tolerate losing recent writes.",
    tradeoff:
      "Cache-aside leaves a window of staleness; write-back risks data loss if the cache dies before flushing.",
    followUp: "Where does the stale window come from in cache-aside?",
  },
  {
    id: "eviction",
    name: "Eviction and TTL",
    category: "Caching",
    definition:
      "How a full cache decides what to drop: least recently used, least frequently used, or simply expiry.",
    useWhen:
      "LRU for general workloads, LFU when a small set of keys dominates, TTL whenever staleness is bounded by time.",
    tradeoff:
      "LRU is defeated by a large scan that evicts everything useful; aggressive TTLs trade hit rate for freshness.",
    followUp: "A nightly batch job reads every row. What does it do to your hit rate?",
  },
  {
    id: "stampede",
    name: "Cache stampede",
    category: "Caching",
    definition:
      "A popular key expires and thousands of concurrent requests all miss and hit the database at once.",
    useWhen:
      "Any high-traffic cached key. Mitigate with a lock so one request refills, serving stale meanwhile, plus jittered TTLs.",
    tradeoff:
      "Locking adds latency for one unlucky request; serving stale means serving stale.",
    followUp: "Why does adding jitter to TTLs help here?",
  },
  {
    id: "hot-key",
    name: "Hot key and hot shard",
    category: "Caching",
    definition:
      "One key or partition receives a disproportionate share of traffic and saturates a single node.",
    useWhen:
      "Celebrity accounts, viral posts, a single popular product. Fix by splitting the key, adding a local cache layer, or replicating that key.",
    tradeoff:
      "Key splitting complicates reads, since you must now fan out and merge.",
    followUp: "A user with 100 million followers posts. Which component melts?",
  },
  {
    id: "cap",
    name: "CAP and PACELC",
    category: "Consistency",
    definition:
      "Under a network partition you choose consistency or availability. PACELC adds the normal case: even without partitions you trade latency against consistency.",
    useWhen:
      "Justifying a store choice. The honest framing is per-operation, not per-database.",
    tradeoff:
      "Treating it as a binary label for a whole system. Most real stores let you pick per read or per write.",
    followUp: "Which operations in your design can tolerate a stale read?",
  },
  {
    id: "consistency-models",
    name: "Strong vs eventual consistency",
    category: "Consistency",
    definition:
      "Strong: every read sees the latest write. Eventual: replicas converge, so reads may be stale. In between sit read-your-writes and monotonic reads.",
    useWhen:
      "Strong for balances, inventory and uniqueness. Eventual for feeds, counts and recommendations.",
    tradeoff:
      "Strong consistency costs cross-node coordination on the critical path, which means latency and reduced availability.",
    followUp: "Which fields in your data model genuinely need strong consistency?",
  },
  {
    id: "quorum",
    name: "Quorums",
    category: "Consistency",
    definition:
      "With N replicas, requiring W acknowledgements on write and R on read. If R + W > N a read overlaps a write and sees it.",
    useWhen:
      "Leaderless stores where you want to tune the consistency and latency balance per operation.",
    tradeoff:
      "Higher R or W means more latency and less tolerance for node failure.",
    followUp: "With N=3, what do W=1 and R=1 give you, and what do they cost?",
  },
  {
    id: "consistent-hashing",
    name: "Consistent hashing",
    category: "Consistency",
    definition:
      "Maps keys and nodes onto a ring so that adding or removing a node moves only a small fraction of keys.",
    useWhen:
      "Distributed caches and leaderless stores where the node count changes.",
    tradeoff:
      "Plain hashing distributes unevenly, so you need virtual nodes - more bookkeeping - to balance load.",
    followUp: "With plain modulo hashing, what happens when you add one node?",
  },
  {
    id: "idempotency",
    name: "Idempotency",
    category: "Consistency",
    definition:
      "An operation that can be applied repeatedly with the same result, usually via a client-supplied key stored server-side.",
    useWhen:
      "Any write that a client may retry: payments, orders, message sends. Mandatory with at-least-once delivery.",
    tradeoff:
      "You must store and expire the keys, which is extra state on the write path.",
    followUp: "A payment request times out and the client retries. Charged twice?",
  },
  {
    id: "saga",
    name: "Sagas and distributed transactions",
    category: "Consistency",
    definition:
      "Instead of one transaction across services, a sequence of local transactions with compensating actions for rollback.",
    useWhen:
      "A business operation spans services and two-phase commit is too slow or unavailable.",
    tradeoff:
      "No isolation: intermediate states are visible, and compensations must be written and tested for every step.",
    followUp: "Step three fails. What exactly undoes steps one and two?",
  },
  {
    id: "consensus",
    name: "Consensus and leader election",
    category: "Consistency",
    definition:
      "Protocols like Raft and Paxos that let a cluster agree on a value or a leader despite failures.",
    useWhen:
      "Configuration, metadata, locks and leader election - small, critical state.",
    tradeoff:
      "Every decision costs a majority round trip, so throughput is low. Never put bulk data through it.",
    followUp: "Why keep application data out of etcd or ZooKeeper?",
  },
  {
    id: "queue-vs-log",
    name: "Queue vs log",
    category: "Async",
    definition:
      "A queue deletes a message once consumed. A log keeps an ordered, replayable record that many consumers read independently.",
    useWhen:
      "Queue for work distribution with one logical consumer; log when you need replay, ordering, or several independent consumers.",
    tradeoff:
      "Logs give ordering only within a partition, and partition count caps consumer parallelism.",
    followUp: "You need to reprocess last week's events. Which one lets you?",
  },
  {
    id: "delivery-semantics",
    name: "Delivery semantics",
    category: "Async",
    definition:
      "At-most-once may drop, at-least-once may duplicate, exactly-once requires coordination and is usually at-least-once plus idempotency.",
    useWhen:
      "At-least-once plus idempotent consumers is the practical default for almost everything.",
    tradeoff:
      "True exactly-once needs transactional coupling between broker and consumer state, which costs throughput.",
    followUp: "How do you get effectively-once without the broker supporting it?",
  },
  {
    id: "backpressure",
    name: "Backpressure",
    category: "Async",
    definition:
      "Letting a slow consumer signal upstream to slow down, rather than buffering without limit.",
    useWhen:
      "Any pipeline where producers can outpace consumers, which is most of them.",
    tradeoff:
      "You must decide what to do when full: block, shed load, or spill. All three are visible to users.",
    followUp: "The queue is growing without bound. What is your policy?",
  },
  {
    id: "outbox",
    name: "Transactional outbox",
    category: "Async",
    definition:
      "Write the event to a table in the same transaction as the state change, then publish it from that table.",
    useWhen:
      "You must update a database and publish an event without losing either.",
    tradeoff:
      "Adds a relay process and makes publication asynchronous, so consumers lag the write.",
    followUp: "Why not just commit the row and then publish to Kafka?",
  },
  {
    id: "rate-limiting",
    name: "Rate limiting",
    category: "Reliability",
    definition:
      "Token bucket allows bursts up to a cap; leaky bucket smooths to a constant rate; sliding window counts over a moving interval.",
    useWhen:
      "Protecting shared resources and enforcing per-tenant fairness. Token bucket is the usual default.",
    tradeoff:
      "Distributed enforcement needs shared state, so you choose between a central store's latency and local counters' inaccuracy.",
    followUp: "Ten gateway nodes, one global limit. Where does the counter live?",
  },
  {
    id: "circuit-breaker",
    name: "Circuit breaker",
    category: "Reliability",
    definition:
      "After a threshold of failures, stop calling a failing dependency and fail fast, probing occasionally to recover.",
    useWhen:
      "Any synchronous call to a dependency that can get slow, which is worse than it being down.",
    tradeoff:
      "Tuning is genuinely hard: too sensitive and you break on noise, too lax and you exhaust your thread pool anyway.",
    followUp: "Why is a slow dependency more dangerous than a dead one?",
  },
  {
    id: "retries",
    name: "Retries, backoff and jitter",
    category: "Reliability",
    definition:
      "Retrying failed requests with exponentially growing delays plus randomness to avoid synchronised waves.",
    useWhen:
      "Transient failures, on idempotent operations only.",
    tradeoff:
      "Retries multiply load exactly when a system is already struggling, and naive retries at every layer compound.",
    followUp: "Three layers each retry three times. How many calls hit the bottom?",
  },
  {
    id: "degradation",
    name: "Graceful degradation and load shedding",
    category: "Reliability",
    definition:
      "Dropping or simplifying non-essential work under load so the core path keeps serving.",
    useWhen:
      "Any system with a clear core function and optional extras like recommendations or counts.",
    tradeoff:
      "You must rank features by importance in advance, and someone must own that ranking.",
    followUp: "At 3x expected traffic, what do you turn off first?",
  },
  {
    id: "observability",
    name: "Observability",
    category: "Reliability",
    definition:
      "Metrics for aggregate trends, logs for individual events, traces for a request's path across services.",
    useWhen:
      "Always. In an interview, naming the specific signal you would alert on is the useful part.",
    tradeoff:
      "Cardinality and volume cost real money, and per-request tracing adds overhead.",
    followUp: "Why alert on p99 latency rather than the average?",
  },
];

export type NumberFact = {
  label: string;
  value: string;
  note?: string;
};

export type NumberGroup = {
  title: string;
  caveat: string;
  facts: NumberFact[];
};

export const numbers: NumberGroup[] = [
  {
    title: "Latency",
    caveat:
      "Orders of magnitude, not benchmarks. The useful part is the ratio between lines.",
    facts: [
      { label: "L1 cache reference", value: "~1 ns" },
      { label: "Main memory reference", value: "~100 ns", note: "100x L1" },
      { label: "Read 1 MB sequentially from memory", value: "~3 us" },
      { label: "SSD random read", value: "~16 us" },
      { label: "Round trip within one datacenter", value: "~0.5 ms" },
      { label: "Read 1 MB sequentially from SSD", value: "~1 ms" },
      { label: "HDD seek", value: "~2 ms", note: "~100x an SSD read" },
      { label: "Round trip Europe to US east coast", value: "~80 ms" },
      { label: "Round trip Europe to Australia", value: "~250 ms", note: "Physics - no cache fixes this" },
    ],
  },
  {
    title: "Capacity rules of thumb",
    caveat:
      "Deliberately round. Pick the figure that makes the arithmetic easy and say you are rounding.",
    facts: [
      { label: "Seconds in a day", value: "~100,000", note: "86,400, always round up" },
      { label: "1 million daily actions", value: "~12 QPS average", note: "Divide by 100,000" },
      { label: "Peak over average", value: "2-3x", note: "State your assumption" },
      { label: "1 KB x 1 million per day", value: "~1 GB/day", note: "~365 GB/year" },
      { label: "One relational node, simple queries", value: "~5-10k QPS" },
      { label: "One Redis node", value: "~100k ops/s" },
      { label: "One Kafka partition", value: "~10 MB/s", note: "Partitions cap consumer parallelism" },
      { label: "Characters per tweet-sized post", value: "~300 bytes", note: "Handy for feed estimates" },
    ],
  },
];
