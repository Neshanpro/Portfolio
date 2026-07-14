import TitleHeader from "../components/TitleHeader";

const Contact = () => {
    return (
        <section id="contact" className="section-pad">
            <div className="page-shell">
                <TitleHeader title="Open to cloud, SRE, DevOps, and support roles" sub="Contact" />

                <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="glass-panel rounded-3xl p-6 md:p-8">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Availability</p>
                        <h3 className="mt-3 text-3xl font-semibold text-white">Let’s talk if you need someone who can keep systems stable and teams unblocked.</h3>
                        <p className="mt-4 text-base leading-7 text-slate-300">
                            I’m strongest in environments that need reliability thinking, operational discipline, and practical automation rather than just feature shipping.
                        </p>

                        <div className="mt-6 space-y-3">
                            {[
                                "Dublin, Ireland",
                                "Cloud architecture and support",
                                "Incident response, RCA, and monitoring",
                                "CI/CD, IaC, and platform automation",
                            ].map((item) => (
                                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/35 px-4 py-3 text-sm text-slate-200">
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-6">
                        <div className="glass-panel rounded-3xl p-6 md:p-8">
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Direct contact</p>
                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                <a href="mailto:neshanparvej@gmail.com" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors duration-300 hover:bg-white/10">
                                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">Email</p>
                                    <p className="mt-2 text-lg font-semibold text-white">neshanparvej@gmail.com</p>
                                </a>
                                <a href="https://www.linkedin.com/in/neshan-parvej/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors duration-300 hover:bg-white/10">
                                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">LinkedIn</p>
                                    <p className="mt-2 text-lg font-semibold text-white">/in/neshan-parvej</p>
                                </a>
                            </div>
                        </div>

                        <div className="glass-panel rounded-3xl p-6 md:p-8">
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Role fit</p>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                {[
                                    "Cloud Support Engineer",
                                    "Site Reliability Engineer",
                                    "DevOps Engineer",
                                    "Infrastructure / Platform Engineer",
                                ].map((item) => (
                                    <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
