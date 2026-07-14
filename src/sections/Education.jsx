import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TitleHeader from "../components/TitleHeader.jsx";
import { educationCards } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
    useGSAP(() => {
        gsap.from(".education-card", {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#education",
                start: "top 75%",
            },
        });
    }, []);

    return (
        <section id="education" className="section-pad">
            <div className="page-shell">
                <TitleHeader title="Education and certifications that support cloud delivery" sub="Education" />

                <div className="mt-10 grid gap-5 lg:grid-cols-3">
                    {educationCards.map((card) => (
                        <article key={card.title} className="education-card glass-panel rounded-3xl p-5 md:p-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                    <img src={card.logoPath} alt="logo" className="h-8 w-8 object-contain" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{card.date}</p>
                                    <h3 className="mt-2 text-xl font-semibold text-white">{card.title}</h3>
                                </div>
                            </div>

                            <p className="mt-4 text-sm leading-7 text-slate-300">{card.review}</p>
                            <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-200">
                                {card.responsibilities.map((responsibility) => (
                                    <li key={responsibility} className="rounded-2xl border border-white/10 bg-slate-950/35 p-3.5">
                                        {responsibility}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Education