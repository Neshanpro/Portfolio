import { lazy, Suspense } from "react"
import NavBar from "./components/NavBar.jsx"
import FeatureCards from "./sections/FeatureCards.jsx"
import Hero from "./sections/Hero.jsx"
import ShowcaseSection from "./sections/ShowcaseSection.jsx"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

// Lazy load heavy components
const ExperienceAndCert = lazy(() => import("./sections/ExperienceAndCert.jsx"))
const Education = lazy(() => import("./sections/Education.jsx"))
const TechStack = lazy(() => import("./sections/TechStack.jsx"))
const Contact = lazy(() => import("./sections/Contact.jsx"))
const Footer = lazy(() => import("./sections/Footer.jsx"))

// Loading component
const LoadingSpinner = () => (
    <div className="flex-center min-h-[50vh]">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
)

const App = () => {
    return (
        <>
            <NavBar />
            <Hero />
            <FeatureCards />
            <ShowcaseSection />

            <Suspense fallback={<LoadingSpinner />}>
                <ExperienceAndCert />
            </Suspense>

            <Suspense fallback={<LoadingSpinner />}>
                <Education />
            </Suspense>

            <Suspense fallback={<LoadingSpinner />}>
                <TechStack />
            </Suspense>

            <Suspense fallback={<LoadingSpinner />}>
                <Contact />
            </Suspense>

            <Suspense fallback={<LoadingSpinner />}>
                <Footer />
            </Suspense>

            <Analytics />
            <SpeedInsights />
        </>
    )
}

export default App