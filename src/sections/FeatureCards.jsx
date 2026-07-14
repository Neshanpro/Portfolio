import { abilities } from "../constants/index.js";

const FeatureCards = () => {
    return (
        <section id="capabilities" className="section-pad">
            <div className="page-shell">
                <div className="mb-8 flex flex-col items-center gap-3 text-center">
                    <span className="cloud-badge">Capabilities</span>
                    <h2 className="section-title">Operational strengths that matter in cloud and SRE roles</h2>
                    <p className="section-subtitle">The portfolio is now framed around reliability, automation, and diagnostics rather than general front-end delivery.</p>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                    {abilities.map(({ imgPath, title, desc }) => (
                        <div key={title} className="glass-panel rounded-3xl p-7 flex flex-col gap-4">
                            <div className="size-14 flex items-center justify-center rounded-2xl bg-cyan-400/10 ring-1 ring-cyan-300/20">
                                <img src={imgPath} alt={title} />
                            </div>
                            <h3 className="mt-1 text-2xl font-semibold text-white">{title}</h3>
                            <p className="text-lg leading-7 text-slate-300">{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeatureCards