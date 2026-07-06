import { useNavigate } from "react-router-dom";
import { HomeButton } from "../components/common/HomeButton";
import SignUpImage from "../assets/auth/SignUpImage.png";

export const SignIn = () => {

    const navigate = useNavigate();

    return (
        <section className="min-h-[100dvh] grid md:grid-cols-2">
            <div className="hidden md:block bg-slate-100">
                <div className="h-screen w-full flex items-center justify-center text-slate-400">
                    <img src={SignUpImage} alt="SignIn Image" className="h-full w-full object-cover" />
                </div>
            </div>

            <div className="flex items-center justify-center px-8">
                <div className="bg-white w-full max-w-md">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Sign In to{" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                            bg-clip-text">
                            TendersHub
                        </span>
                    </h1>

                    <p className="mt-2 text-slate-500 text-sm">
                        Access your account and track tenders easily.
                    </p>

                    <form className="mt-6 space-y-4">
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none 
                                focus:ring-2 focus:ring-indigo-400"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none 
                                focus:ring-2 focus:ring-indigo-400"
                        />

                        <button className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r 
                            from-blue-600 to-indigo-600 hover:to-indigo-500 transition cursor-pointer"
                        >
                            Sign In
                        </button>
                    </form>

                    <p className="mt-4 text-sm text-slate-500 text-center">
                        Don't have an account?{" "}
                        <span onClick={() => navigate("/signup")} className="text-indigo-600 font-semibold 
                            cursor-pointer">
                            Sign Up
                        </span>
                    </p>
                </div>
            </div>

            <HomeButton />
        </section>
    );
};
