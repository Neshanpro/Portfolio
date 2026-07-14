import { expCards } from "../constants/index.js";
import TitleHeader from "../components/TitleHeader.jsx"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const ExperienceAndCert = () => {
    useGSAP(() => {
        gsap.from(".experience-card", {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#experience",
                start: "top 75%",
            },
        });
    }, []);

    return (
        <section id="experience" className="section-pad">
            <div className="page-shell">
                <TitleHeader title="Experience and certifications that map to cloud operations" sub="Journey" />

                <div className="mt-10 grid gap-5">
                    {expCards.map((card) => (
                        <article key={card.title} className="experience-card glass-panel rounded-3xl p-6 md:p-8">
                            <div className="grid gap-6 lg:grid-cols-[0.3fr_0.7fr] lg:items-start">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                        <img src={card.logoPath} alt="logo" className="h-8 w-8 object-contain" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{card.date}</p>
                                        <h3 className="mt-2 text-2xl font-semibold text-white">{card.title}</h3>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-base leading-7 text-slate-300">{card.review}</p>
                                    <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-200 md:grid-cols-3">
                                        {card.responsibilities.map((responsibility) => (
                                            <li key={responsibility} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                                                {responsibility}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default ExperienceAndCert