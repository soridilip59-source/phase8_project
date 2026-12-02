
const projects = [
  {
    name: 'CollabSphere',
    description: 'AI-powered developer collaboration platform',
    status: 'In Progress',
    members: 4,
    progress: 65,
  },
  {
    name: 'Campus Memory',
    description: 'A digital memory sharing platform',
    status: 'Completed',
    members: 3,
    progress: 100,
  },
  {
    name: 'Expense Tracker',
    description: 'Manage and track personal expenses',
    status: 'In Progress',
    members: 2,
    progress: 40,
  },
]

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-slate-800 bg-slate-900 p-6 md:block">
          <h1 className="text-2xl font-bold text-blue-400">
            CollabSphere
          </h1>

          <p className="mt-2 text-xs text-slate-500">
            DEVELOPER WORKSPACE
          </p>

          <nav className="mt-10 space-y-3">
            {['Dashboard', 'Projects', 'My Team', 'Notes', 'Files', 'Analytics', 'Settings'].map((item) => (
              <button
                key={item}
                className={`block w-full rounded-lg px-4 py-3 text-left ${
                  item === 'Dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 md:p-10">

          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">
                Dashboard
              </h2>
              <p className="mt-2 text-slate-400">
                Welcome back! Here's your workspace overview.
              </p>
            </div>

            <button className="rounded-lg bg-blue-600 px-5 py-3 font-medium hover:bg-blue-700">
              + Create Project
            </button>
          </header>

          {/* Statistics */}
          <section className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ['Total Projects', '12'],
              ['Active Projects', '5'],
              ['Team Members', '18'],
              ['Completed Tasks', '48'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <p className="text-sm text-slate-400">{label}</p>
                <h3 className="mt-3 text-3xl font-bold">{value}</h3>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Recent Projects</h3>
              <button className="text-sm text-blue-400 hover:text-blue-300">
                View all
              </button>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-lg font-semibold">
                      {project.name}
                    </h4>

                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex justify-between text-sm text-slate-400">
                    <span>{project.members} members</span>
                    <span>{project.progress}% complete</span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Activity */}
          <section className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">Recent Activity</h3>

            <div className="mt-5 space-y-5 text-sm text-slate-400">
              <p>● You created a new project — CollabSphere</p>
              <p>● A team member updated project documentation</p>
              <p>● New notes were added to Campus Memory</p>
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}

export default Dashboard
