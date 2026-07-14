import { socialImgs } from "../constants";

const Footer = () => {
    return (
        <footer className="section-pad pb-8">
            <div className="page-shell">
                <div className="glass-panel rounded-3xl px-6 py-6 md:px-8">
                    <div className="grid gap-5 md:grid-cols-3 md:items-center">
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Cloud focus</p>
                            <p className="mt-2 text-lg font-semibold text-white">Built to support reliable systems, clear operations, and steady delivery.</p>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                            {socialImgs.map((socialImg) => (
                                <a key={socialImg.name} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 hover:bg-white/10" href={socialImg.imgLink} target="_blank" rel="noreferrer">
                                    <img src={socialImg.imgPath} alt={socialImg.name} className="h-5 w-5 object-contain" />
                                </a>
                            ))}
                        </div>

                        <div className="text-center md:text-right">
                            <p className="text-sm text-slate-400">© {new Date().getFullYear()} Neshan Parvej</p>
                            <p className="mt-1 text-sm text-slate-500">Cloud engineer / SRE / DevOps candidate</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;