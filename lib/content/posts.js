import { cld } from '../cloudinary';

// Evergreen articles shipped with the site. Posts published in the admin panel (database) are merged
// with these in lib/blog.js and win on slug conflicts.
export const staticPosts = [
  {
    _id: 'static-ai-product',
    slug: 'how-to-add-ai-to-your-product',
    title: 'How to add AI to your product without the hype',
    excerpt: 'A practical sequence for shipping AI features that save real time: pick one workflow, ground it in your data, and measure it.',
    category: 'AI',
    tags: ['AI', 'Product', 'LLM'],
    author: 'Smartvings Team',
    readTime: 6,
    createdAt: '2026-10-15T09:00:00.000Z',
    coverImage: cld('blog-ai', 1200),
    content: `
<h2>Start with one workflow, not an "AI strategy"</h2>
<p>The teams that get value from AI pick a single repetitive, high-volume task — triaging support tickets, extracting data from invoices, drafting first replies — and make it measurably faster. Choose something where a wrong answer is cheap to catch.</p>
<h2>Ground the model in your own data</h2>
<p>General models do not know your products, policies or customers. Retrieval-augmented generation lets an assistant answer from your documents and cite its sources, which is both more accurate and easier to trust.</p>
<ul>
<li>Index only content you are allowed to use and keep it fresh.</li>
<li>Return sources alongside answers so users can verify them.</li>
<li>Decline politely when nothing relevant is found.</li>
</ul>
<h2>Measure before you scale</h2>
<p>Create a small test set of real questions with known good answers and run every change against it. Track time saved, accuracy and cost per request. If the numbers do not move, change the workflow rather than adding more AI.</p>
<h2>Keep a human in the loop where it matters</h2>
<p>Let the system draft, summarise and suggest, and let people approve anything that spends money, changes records or reaches a customer. Autonomy can grow as the evaluation results justify it.</p>
<h2>Plan for cost and privacy</h2>
<p>Cache repeated requests, choose the smallest model that passes your tests, and decide up front what data may leave your environment. Treat prompts and outputs as data you need to secure and audit.</p>`,
  },
  {
    _id: 'static-nextjs-production',
    slug: 'nextjs-app-router-production-lessons',
    title: 'Next.js App Router: lessons for production websites',
    excerpt: 'Server components, caching and route structure — the decisions that keep a Next.js site fast, crawlable and maintainable.',
    category: 'Engineering',
    tags: ['Next.js', 'React', 'Performance', 'SEO'],
    author: 'Smartvings Team',
    readTime: 7,
    createdAt: '2026-10-10T09:00:00.000Z',
    coverImage: cld('blog-web', 1200),
    content: `
<h2>Default to server components</h2>
<p>Render on the server unless a component needs state, effects or browser APIs. Keeping interactive islands small reduces JavaScript sent to users and improves Core Web Vitals.</p>
<h2>Organise routes with route groups</h2>
<p>Route groups such as <code>(site)</code> let you give marketing pages and the admin area different layouts without changing URLs. Place <code>loading.jsx</code>, <code>error.jsx</code> and <code>not-found.jsx</code> next to the segments they protect.</p>
<h2>Generate metadata and static pages from data</h2>
<ul>
<li>Use <code>generateStaticParams</code> for content-driven routes so pages are pre-rendered.</li>
<li>Use <code>generateMetadata</code> for unique titles, descriptions, canonicals and social images.</li>
<li>Build the sitemap from the same data source as the pages.</li>
</ul>
<h2>Be deliberate about caching</h2>
<p>Choose a revalidation interval per page based on how often content changes, and invalidate on demand when editors publish. Avoid fetching the same data in many components without a shared cache.</p>
<h2>Treat SEO as engineering</h2>
<p>Use semantic HTML, one H1 per page, structured data for the entities you actually describe, and canonical URLs that match your redirect rules. Test with Lighthouse and Search Console, not guesses.</p>`,
  },
  {
    _id: 'static-cloud-costs',
    slug: 'cloud-cost-optimisation-habits',
    title: 'Five habits that keep your cloud bill under control',
    excerpt: 'Cost control is a practice, not a project. These habits cut waste without slowing teams down.',
    category: 'Cloud',
    tags: ['Cloud', 'AWS', 'FinOps', 'DevOps'],
    author: 'Smartvings Team',
    readTime: 5,
    createdAt: '2026-10-05T09:00:00.000Z',
    coverImage: cld('blog-cloud', 1200),
    content: `
<h2>1. Tag everything and assign owners</h2>
<p>Spend you cannot attribute is spend nobody feels responsible for. Enforce tags for team, environment and product, and report cost by owner every month.</p>
<h2>2. Right-size before you reserve</h2>
<p>Look at real utilisation first. Many workloads run on instances twice the size they need. Once usage is stable, commit to savings plans or reservations for the baseline.</p>
<h2>3. Turn off what is not in use</h2>
<p>Schedule non-production environments to shut down overnight and at weekends, and delete orphaned disks, snapshots and load balancers.</p>
<h2>4. Watch data transfer and storage tiers</h2>
<p>Cross-region traffic and hot storage for cold data are common hidden costs. Use lifecycle rules to move older objects to cheaper tiers.</p>
<h2>5. Set budgets and alerts</h2>
<p>Create budgets with alerts at 50, 80 and 100 percent, and review anomalies weekly. Catching a runaway job in a day is far cheaper than finding it on the invoice.</p>`,
  },
  {
    _id: 'static-multitenant-db',
    slug: 'multi-tenant-database-models',
    title: 'Multi-tenant databases: three models and when to use each',
    excerpt: 'Shared tables, separate schemas or separate databases? How to choose the isolation model for your SaaS.',
    category: 'Database',
    tags: ['SaaS', 'Database', 'Architecture'],
    author: 'Smartvings Team',
    readTime: 6,
    createdAt: '2026-09-28T09:00:00.000Z',
    coverImage: cld('blog-database', 1200),
    content: `
<h2>Shared tables with a tenant ID</h2>
<p>All tenants live in the same tables, distinguished by a <code>tenant_id</code> column. It is the cheapest and simplest to operate, and works well for most early-stage products. The risk is a missing filter leaking data, so enforce tenancy in one place, ideally with row-level security.</p>
<h2>Schema per tenant</h2>
<p>Each tenant gets its own schema inside a shared database. You gain stronger logical isolation and easier per-tenant backup or export, at the cost of more complex migrations as the number of tenants grows.</p>
<h2>Database per tenant</h2>
<p>The strongest isolation and the most operational overhead. It suits regulated customers or very large tenants with specific performance or residency needs.</p>
<h2>How to choose</h2>
<ul>
<li>Start with shared tables unless contracts demand otherwise.</li>
<li>Design your code so tenancy is resolved in a single layer; this keeps a later move to stronger isolation realistic.</li>
<li>Offer dedicated isolation as a premium option for enterprise customers.</li>
</ul>
<p>Whatever you pick, test tenant isolation automatically and monitor for noisy neighbours.</p>`,
  },
  {
    _id: 'static-cicd-small-teams',
    slug: 'ci-cd-for-small-teams',
    title: 'CI/CD for small teams: a pipeline that stays out of the way',
    excerpt: 'A lean pipeline gives you fast feedback and safe releases without a dedicated DevOps team.',
    category: 'DevOps',
    tags: ['DevOps', 'CI/CD', 'GitHub Actions'],
    author: 'Smartvings Team',
    readTime: 5,
    createdAt: '2026-09-20T09:00:00.000Z',
    coverImage: cld('blog-devops', 1200),
    content: `
<h2>Keep the pipeline fast</h2>
<p>If checks take twenty minutes people stop waiting for them. Cache dependencies, run tests in parallel and keep the pull-request path under ten minutes.</p>
<h2>A minimal, effective sequence</h2>
<ul>
<li>Lint and type-check on every push.</li>
<li>Run unit and integration tests on every pull request.</li>
<li>Build once and promote the same artifact through staging to production.</li>
<li>Deploy automatically to staging, with a one-click or tagged release to production.</li>
</ul>
<h2>Make rollbacks boring</h2>
<p>Keep previous releases available and practise rolling back. Feature flags let you ship code dark and turn features on gradually.</p>
<h2>Secure by default</h2>
<p>Store secrets in your provider's secret manager, scan dependencies automatically and give each pipeline the least access it needs.</p>
<h2>Measure what matters</h2>
<p>Track deployment frequency, lead time for changes, change failure rate and time to restore. Improve one metric at a time.</p>`,
  },
  {
    _id: 'static-mvp-scope',
    slug: 'how-to-scope-an-mvp',
    title: 'How to scope an MVP without building too much',
    excerpt: 'Define the smallest release that proves the value of your idea, and say no to everything else for now.',
    category: 'Product',
    tags: ['Product', 'MVP', 'Startups'],
    author: 'Smartvings Team',
    readTime: 5,
    createdAt: '2026-09-12T09:00:00.000Z',
    coverImage: cld('blog-product', 1200),
    content: `
<h2>Start from the riskiest assumption</h2>
<p>An MVP exists to answer a question: will these users pay for, or reliably use, this solution? Write down the assumption that would sink the product if it were wrong, and design the first release to test it.</p>
<h2>Define one core user journey</h2>
<p>Map the single path from sign-up to the moment a user gets value. Everything on that path is in scope. Everything else is a candidate for later.</p>
<h2>Use a simple scoring filter</h2>
<ul>
<li>Does this feature directly support the core journey?</li>
<li>Could we deliver the outcome manually for now?</li>
<li>Would the first ten customers refuse to use the product without it?</li>
</ul>
<h2>Build foundations, not extras</h2>
<p>Invest in authentication, data modelling, analytics and deployment so the product can grow, and skip polish that does not change the answer to your question.</p>
<h2>Plan the learning</h2>
<p>Decide in advance which metrics will tell you whether to continue, change direction or stop, and schedule the review before launch.</p>`,
  },
];
