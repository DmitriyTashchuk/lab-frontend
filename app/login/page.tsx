import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <div className="bg-paper border border-line p-8 rounded-2xl shadow-lg w-96">
                <h1 className="text-2xl font-bold mb-2 text-center text-choco-800">
                    Вхід у систему
                </h1>
                <p className="text-sm text-center text-choco-600 mb-6">
                    Авторизуйтесь, щоб отримати доступ до панелі моніторингу
                </p>
                <form className="space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-left text-choco-700 font-medium mb-1"
                        >
                            Електронна пошта
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            className="w-full px-4 py-2 border border-line rounded-lg bg-choco-50 cursor-not-allowed"
                            disabled
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-left text-choco-700 font-medium mb-1"
                        >
                            Пароль
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-2 border border-line rounded-lg bg-choco-50 cursor-not-allowed"
                            disabled
                        />
                    </div>

                    <button
                        type="button"
                        disabled
                        className="w-full py-2 bg-choco-700 text-cream rounded-lg opacity-60 cursor-not-allowed"
                    >
                        Авторизація тимчасово недоступна
                    </button>
                </form>

                <div className="text-center mt-6">
                    <Link
                        href="/"
                        className="text-choco-600 hover:text-choco-800 hover:underline text-sm font-medium"
                    >
                        Повернутись на головну
                    </Link>
                </div>
            </div>
        </div>
    );
}