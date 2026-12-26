export type ProjectMedia = {
  kind: "image" | "video";
  src: string | null;
  alt: string;
  caption: string;
  showPlaceholder?: boolean;
  description?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tldr: [string, string];
  heroMedia: ProjectMedia;
  facts: { role: string; scope: string; timeline: string };
  intro: { statement: string; responsibility: string };
  goal: { items: { heading: string; description: string }[]; questions: [string, string] };
  solution: ProjectMedia;
  idea: { heading: string; body: string; media: ProjectMedia };
  usersAndRoles: { roles: string[]; dataFlow: string };
  journey: { heading: string; body: string; media: ProjectMedia }[];
  designSystem: { heading: string; subsections: { heading: string; body: string }[] };
  learnings: { heading: string; sentences: [string, string] }[];
  next: { slug: string; title: string };
};

export const projects: Project[] = [
  {
    slug: "meshcompute",
    title: "MeshCompute",
    subtitle: "A distributed task coordinator with two independent workers.",
    tldr: [
      "Built a distributed task coordinator using PostgreSQL transactional claims and lease-based scheduling.",
      "Added worker heartbeats and failure recovery with retries, lease expiration, and attempt-number fencing.",
    ],
    heroMedia: {
      kind: "image",
      src: "/work/meshcompute-sky-stall.webp",
      alt: "MeshCompute illustrated project cover",
      caption: "From a single request to distributed execution — MeshCompute coordinates independent workers through a durable task-processing system.",
    },
    facts: {
      role: "Project creator and developer",
      scope: "Coordinator, worker execution, PostgreSQL persistence, scheduling, APIs and tests; plus a separate browser-based simulator.",
      timeline: "Spring 2024",
    },
    intro: {
      statement: "A distributed task coordinator with two independent workers.",
      responsibility: "Built the coordinator and worker flow with PostgreSQL transactional claims, lease-based scheduling, heartbeats, authenticated HTTP coordination, and recovery mechanisms.",
    },
    goal: {
      items: [
        {
          heading: "Make distributed execution reliable",
          description: "Build a system where tasks survive process restarts and can be reassigned when workers fail, without losing persisted job state.",
        },
        {
          heading: "Make parallel processing manageable",
          description: "Allow a coordinator to divide larger jobs into smaller tasks, distribute them across independent workers and combine their results.",
        },
      ],
      questions: [
        "How might we coordinate multiple independent workers without losing task ownership or consistency when processes fail?",
        "How might we make distributed task execution observable, recoverable and predictable using durable storage?",
      ],
    },
    solution: {
      kind: "image",
      src: null,
      alt: "MeshCompute architecture diagram",
      caption: "",
      showPlaceholder: false,
      description: "A FastAPI coordinator validates and plans jobs, then persists tasks in PostgreSQL and assigns them to independent workers. Workers claim tasks transactionally, execute registered handlers in child processes and report results. The coordinator validates each attempt and aggregates successful outputs; leases, heartbeats, bounded retries and attempt fencing support recovery when workers fail.",
    },
    idea: {
      heading: "Beyond an in-memory task queue",
      body: "Most basic queue examples demonstrate how to send work from one process to another. Distributed execution becomes more interesting when workers can disappear, tasks need retries, and multiple processes compete for the same work. MeshCompute explores these problems through a real implementation using PostgreSQL as the durable coordination layer. It combines transactional task claims, worker leases, heartbeats, retry policies and attempt fencing so independent processes can execute work without blindly trusting their current state.",
      media: { kind: "image", src: null, alt: "MeshCompute worker and coordinator illustration", caption: "", showPlaceholder: false },
    },
    usersAndRoles: {
      roles: [
        "Client — submits jobs through the REST API with a registered job type and input reference; may provide priority, dependencies and capabilities, then receives a job ID to track execution.",
        "Coordinator — validates and plans jobs, splits them into tasks, persists them in PostgreSQL, assigns work to eligible workers, manages leases and retries, and validates and aggregates results.",
        "Workers — register with individual credentials, poll for tasks, execute registered handlers in child processes, renew leases with heartbeats, and report completion or failure.",
      ],
      dataFlow: "A client submits a job to the coordinator. The coordinator validates and splits it, then stores the tasks in PostgreSQL. A worker atomically claims a task, executes it, and reports the attempt to the coordinator. The coordinator validates the attempt and updates PostgreSQL; after all tasks complete, it makes the merged result available through the API.",
    },
    journey: [
      {
        heading: "Job submission",
        body: "A client sends a job request through the FastAPI endpoint. The coordinator validates the input and resolves the requested handler from its registered handler list.",
        media: { kind: "image", src: null, alt: "Job request entering the coordinator", caption: "", showPlaceholder: false },
      },
      {
        heading: "Planning and persistence",
        body: "The coordinator splits the job into smaller tasks and stores them in PostgreSQL. Dependencies, priorities and task metadata are persisted transactionally.",
        media: { kind: "image", src: null, alt: "A job becoming multiple database task records", caption: "", showPlaceholder: false },
      },
      {
        heading: "Worker assignment",
        body: "Independent workers poll the coordinator for available work. PostgreSQL row locking with SKIP LOCKED prevents concurrent workers from claiming the same task.",
        media: { kind: "image", src: null, alt: "Tasks distributed to independent workers", caption: "", showPlaceholder: false },
      },
      {
        heading: "Task execution",
        body: "Workers execute registered handlers in child processes. Heartbeats renew active leases while task results and execution duration are reported to the coordinator.",
        media: { kind: "image", src: null, alt: "A worker executing a task and sending a heartbeat", caption: "", showPlaceholder: false },
      },
      {
        heading: "Failure recovery",
        body: "When a worker stops responding, its lease can expire. The coordinator requeues eligible tasks, applies bounded retries and uses attempt-number fencing to reject stale results.",
        media: { kind: "image", src: null, alt: "A task reassigned after a worker lease expires", caption: "", showPlaceholder: false },
      },
      {
        heading: "Result aggregation",
        body: "Once all tasks complete successfully, the coordinator combines their outputs in task-index order and makes the final job result available through the API.",
        media: { kind: "image", src: null, alt: "Multiple task results combined into one final output", caption: "", showPlaceholder: false },
      },
    ],
    designSystem: {
      heading: "Engineering decisions",
      subsections: [
        {
          heading: "Durable coordination",
          body: "PostgreSQL acts as the source of truth for job and task state. Transactional claims, row locking and the transactional outbox keep important state changes consistent.",
        },
        {
          heading: "Fault-tolerant execution",
          body: "Workers use leases, heartbeats, bounded retries and attempt-number fencing. Execution is at least once: fencing rejects stale state reports but cannot prevent duplicate external side effects. Child-process execution also provides timeouts and platform-supported resource limits.",
        },
      ],
    },
    learnings: [
      {
        heading: "Designing for failure",
        sentences: ["Distributed systems cannot assume every worker will remain available.", "I learned to design around worker crashes, expired leases and retryable failures instead of treating them as exceptional situations."],
      },
      {
        heading: "Database transactions matter",
        sentences: ["Task assignment needs to be atomic when multiple workers compete for the same work.", "PostgreSQL transactions and SKIP LOCKED helped me understand how database-level coordination prevents conflicting claims."],
      },
      {
        heading: "Ownership and consistency",
        sentences: ["A worker completing a task does not automatically mean its result is still valid.", "Attempt-number fencing taught me how to reject stale reports after a task has been reassigned."],
      },
      {
        heading: "Observability is part of the system",
        sentences: ["Building a distributed system also means understanding what is happening inside it.", "Metrics, lifecycle events, health checks and the transactional outbox helped me think beyond simply making the core execution work."],
      },
    ],
    next: { slug: "routemesh", title: "RouteMesh" },
  },
  {
    slug: "routemesh",
    title: "RouteMesh",
    subtitle: "An asynchronous HTTP reverse proxy for three backend services.",
    tldr: [
      "Engineered an asynchronous HTTP reverse proxy routing traffic across three backend services with six strategies.",
      "Implemented health-aware fault tolerance using active probes, circuit breakers, rolling outlier ejection, and bounded retries.",
    ],
    heroMedia: {
      kind: "image",
      src: "/work/routemesh-sakura-crossing.webp",
      alt: "RouteMesh illustrated project cover",
      caption: "An observable application-level reverse proxy with explainable routing decisions and bounded resilience controls.",
    },
    facts: {
      role: "Software Engineer",
      scope: "Health-aware routing, streaming HTTP forwarding, bounded retries and concurrency, circuit breakers, metrics and operations API",
      timeline: "Spring 2025",
    },
    intro: {
      statement: "An asynchronous HTTP reverse proxy with multiple traffic-routing strategies.",
      responsibility: "Engineered routing across three backend services and added health-aware fault tolerance with probes, circuit breakers, rolling outlier ejection, and bounded retry budgets.",
    },
    goal: {
      items: [
        {
          heading: "Make routing decisions explainable",
          description: "Route requests to configured healthy backends and record why each backend was selected.",
        },
        {
          heading: "Keep resilience controls bounded",
          description: "Handle backend failures with health checks, circuit breakers, bounded retries and concurrency controls without making the proxy's behavior opaque.",
        },
      ],
      questions: [
        "How might we show why a proxy selected a backend and how routing behavior changes under synthetic failures?",
        "How might we preserve streaming requests while keeping retries and concurrency bounded?",
      ],
    },
    solution: {
      kind: "image",
      src: null,
      alt: "RouteMesh request and operations architecture",
      caption: "",
      showPlaceholder: false,
      description: "Client requests enter the proxy data listener, pass through admission and routing policy, then stream through the HTTP forwarder to a configured backend. Health checks and circuit breakers feed routing state. A separate operations app exposes authenticated controls, metrics and the decision stream. The browser simulator uses seeded local data and does not call the proxy.",
    },
    idea: {
      heading: "Make proxy behavior inspectable",
      body: "A reverse proxy can route successfully and still leave operators guessing why one backend was selected or how a policy reacts when a backend becomes unhealthy. RouteMesh records routing decisions and pairs health-aware routing with bounded resilience controls. It also keeps operational controls on a separate authenticated listener and treats its browser simulator as a separate lab, not as a live connection to the proxy.",
      media: { kind: "image", src: null, alt: "RouteMesh routing policy illustration", caption: "", showPlaceholder: false },
    },
    usersAndRoles: {
      roles: [
        "Client — sends HTTP requests to the proxy data listener; the client does not choose an arbitrary backend URL.",
        "RouteMesh proxy — applies admission and routing policy, forwards HTTP streams to configured backends, and records decisions and metrics.",
        "Operations user — accesses the separately authenticated operations API to inspect backends, policy, decisions, metrics and the event stream.",
        "Browser simulator user — explores seeded synthetic backend signals in the separate site; the simulator does not call the proxy.",
      ],
      dataFlow: "A client request reaches the proxy, passes admission and routing policy, and is streamed to a configured backend. Health checks, circuit breakers and in-process metrics inform behavior. Operators use the separate authenticated operations listener to inspect controls and decisions; the browser simulator remains independent.",
    },
    journey: [
      {
        heading: "Receive a request",
        body: "The proxy accepts a routed HTTP request on its data listener. Clients cannot supply a backend URL; upstreams are loaded from the RouteMesh configuration.",
        media: { kind: "image", src: null, alt: "HTTP request entering the RouteMesh proxy", caption: "", showPlaceholder: false },
      },
      {
        heading: "Apply admission and routing policy",
        body: "The request passes through admission and a configured routing selector, such as round robin, least connections, latency-aware routing, P2C or weighted rotation. RouteMesh records why it selected a backend.",
        media: { kind: "image", src: null, alt: "A routing policy selecting a healthy backend", caption: "", showPlaceholder: false },
      },
      {
        heading: "Forward the HTTP stream",
        body: "The forwarder streams uploads and downloads with size and time bounds. Integration tests cover compressed response bytes and repeated response headers.",
        media: { kind: "image", src: null, alt: "Streaming request and response forwarding", caption: "", showPlaceholder: false },
      },
      {
        heading: "React to backend health",
        body: "Health probes and circuit breakers inform backend selection. Outlier ejection, retry credits, adaptive concurrency and optional safe-method hedging bound behavior during failures.",
        media: { kind: "image", src: null, alt: "Health checks and resilience controls responding to backend failures", caption: "", showPlaceholder: false },
      },
      {
        heading: "Inspect decisions and operations",
        body: "A separate operations app exposes token-protected backend and policy controls, metrics, a bounded decision log and a server-sent event stream. Its listener is distinct from the proxy data port.",
        media: { kind: "image", src: null, alt: "The separate authenticated operations interface", caption: "", showPlaceholder: false },
      },
      {
        heading: "Compare policy behavior in the simulator",
        body: "Python-generated seeded fixtures are checked against the browser simulator. The simulator illustrates synthetic signals and relative behavior; it does not call the proxy and its output is not a production throughput measurement.",
        media: { kind: "image", src: null, alt: "Seeded policy results in the separate browser simulator", caption: "", showPlaceholder: false },
      },
    ],
    designSystem: {
      heading: "Engineering decisions",
      subsections: [
        {
          heading: "Separate data and operations traffic",
          body: "Proxy requests use the data listener while admin controls and metrics use a distinct, token-protected operations listener. Compose publishes operations access only on host loopback.",
        },
        {
          heading: "Bound behavior under failure",
          body: "Health checks, circuit breakers, outlier ejection, bounded retry credits and adaptive concurrency make failure behavior explicit. Streaming size and time limits constrain request forwarding.",
        },
      ],
    },
    learnings: [
      {
        heading: "Routing should be explainable",
        sentences: ["A routing result is more useful when the system records why it selected a backend.", "Decision records make policy behavior easier to inspect alongside backend health."],
      },
      {
        heading: "Resilience needs explicit bounds",
        sentences: ["Retries and concurrency can add load while a backend is already unhealthy.", "Bounded retry credits and concurrency controls make that behavior easier to reason about."],
      },
      {
        heading: "Keep operational access separate",
        sentences: ["Proxy traffic and administrative controls have different access needs.", "A separate authenticated operations listener keeps those controls apart from routed request traffic."],
      },
      {
        heading: "A simulator is not production evidence",
        sentences: ["Synthetic backend signals help compare policies under repeatable conditions.", "They should be labeled as simulated behavior rather than production throughput or latency results."],
      },
    ],
    next: { slug: "syncmesh", title: "SyncMesh" },
  },
  {
    slug: "syncmesh",
    title: "SyncMesh",
    subtitle: "An offline-first, multi-node inventory replication system.",
    tldr: [
      "Built an offline-first inventory replication system where independent nodes process local writes and sync immutable operations over peer-to-peer HTTP.",
      "Implemented version vectors, hybrid logical clocks, and causal buffering for duplicate, out-of-order, and concurrent updates.",
    ],
    heroMedia: {
      kind: "image",
      src: "/work/syncmesh-kyoto-in-sync.webp",
      alt: "SyncMesh illustrated project cover showing Kyoto",
      caption: "An offline-first inventory replication lab for independent nodes that sync later.",
    },
    facts: {
      role: "Software Engineer",
      scope: "Offline-first inventory nodes, local SQLite writes, immutable peer operations, causal conflict handling and snapshots",
      timeline: "Spring 2026",
    },
    intro: {
      statement: "An offline-first inventory system for independent nodes that need to synchronize later.",
      responsibility: "Engineered local writes and peer-to-peer operation sync, then added causality-aware replication using version vectors, hybrid logical clocks, and causal buffering.",
    },
    goal: {
      items: [
        {
          heading: "Keep local inventory work available",
          description: "Let each node accept local inventory writes into its own SQLite database, then exchange immutable operations with peers when they can sync.",
        },
        {
          heading: "Make replication deterministic",
          description: "Track causal relationships, buffer operations that arrive out of order, and resolve field conflicts with deterministic rules.",
        },
      ],
      questions: [
        "How might independent nodes accept local writes and catch up with peers without losing causal context?",
        "How might concurrent field updates resolve consistently across an offline-first inventory network?",
      ],
    },
    solution: {
      kind: "image",
      src: null,
      alt: "SyncMesh node replication architecture",
      caption: "",
      showPlaceholder: false,
      description: "Each FastAPI node accepts local inventory writes into its own SQLite database and records immutable operations. Nodes exchange operations with peers over HTTP. Version vectors track causal context, causal buffering handles dependencies and out-of-order delivery, and deterministic field rules resolve concurrent changes. Snapshots and compaction support the replication lifecycle.",
    },
    idea: {
      heading: "Local writes first, replication after",
      body: "SyncMesh treats each node as an independent place to write inventory data. A node persists local changes in SQLite as immutable operations, then exchanges those operations with peers. Version vectors and causal buffering help nodes understand ordering, while deterministic field conflict handling makes concurrent updates resolve consistently. The project also explores snapshots and compaction as part of maintaining replicated state.",
      media: { kind: "image", src: null, alt: "SyncMesh nodes exchanging inventory operations", caption: "", showPlaceholder: false },
    },
    usersAndRoles: {
      roles: [
        "API client — reads or writes inventory through one node's local API.",
        "SyncMesh node — persists local inventory in SQLite, records immutable operations and exposes its FastAPI endpoints.",
        "Peer node — exchanges operations with another node so independent local histories can converge.",
        "Browser simulator user — explores the separate React site simulator, which does not connect to node APIs.",
      ],
      dataFlow: "A client writes to one node, which persists the change locally and records an immutable operation. Nodes exchange operations over HTTP. Version vectors carry causal context, causal buffering holds operations until their dependencies are available, and deterministic field rules resolve concurrent updates. Snapshots and compaction maintain the replicated state; the browser simulator remains separate from the node APIs.",
    },
    journey: [
      {
        heading: "Accept a local write",
        body: "A node accepts an inventory change through its API and stores the local state in its own SQLite database.",
        media: { kind: "image", src: null, alt: "A local inventory write arriving at a SyncMesh node", caption: "", showPlaceholder: false },
      },
      {
        heading: "Record an immutable operation",
        body: "The change is represented as an immutable operation so it can be exchanged with peers while retaining its causal metadata.",
        media: { kind: "image", src: null, alt: "An inventory change recorded as an immutable operation", caption: "", showPlaceholder: false },
      },
      {
        heading: "Exchange operations with peers",
        body: "Independent nodes exchange operations over HTTP and can continue accepting local writes while peers are unavailable.",
        media: { kind: "image", src: null, alt: "Two SyncMesh peers exchanging operations over HTTP", caption: "", showPlaceholder: false },
      },
      {
        heading: "Track causal order",
        body: "Version vectors describe causal context. Causal buffering holds operations when their dependencies have not arrived yet, including during out-of-order delivery.",
        media: { kind: "image", src: null, alt: "Causal metadata and buffering ordering replicated operations", caption: "", showPlaceholder: false },
      },
      {
        heading: "Resolve concurrent fields",
        body: "When updates to a field are concurrent, deterministic conflict rules provide a consistent result across nodes.",
        media: { kind: "image", src: null, alt: "Concurrent inventory field updates resolved deterministically", caption: "", showPlaceholder: false },
      },
      {
        heading: "Maintain replicated state",
        body: "Snapshots and compaction are part of the replication lifecycle. The repository also includes a separate browser simulator that does not connect to the node APIs.",
        media: { kind: "image", src: null, alt: "Snapshots and compaction in the SyncMesh replication lifecycle", caption: "", showPlaceholder: false },
      },
    ],
    designSystem: {
      heading: "Engineering decisions",
      subsections: [
        {
          heading: "Local persistence and immutable operations",
          body: "Each node owns a local SQLite database and records changes as immutable operations. Peer exchange can happen later without making one central database the source of every write.",
        },
        {
          heading: "Causal, deterministic replication",
          body: "Version vectors and causal buffering retain ordering context when operations arrive late or out of order. Deterministic field conflict handling gives nodes a repeatable way to resolve concurrent updates.",
        },
      ],
    },
    learnings: [
      {
        heading: "Local-first writes change the sync problem",
        sentences: ["Independent nodes can accept writes without waiting for a peer.", "Replication then needs to preserve enough operation history and causal context to reconcile those writes later."],
      },
      {
        heading: "Causal order needs explicit metadata",
        sentences: ["Network arrival order does not necessarily match the order in which changes depend on one another.", "Version vectors and causal buffering make those dependencies explicit."],
      },
      {
        heading: "Conflict rules should be deterministic",
        sentences: ["Concurrent updates need a repeatable resolution rule if independent nodes are to converge.", "Deterministic field conflict handling makes the chosen result consistent across replicas."],
      },
      {
        heading: "A simulator needs a clear boundary",
        sentences: ["A browser simulator can explain replication behavior without being part of the backend runtime.", "Keeping it separate from node APIs avoids presenting simulated behavior as live synchronization."],
      },
    ],
    next: { slug: "meshcompute", title: "MeshCompute" },
  },
];
