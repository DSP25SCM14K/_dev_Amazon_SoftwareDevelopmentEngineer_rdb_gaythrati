const focusPhrases = [
  "idempotent write paths that keep data durable through retry storms",
  "health checks and rollback gates that reduce blast radius before users feel it",
  "backup and restore workflows tested like production features",
  "event-driven pipelines that tolerate partial failure without losing state",
  "API latency budgets guarded by caching, queue isolation, and observability",
  "release automation that turns service ownership into a repeatable discipline"
];

const queryLines = [
  "commit -> WAL append -> replica apply -> snapshot checkpoint -> health ack",
  "retry(policy=jitter) -> idempotency_key -> write_guard -> durable_commit",
  "primary unhealthy -> promote standby -> reroute traffic -> verify replica lag",
  "backup window -> snapshot -> retention check -> restore drill -> audit trail",
  "deploy canary -> health gate -> rollback hook -> incident notes -> hardening task"
];

const projects = [
  {
    title: "Real-Time Stock Market Analysis Pipeline",
    type: "Fault-tolerant streaming pipeline",
    category: "data systems",
    tags: ["Kafka", "AWS", "Python"],
    summary: "Event-driven market-data ingestion and analytics pipeline demonstrating durable processing, partial-failure handling, and scalable data movement.",
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    featured: true
  },
  {
    title: "CME MDP 3.0 Multicast Feed Handler",
    type: "Low-latency distributed feed handler",
    category: "data systems",
    tags: ["C++", "Multicast", "Recovery"],
    summary: "CME MDP 3.0 decoder with gap detection and recovery, focused on deterministic parsing and reliable operation under load.",
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    featured: true
  },
  {
    title: "Voting App",
    type: "Kubernetes service stack",
    category: "systems product",
    tags: ["Kubernetes", "Docker", "Services"],
    summary: "Distributed application demonstrating service composition, deployment boundaries, container orchestration, and runtime ownership.",
    source: "https://github.com/devthedevil/Kubernetes-K8",
    featured: true
  },
  {
    title: "Experimental Operating System",
    type: "OS internals",
    category: "systems",
    tags: ["C", "Scheduler", "Memory"],
    summary: "Operating system project covering scheduling, memory management, system calls, interrupts, and filesystem fundamentals.",
    source: "https://github.com/devthedevil/EXPOS"
  },
  {
    title: "Character Device Driver",
    type: "Linux kernel module",
    category: "systems",
    tags: ["C", "Linux", "ioctl"],
    summary: "Kernel-mode character driver with device lifecycle, ioctl interfaces, peripheral I/O, and synchronization.",
    source: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    title: "16-Bit RISC Processor",
    type: "Hardware architecture",
    category: "systems",
    tags: ["RISC", "Datapath", "Logic"],
    summary: "Processor design exploring instruction execution, datapath organization, and digital system behavior.",
    source: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    title: "TradeSentinel",
    type: "AI decision product",
    category: "ai product data",
    tags: ["AI", "Markets", "Analytics"],
    summary: "Deployed market analysis product connecting data context, AI assistance, and decision-support workflows.",
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    title: "AskMyStore",
    type: "Agentic RAG service",
    category: "ai product data",
    tags: ["LangGraph", "RAG", "Embeddings"],
    summary: "Deployed agentic RAG application connecting language models to structured store data through retrieval and orchestration.",
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    title: "LangChain Chat With Search",
    type: "Grounded search assistant",
    category: "ai",
    tags: ["LangChain", "Search", "Tools"],
    summary: "LLM assistant with search tooling and reasoning paths for evidence-backed answers over external information.",
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    title: "AgentFlow",
    type: "Agent orchestration",
    category: "ai systems",
    tags: ["Agents", "Tool calling", "Python"],
    summary: "Reusable agent orchestration patterns for multi-step tool execution, structured outputs, and controllable workflows.",
    source: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    title: "MCP",
    type: "Tool and context protocol",
    category: "ai systems",
    tags: ["MCP", "Protocol", "Integrations"],
    summary: "Model Context Protocol experiments for connecting intelligent systems to tools, data sources, and reusable interfaces.",
    source: "https://github.com/devthedevil/MCP"
  },
  {
    title: "STRANGERS",
    type: "React web product",
    category: "product",
    tags: ["React", "Web", "Vercel"],
    summary: "Responsive React product with deployed user-facing interactions and production hosting.",
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    title: "HireLoop",
    type: "Hiring workflow product",
    category: "ai product",
    tags: ["Full stack", "Hiring", "Automation"],
    summary: "Full-stack recruiting workflow that connects candidate experiences, workflow automation, and modern product delivery.",
    source: "https://github.com/devthedevil/hireloop"
  },
  {
    title: "Pitch Perfect",
    type: "iOS audio app",
    category: "product",
    tags: ["iOS", "Swift", "Audio"],
    summary: "Mobile app for recording, playback, and voice transformation with clear interaction states.",
    source: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    title: "Tic Tac Toe",
    type: "Android game",
    category: "product",
    tags: ["Android", "Game", "Mobile"],
    summary: "Compact Android game built around deterministic state transitions and responsive interaction feedback.",
    source: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

const dynamicFocus = document.querySelector("#dynamic-focus");
const queryText = document.querySelector("#query-text");
const latencyScore = document.querySelector("#latency-score");
const uptimeScore = document.querySelector("#uptime-score");
let focusIndex = 0;

window.setInterval(() => {
  focusIndex = (focusIndex + 1) % focusPhrases.length;
  dynamicFocus.classList.add("swap");
  window.setTimeout(() => {
    dynamicFocus.textContent = focusPhrases[focusIndex];
    queryText.textContent = queryLines[focusIndex % queryLines.length];
    dynamicFocus.classList.remove("swap");
  }, 190);
}, 3100);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const countObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      }
      const element = entry.target;
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || "";
      const decimals = Number.isInteger(target) ? 0 : 2;
      const start = performance.now();
      const duration = 1150;

      const update = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toFixed(decimals).replace(/\.00$/, "");
        element.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          element.textContent = `${target.toFixed(decimals).replace(/\.00$/, "")}${suffix}`;
        }
      };

      requestAnimationFrame(update);
      countObserver.unobserve(element);
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll("[data-count]").forEach(element => {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const decimals = Number.isInteger(target) ? 0 : 2;
  element.textContent = `${target.toFixed(decimals).replace(/\.00$/, "")}${suffix}`;
  countObserver.observe(element);
});

