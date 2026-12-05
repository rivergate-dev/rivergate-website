const docs = [
  { title: "Quickstart", description: "Run Rivergate locally with Docker Compose.", href: "/docs/quickstart.html", keywords: "install local development compose dashboard api" },
  { title: "Platform concepts", description: "Understand organizations, projects, environments, and secret versions.", href: "/docs/concepts.html", keywords: "tenancy hierarchy anubis secrets thoth architecture" },
  { title: "Security model", description: "Identity, authorization, encryption, audit, and current review status.", href: "/docs/security.html", keywords: "oidc cryptography key audit access policy security" },
  { title: "API and Go SDK", description: "Use the versioned REST API and official Go client.", href: "/docs/api.html", keywords: "openapi tokens sdk http rest" },
  { title: "Command line", description: "Sign in to the Rivergate CLI and manage scoped resources.", href: "/docs/cli.html", keywords: "terminal cli rivergate auth secret get" },
  { title: "Kubernetes Operator", description: "Connect Kubernetes workloads using scoped identity.", href: "/docs/kubernetes.html", keywords: "operator helm crd workload serviceaccount secret" },
  { title: "Deployment", description: "Choose local Compose or the application Helm chart.", href: "/docs/deployment.html", keywords: "docker compose helm postgres redis deploy" },
  { title: "THOTH observability", description: "Metrics, OTLP, health signals, and integration boundaries.", href: "/docs/observability.html", keywords: "thoth prometheus opentelemetry logs traces metrics" },
  { title: "Roadmap", description: "See implemented scope, open verification, and future work.", href: "/docs/roadmap.html", keywords: "status phases future production review" },
  { title: "Contributing", description: "Find the right repository and propose a change.", href: "/contributing.html", keywords: "community contribute issues pull requests code" }
];

const input = document.querySelector("[data-doc-search]");
const results = document.querySelector("[data-doc-search-results]");

if (input && results) {
  let activeIndex = -1;

  const close = () => {
    results.dataset.open = "false";
    input.setAttribute("aria-expanded", "false");
    results.replaceChildren();
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
  };

  const search = () => {
    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");

    if (query.length < 2) {
      results.dataset.open = "false";
      input.setAttribute("aria-expanded", "false");
      return;
    }

    const matches = docs.filter((doc) => `${doc.title} ${doc.description} ${doc.keywords}`.toLowerCase().includes(query)).slice(0, 8);
    results.dataset.open = "true";
    input.setAttribute("aria-expanded", "true");

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "doc-search-empty";
      empty.textContent = "No matching guide. Try a broader search.";
      results.append(empty);
      return;
    }

    for (const doc of matches) {
      const link = document.createElement("a");
      link.href = doc.href;
      link.id = `doc-result-${results.childElementCount}`;
      link.setAttribute("role", "option");
      const title = document.createElement("strong");
      title.textContent = doc.title;
      const description = document.createElement("small");
      description.textContent = doc.description;
      link.append(title, description);
      results.append(link);
    }
  };

  const setActive = (next) => {
    const links = [...results.querySelectorAll("a")];
    if (!links.length) return;
    activeIndex = (next + links.length) % links.length;
    links.forEach((link, index) => link.setAttribute("aria-selected", String(index === activeIndex)));
    input.setAttribute("aria-activedescendant", links[activeIndex].id);
  };

  input.addEventListener("input", search);
  input.addEventListener("keydown", (event) => {
    if (results.dataset.open !== "true") return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(activeIndex - 1);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      results.querySelectorAll("a")[activeIndex]?.click();
    } else if (event.key === "Escape") {
      close();
    }
  });
  document.addEventListener("click", (event) => {
    if (!results.contains(event.target) && event.target !== input) close();
  });
}

