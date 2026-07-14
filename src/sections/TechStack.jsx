import TitleHeader from "../components/TitleHeader"
import { stackGroups } from "../constants"

const TechStack = () => {
    return (
        <section id="skills" className="section-pad">
            <div className="page-shell">
                <TitleHeader title="Stack built for cloud operations, automation, and diagnostics" sub="Skills" />
                <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                    {stackGroups.map((group) => (
                        <article key={group.title} className="glass-panel rounded-3xl p-6 md:p-7">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                    <img src={group.icon} alt={group.title} className="h-6 w-6 object-contain" />
                                </div>
                                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TechStack