import { counterItems } from "../constants"
import CountUp from "react-countup"

const AnimatedCounter = () => {
    return (
        <div id="counter" className="page-shell mt-10">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {counterItems.map((item, index) => (
                    <div key={index} className="glass-panel rounded-3xl p-6 md:p-8">
                        <div className="text-4xl font-semibold text-white md:text-5xl">
                            <CountUp
                                suffix={item.suffix}
                                end={item.value}
                            />
                        </div>
                        <div className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-300">{item.label}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AnimatedCounter