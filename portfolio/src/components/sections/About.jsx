export const About = () => {

    const frontendSkills = [
        "ReactJS",
        "Node.js",
        "FastAPI",
        "TailwindCSS",
        "MongoDB",
    ];

    const MLSkills = [
        "Python",
        "Pandas",
        "Google Colab",
        "Numpy/Seaborn",
        "Sci-Kit-Learn",
    ];

    const GAISkills = [
        "Semantic Kernel",
        "OpenAI API / Azure API",
        "Prompt Engineering",
        "RAG",
    ];

    const dataSkills = [
        "MySQL",
        "Pandas",
        "Tableau",
        "ChromaDB",
        "Statistical Analysis",
    ];



    return(
        <section id ="about" className="min-h-screen flex items-center justify-center py-20">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center" >
                    {" "}
                    About Me
                </h2>
                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-399 mb-6">
                        Hey there, I’m a final-year Computer Science student passionate about building smart, meaningful tech. I love blending creativity with logic — from AI-powered chatbots and automation tools to sleek web apps. I’m driven by how technology can simplify real-world problems and make life a bit more intuitive.
                        When I’m not coding, I’m usually experimenting with new ideas or exploring the latest in AI and software development — always curious and up for a good tech challenge.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Full Stack Dev</h3>
                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((tech,key) => (
                                    <span
                                    key={key}
                                     className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,1300,2246,0.2)] transition ">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Machine Learning</h3>
                            <div className="flex flex-wrap gap-2">
                                {MLSkills.map((tech,key) => (
                                    <span
                                    key={key}
                                     className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,1300,2246,0.2)] transition ">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Generative AI</h3>
                            <div className="flex flex-wrap gap-2">
                                {GAISkills.map((tech,key) => (
                                    <span
                                    key={key}
                                     className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,1300,2246,0.2)] transition ">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Data Analytics</h3>
                            <div className="flex flex-wrap gap-2">
                                {dataSkills.map((tech,key) => (
                                    <span
                                    key={key}
                                     className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,1300,2246,0.2)] transition ">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">Education</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>
                                    <strong>B.Tech in Computer Science Engineering</strong> - KIIT University 
                                    (2022-2026)
                                </li>
                                <li>
                                    Relevant Coursework : Data Structures, OOPS, DBMS, CN, Cloud Computing
                                </li>
                            </ul>
                    </div>
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">Work Experience</h3>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h4 className="font-semibold">• Technological Consultant Intern - PwC India (May '25 - Jun '25)</h4>
                                <p>Built scalable GenAI tools including chatbots and loan agents using Azure OpenAI and Semantic Kernel</p>
                            </div>
                            <div>
                                <h4 className="font-semibold">• Web Devlopment Intern - AppStone Pvt. Ltd (May '24 - Jun '24)</h4>
                                <p>Boosted performance across devices with responsive UI enhancements and mobile optimization</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    );
};