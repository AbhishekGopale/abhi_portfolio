# Portfolio & Career Engineering Action Plan

## Part A: Portfolio 20-Point QA & Polish Checklist

- [x] **1. Remove horizontal scrolling** — Enforced `overflow-x: hidden` and responsive `minmax(0, 1fr)` grids.
- [x] **2. Find broken links** — Verified every section anchor, resume path, and external GitHub/LinkedIn/CodeChef URL.
- [x] **3. Add a mobile menu** — Added accessible hamburger drawer with Escape-key & auto-close behavior.
- [x] **4. Add a favicon** — Added custom SVG logo favicon (`public/favicon.svg`).
- [x] **5. Fix page titles** — Dynamic page titles for Home and 404 views.
- [x] **6. Add meta descriptions** — Added SEO meta description in `index.html`.
- [x] **7. Fix footer links** — Added working section links, external profile links, and home link.
- [x] **8. Add a custom 404 page** — Added `NotFound.jsx` + `public/404.html` SPA redirect for GitHub Pages.
- [x] **9. Fix the copyright year** — Dynamic `new Date().getFullYear()` in `Footer.jsx`.
- [x] **10. Compress images** — Compressed/verified all images (`<= 110 KB`) with lazy loading.
- [x] **11. Fix broken buttons** — Wired project category filters, modal open/close, resume download, and copy buttons.
- [x] **12. Add success messages** — Added inline feedback and toast banners for copy actions, downloads, and email compose.
- [x] **13. Add error messages** — Added form validation errors, clipboard error fallback, and image load fallback.
- [x] **14. Remove placeholder text** — Replaced all dummy text and outdated student apps with verified engineering work.
- [x] **15. Remove unused navigation** — Nav items match active sections 1:1.
- [x] **16. Fix mobile overflow** — Added `min-width: 0`, wrapping chips/buttons, and `overflow-wrap: anywhere`.
- [x] **17. Make the logo clickable** — Brand logo navigates home smoothly from any view or scroll position.
- [x] **18. Make the phone number clickable** — Uses `tel:+919821512117`.
- [x] **19. Make the email clickable** — Uses `mailto:gopaleabhishek21@gmail.com`.
- [x] **20. Make every page mobile optimized** — Responsive breakpoints tested across mobile, tablet, and desktop.

> **Privacy Rule Applied:** Public portfolio omits LWD, resignation details, and "Immediate Joiner" status.

---

## Part B: Immediate Next Steps Before Pushing to GitHub

1. **Swap Resume PDF:** Replace `public/resume/resume.pdf` with your finalized **1-page specialist resume** before pushing.
2. **GitHub Profile Cleanup:** Ensure remaining work-mirror repositories (`rbac-node-mysql`, `New_viewlytics`, `ido-vacancy-tracker`) are private or sanitized without `"Mirror copy from work account"`.
3. **Add Live Demo URLs:** When your Chatbot-to-AI-Agent upgrade and live deployments are ready, add `liveUrl` links inside `src/data/projects.js`.
4. **Enable GitHub Pages Workflow:** Push to `main` (or `master`), then go to **Repo Settings → Pages → Source: GitHub Actions**.

---

## Part C: Future Interview & Skill Roadmap (2–3 Week Sprint)

1. **Positioning:** Full-Stack, Applied AI & Cloud/DevOps Engineer (`FastAPI + Node.js + React/Next.js + RAG/Qdrant + Docker + AWS`).
2. **Point 2 (Unassisted Coding Without AI/Internet — 60 mins/day):**
   - Write a FastAPI route + Pydantic schema + async call from memory.
   - Write an Express route + JWT/RBAC middleware + parameterized SQL (`JOIN`, `GROUP BY`, index) from memory.
   - Write a React `useState` / `useEffect` fetch + filter component from memory.
   - Write a multi-stage `Dockerfile`, `docker-compose.yml`, and Nginx reverse proxy config from memory.
3. **DSA Minimum Viable Checklist (C++ — 60 mins/day):**
   - Arrays & HashMaps, Two Pointers & Sliding Window, Strings, Stack & Queue, Binary Search, Linked List + LRU Cache, Trees (BFS/DFS), Heap, Grid BFS/DFS, 4 Classic 1D DP problems.
4. **Chatbot → AI Agent Upgrade (1 Day):**
   - Add 3–4 tool calls (`RAG`, `SQL lookup`, `webhook trigger`), Pydantic/Zod validation, `max_iterations` loop guard, and Redis/SQL session state.
5. **AI & DevOps Interview Depth:**
   - 5-Layer Hallucination Defense, 3-Level AI Tuning Ladder (Prompt → RAG/Evals → Fine-tuning), Node Event Loop vs FastAPI `async def`/`def`, AWS IAM/S3/EC2 Spot cost optimization.
