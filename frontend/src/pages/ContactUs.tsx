import { FAQSection } from "../components/home/FaQSection";
import { Footer } from "../components/common/Footer";
import { Header } from "../components/common/Header";
import { SideBar } from "../components/common/SideBar";
import { WhatsApp } from "../components/common/WhatsApp";
import { BlurEffect } from "../components/ui/BlurEffect";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const ContactUs = () => {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="flex-1 bg-slate-50">
                <section className="relative overflow-hidden px-8 py-8 md:py-12">
                    <div className="relative mx-auto max-w-6xl">
                        <div className="mx-auto max-w-4xl text-center">
                            <span className="inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 
                                text-sm font-semibold text-blue-600 shadow-sm">
                                Contact Support
                            </span>

                            <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-bold tracking-tight 
                                text-slate-900 md:text-5xl">
                                Have questions?{" "}
                                <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                                    bg-clip-text">
                                    We're here to help
                                </span>
                            </h1>

                            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500 
                                md:text-lg">
                                Reach out to us for support, business enquiries, tender information, or help using 
                                the platform.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-5">
                                <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-xl 
                                    shadow-slate-200 backdrop-blur md:p-8">
                                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                        Get in touch
                                    </h2>

                                    <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
                                        Tell us what you need help with and our team will get back to you as soon 
                                        as possible.
                                    </p>

                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-start gap-4 rounded-2xl border border-blue-100 
                                            bg-blue-50 p-4">
                                            <div className="flex size-11 shrink-0 items-center justify-center 
                                                rounded-xl bg-blue-100 text-blue-600">
                                                <Mail className="size-5" />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-slate-800">
                                                    Email us
                                                </h3>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    placeholder@gmail.com
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 rounded-2xl border border-indigo-100 
                                            bg-indigo-50 p-4">
                                            <div className="flex size-11 shrink-0 items-center justify-center 
                                                rounded-xl bg-indigo-100 text-indigo-600">
                                                <Phone className="size-5" />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-slate-800">
                                                    Call support
                                                </h3>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    placeholder
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 rounded-2xl border border-orange-100 
                                            bg-orange-50 p-4">
                                            <div className="flex size-11 shrink-0 items-center justify-center 
                                                rounded-xl bg-orange-100 text-orange-600">
                                                <MessageCircle className="size-5" />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-slate-800">
                                                    WhatsApp
                                                </h3>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    Chat with us for quick assistance.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 rounded-2xl border border-green-100 
                                            bg-green-50 p-4">
                                            <div className="flex size-11 shrink-0 items-center justify-center 
                                                rounded-xl bg-green-100 text-green-600">
                                                <MapPin className="size-5" />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-slate-800">
                                                    Location
                                                </h3>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    placeholder
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl 
                                shadow-slate-200 md:p-8">
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                        Send us a message
                                    </h2>

                                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                        Fill out the form below and we&apos;ll respond to your enquiry shortly.
                                    </p>
                                </div>

                                <form className="space-y-5">
                                    <div>
                                        <label htmlFor="fullName" className="px-1 text-sm font-semibold text-slate-700">
                                            Full Name
                                        </label>

                                        <input
                                            id="fullName"
                                            name="fullName"
                                            type="text"
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 
                                                px-4 py-3 text-sm text-slate-700 outline-none transition 
                                                placeholder:text-slate-400 focus:border-blue-400 focus:bg-white 
                                                focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="px-1 text-sm font-semibold text-slate-700">
                                            Email Address
                                        </label>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="Enter your email"
                                            autoComplete="email"
                                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 
                                                px-4 py-3 text-sm text-slate-700 outline-none transition 
                                                placeholder:text-slate-400 focus:border-blue-400 focus:bg-white 
                                                focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="px-1 text-sm font-semibold text-slate-700">
                                            Phone Number
                                        </label>

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="Enter your phone number"
                                            autoComplete="tel"
                                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 
                                                px-4 py-3 text-sm text-slate-700 outline-none transition 
                                                placeholder:text-slate-400 focus:border-blue-400 focus:bg-white 
                                                focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="px-1 text-sm font-semibold text-slate-700">
                                            Subject
                                        </label>

                                        <input
                                            id="subject"
                                            name="subject"
                                            type="text"
                                            placeholder="What is this about?"
                                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 
                                                px-4 py-3 text-sm text-slate-700 outline-none transition 
                                                placeholder:text-slate-400 focus:border-blue-400 focus:bg-white 
                                                focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="px-1 text-sm font-semibold text-slate-700">
                                            Message
                                        </label>

                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            placeholder="Tell us how we can help..."
                                            className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 
                                                bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none 
                                                transition placeholder:text-slate-400 focus:border-blue-400 
                                                focus:bg-white focus:ring-4 focus:ring-blue-100"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 
                                            to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg 
                                            shadow-blue-200 transition-all duration-200 hover:from-blue-700 
                                            hover:to-indigo-700 active:scale-[0.98]"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

                <FAQSection />
            </main>

            <SideBar />
            <Footer />
            <WhatsApp />
            <BlurEffect />
        </div>
    );
};
