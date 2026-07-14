import AnimatedCounter from "../components/AnimatedCounter.jsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";


const Hero = () => {
    useGSAP(() => {
        const heroItems = [".hero-badge", ".hero-title", ".hero-copy", ".hero-actions", ".hero-stat"];

        gsap.from(heroItems, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
        });
    }, []);

    return (
        <section id="hero" className="relative overflow-hidden pt-24 md:pt-32">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.14),transparent_28%),linear-gradient(180deg,rgba(4,7,12,0.2),rgba(4,7,12,0.92))]" />

            <div className="page-shell">
                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                    <header className="space-y-6">
                        <div className="space-y-4">
                            <span className="hero-badge cloud-badge">Cloud Engineer / SRE / DevOps Candidate</span>
                            <h1 className="hero-title max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-7xl xl:text-8xl">
                                I build dependable cloud systems that stay observable,
                                automated, and ready to scale.
                            </h1>
                            <p className="hero-copy max-w-2xl text-lg leading-8 text-slate-300 md:text-xl xl:text-[1.15rem]">
                                Dublin-based and focused on cloud architecture, incident response,
                                RCA, Linux and Windows administration, scripting, and CI/CD for
                                always-on production environments.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                            {[
                                "AWS",
                                "Azure",
                                "GCP",
                                "Terraform",
                                "Jenkins",
                                "Prometheus",
                                "Grafana",
                                "Linux",
                            ].map((item) => (
                                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="hero-actions flex flex-wrap gap-3">
                            <a
                                href="#projects"
                                className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:-translate-y-0.5"
                            >
                                Explore delivery
                            </a>
                            <a
                                href="#education"
                                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10"
                            >
                                View education and certs
                            </a>
                        </div>
                    </header>

                    <div className="space-y-4">
                        <div className="glass-panel rounded-3xl p-6 md:p-8">
                            <div className="hero-stat flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">Current focus</p>
                                    <h2 className="mt-2 text-2xl font-semibold text-white">Reduce MTTR, automate delivery, improve visibility</h2>
                                </div>
                                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-100">
                                    Healthy
                                </span>
                            </div>

                            <div className="mt-5 space-y-4 text-sm text-slate-300">
                                {[
                                    ["Ops lens", "RCA, alert triage, service recovery, vendor coordination"],
                                    ["Delivery lens", "Terraform, Jenkins, Git, repeatable environment builds"],
                                    ["Visibility lens", "Prometheus, Grafana, logs, network diagnostics"],
                                ].map(([label, value]) => (
                                    <div key={label} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3">
                                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
                                        <div>
                                            <p className="font-semibold text-white">{label}</p>
                                            <p className="mt-1 leading-6">{value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="glass-panel rounded-3xl p-5">
                                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Environment</p>
                                <p className="mt-3 text-xl font-semibold text-white">24x7 operations mindset</p>
                                <p className="mt-2 text-sm leading-6 text-slate-300">Built for environments where availability, communication, and precision matter.</p>
                            </div>
                            <div className="glass-panel rounded-3xl p-5">
                                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Working style</p>
                                <p className="mt-3 text-xl font-semibold text-white">Structured, calm, evidence-driven</p>
                                <p className="mt-2 text-sm leading-6 text-slate-300">Useful when incidents are noisy, timelines are tight, and root cause matters.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <AnimatedCounter />
            </div>
        </section>
    )
}

export default Hero