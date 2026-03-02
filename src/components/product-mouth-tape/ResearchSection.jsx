export default function ResearchSection() {
    return (
        <section className="py-24 md:py-32 bg-[#0A0A14] overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 w-full flex flex-col items-center">

                <h3 className="font-fira text-[#7B2FFF] text-[0.7rem] tracking-[0.12em] uppercase mb-4 text-center">
                    // PEER-REVIEWED RESEARCH &middot; MOUTH TAPING &amp; NASAL BREATHING
                </h3>

                <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3rem)] text-[#E8E6F0] tracking-[-0.02em] leading-[1.1] mb-6 text-center">
                    The science backs it.
                </h2>

                <p className="font-instrument italic text-[1.2rem] md:text-[1.5rem] text-[rgba(232,230,240,0.6)] mb-16 text-center max-w-[800px]">
                    "We're not making health claims. We're citing the researchers who did."
                </p>

                <div className="flex flex-col xl:flex-row gap-6 w-full">

                    {/* Card 1 */}
                    <div className="flex-1 bg-[#0F1520] rounded-[12px] border border-transparent border-t-[3px] border-t-[#7B2FFF] p-[28px] flex flex-col group hover:border-[#7B2FFF] hover:shadow-[0_0_24px_rgba(123,47,255,0.25)] transition-all duration-300">
                        <div className="mb-6">
                            <span className="bg-[#C8FF00] text-black font-sora font-bold text-[0.65rem] tracking-wider uppercase px-3 py-1 rounded-full inline-block">
                                PEER-REVIEWED STUDY
                            </span>
                        </div>

                        <h4 className="font-sora font-bold text-[18px] text-white mb-4">
                            Improved Snoring &amp; Mild Sleep Apnea
                        </h4>

                        <p className="font-sora font-normal text-[14px] text-[#A0A0A0] leading-[1.7] mb-8 flex-1">
                            A clinical study found mouth taping during sleep reduced the Apnea-Hypopnea Index (AHI) and snoring index by approximately 47% in patients with mild obstructive sleep apnea.
                        </p>

                        <div className="flex flex-col gap-4 mt-auto">
                            <span className="font-fira text-[#7B2FFF] text-[0.8rem]">PMC / NIH</span>
                            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9498537/" target="_blank" rel="noopener noreferrer" className="font-sora text-[14px] text-white hover:text-[#7B2FFF] flex items-center gap-1.5 transition-colors group/link w-fit">
                                &rarr; Read Study
                            </a>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="flex-1 bg-[#0F1520] rounded-[12px] border border-transparent border-t-[3px] border-t-[#7B2FFF] p-[28px] flex flex-col group hover:border-[#7B2FFF] hover:shadow-[0_0_24px_rgba(123,47,255,0.25)] transition-all duration-300">
                        <div className="mb-6">
                            <span className="bg-[#C8FF00] text-black font-sora font-bold text-[0.65rem] tracking-wider uppercase px-3 py-1 rounded-full inline-block">
                                SLEEP FOUNDATION
                            </span>
                        </div>

                        <h4 className="font-sora font-bold text-[18px] text-white mb-4">
                            Nasal Breathing as the Physiological Norm
                        </h4>

                        <p className="font-sora font-normal text-[14px] text-[#A0A0A0] leading-[1.7] mb-8 flex-1">
                            Mouth taping promotes nasal breathing, which filters, humidifies, and warms incoming air \u2014 improving oxygen uptake and helping lower resting blood pressure.
                        </p>

                        <div className="flex flex-col gap-4 mt-auto">
                            <span className="font-fira text-[#7B2FFF] text-[0.8rem]">sleepfoundation.org</span>
                            <a href="https://www.sleepfoundation.org/snoring/mouth-taping-for-sleep" target="_blank" rel="noopener noreferrer" className="font-sora text-[14px] text-white hover:text-[#7B2FFF] flex items-center gap-1.5 transition-colors group/link w-fit">
                                &rarr; Read Article
                            </a>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="flex-1 bg-[#0F1520] rounded-[12px] border border-transparent border-t-[3px] border-t-[#7B2FFF] p-[28px] flex flex-col group hover:border-[#7B2FFF] hover:shadow-[0_0_24px_rgba(123,47,255,0.25)] transition-all duration-300">
                        <div className="mb-6">
                            <span className="bg-[#C8FF00] text-black font-sora font-bold text-[0.65rem] tracking-wider uppercase px-3 py-1 rounded-full inline-block">
                                CLINICAL INSIGHT
                            </span>
                        </div>

                        <h4 className="font-sora font-bold text-[18px] text-white mb-4">
                            Reduces Snoring Intensity
                        </h4>

                        <p className="font-sora font-normal text-[14px] text-[#A0A0A0] leading-[1.7] mb-8 flex-1">
                            Sleep specialists note that mouth tape acts as a gentle nightly reminder to breathe nasally, potentially decreasing snoring frequency in habitual mouth breathers.
                        </p>

                        <div className="flex flex-col gap-4 mt-auto">
                            <span className="font-fira text-[#7B2FFF] text-[0.8rem]">Loma Linda University</span>
                            <a href="https://news.llu.edu/health-wellness/do-sleep-experts-support-mouth-taping" target="_blank" rel="noopener noreferrer" className="font-sora text-[14px] text-white hover:text-[#7B2FFF] flex items-center gap-1.5 transition-colors group/link w-fit">
                                &rarr; Read Article
                            </a>
                        </div>
                    </div>
                </div>

                <p className="font-fira text-[0.72rem] text-[rgba(232,230,240,0.3)] mt-12 text-center max-w-[800px]">
                    // Studies linked for reference only. Elevair does not make medical claims. Consult a healthcare professional for medical advice.
                </p>

            </div>
        </section>
    );
}
