export const Contact = () =>
{
    return(

        <section
        id="contact"
        className="min-h-screen flex items-center justify-center py-20">
            <div className="px-4 w-150">
             <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center"> Get In Touch </h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-50">
                <h3 className="text-xl font-bold mb-2">LinkedIn
                    - < a href="https://www.linkedin.com/in/aishani-dhar-a18603d/" className="text-blue-400 hover:text-blue-300 transition-colors my-4"><b>Connect</b> </a>
                </h3>
                <h3 className="text-xl font-bold mb-2">Email
                    - < a href="aishani.dhar18@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors my-4"><b>Send Email</b> </a>
                </h3>
             </div>

            </div>
        </section>
    )
}