let scoreTick = 0;
window.setInterval(() => {
  scoreTick += 0.47;
  latencyScore.textContent = `${132 + Math.round(Math.abs(Math.sin(scoreTick)) * 38)}ms`;
  uptimeScore.textContent = `${(99.985 + Math.abs(Math.cos(scoreTick * 0.63)) * 0.014).toFixed(3)}%`;
}, 850);

const projectGrid = document.querySelector("#project-grid");

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter(project => filter === "all" || project.category.includes(filter));
  projectGrid.innerHTML = visibleProjects
    .map(project => {
      const demoLink = project.demo
        ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo</a>`
        : "";
      return `
        <article class="project-card${project.featured ? " featured" : ""}" data-category="${project.category}">
          <span class="project-type">${project.type}</span>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
          <div class="project-links">
            ${demoLink}
            <a href="${project.source}" target="_blank" rel="noreferrer">Source code</a>
          </div>
        </article>
      `;
    })
    .join("");
}

renderProjects();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

const canvas = document.querySelector("#db-canvas");
const context = canvas.getContext("2d");
let canvasWidth = 0;
let canvasHeight = 0;
const packets = [];

function resizeCanvas() {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = canvas.clientWidth;
  canvasHeight = canvas.clientHeight;
  canvas.width = canvasWidth * scale;
  canvas.height = canvasHeight * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);

  packets.length = 0;
  const count = canvasWidth < 700 ? 24 : 44;
  for (let index = 0; index < count; index += 1) {
    packets.push({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.22,
      radius: 1.1 + Math.random() * 2.6,
      color: index % 6 === 0 ? "rgba(240, 189, 97, 0.82)" : index % 3 === 0 ? "rgba(123, 220, 155, 0.82)" : "rgba(99, 214, 232, 0.78)"
    });
  }
}

function drawCanvas() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  for (let i = 0; i < packets.length; i += 1) {
    const point = packets[i];
    point.x += point.vx;
    point.y += point.vy;

    if (point.x < 0 || point.x > canvasWidth) point.vx *= -1;
    if (point.y < 0 || point.y > canvasHeight) point.vy *= -1;

    for (let j = i + 1; j < packets.length; j += 1) {
      const other = packets[j];
      const dx = point.x - other.x;
      const dy = point.y - other.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 155) {
        context.strokeStyle = `rgba(122, 207, 232, ${0.15 * (1 - distance / 155)})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(other.x, other.y);
        context.stroke();
      }
    }

    context.fillStyle = point.color;
    context.beginPath();
    context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
    context.fill();
  }

  requestAnimationFrame(drawCanvas);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawCanvas();
