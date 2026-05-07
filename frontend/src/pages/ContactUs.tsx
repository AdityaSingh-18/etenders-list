import { FAQSection } from "../components/layout/FaQSection";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { SideBar } from "../components/layout/SideBar";
import { WhatsApp } from "../components/layout/WhatsApp";
import { BlurEffect } from "../components/ui/BlurEffect";

export const ContactUs = () => {
    return (
        <>
            <Header />
            <section className="pt-6 bg-gradient-to-b from-indigo-50 to-white px-4">
                <div className="max-w-4xl mx-auto text-center mb-4">
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                        Contact{" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                            bg-clip-text">
                            Us
                        </span>
                    </h1>

                    <p className="mt-2 text-slate-500 md:text-lg">
                        Have questions or need help? We'd love to hear from you.
                    </p>
                </div>

                <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-md 
                    px-6 py-4 md:px-8 md:py-6">
                    <form className="space-y-3">
                        <div>
                            <label className="font-semibold text-sm text-slate-600 px-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your fullname"
                                className="w-full mt-1 px-4 py-2 rounded-xl border border-slate-200 outline-none 
                                    focus:ring focus:ring-indigo-400"
                            />
                        </div>

                        <div>
                            <label className="font-semibold text-sm text-slate-600 px-2">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full mt-1 px-4 py-2 rounded-xl border border-slate-200 outline-none 
                                    focus:ring focus:ring-indigo-400"
                            />
                        </div>

                        <div>
                            <label className="font-semibold ext-sm text-slate-600 px-2">
                                Message
                            </label>
                            <textarea rows={3} placeholder="Type your message here..."
                                className="w-full resize-none mt-1 px-4 py-2 rounded-xl border border-slate-200 outline-none 
                                    focus:ring focus:ring-indigo-400"
                            />
                        </div>

                        <button className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r 
                            from-blue-600 to-indigo-600 hover:to-indigo-700 transition cursor-pointer"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
            <SideBar />
            <FAQSection />
            <Footer />
            <WhatsApp />
            <BlurEffect />
        </>
    );
};
