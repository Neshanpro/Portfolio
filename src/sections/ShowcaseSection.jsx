import TitleHeader from "../components/TitleHeader.jsx";
import { projectCards } from "../constants/index.js";

const ShowcaseSection = () => {
    return (
        <section id="projects" className="section-pad">
            <div className="page-shell">
                <TitleHeader title="Selected delivery that proves the cloud focus" sub="Projects" />

                <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="space-y-6">
                        {projectCards.map((project) => (
                            <article key={project.title} className="glass-panel rounded-3xl p-6 md:p-8">
                                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">{project.eyebrow}</p>
                                <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">{project.title}</h3>
                                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{project.summary}</p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-200">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <ul className="mt-6 grid gap-3 text-sm leading-6 text-slate-300 md:grid-cols-3">
                                    {project.bullets.map((bullet) => (
                                        <li key={bullet} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>

                    <aside className="glass-panel rounded-3xl p-6 md:p-8 lg:sticky lg:top-20">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Delivery profile</p>
                        <h3 className="mt-3 text-2xl font-semibold text-white">The work I want to be hired for</h3>
                        <p className="mt-4 text-sm leading-7 text-slate-300">
                            Cloud support, platform reliability, SRE-style operations, CI/CD automation, and infrastructure that is easy to reason about when something breaks.
                        </p>

                        <div className="mt-6 space-y-3">
                            {[
                                "Incident response and root cause analysis",
                                "Repeatable infrastructure and deployment workflows",
                                "Monitoring, alerting, and service health visibility",
                                "Stakeholder and vendor coordination in 24x7 environments",
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.7)]" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    )
}

export default ShowcaseSection