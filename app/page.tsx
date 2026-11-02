import Link from "next/link";

const features = [
  {
    title: "Контроль температури",
    text: "Безперервне відстеження температури в камерах із графіком змін та налаштовуваними порогами норми.",
  },
  {
    title: "Стан дверей",
    text: "Фіксація відкриття та закриття дверей, виділення на графіку проміжків, коли двері були відчинені.",
  },
  {
    title: "Миттєвий статус",
    text: "Поточний стан кожної камери – «Норма» або «Відхилення» – видно одразу, без аналізу показників.",
  },
  {
    title: "Історія показників",
    text: "Динаміка температури та подій відкриття дверей за обраний період для аналізу режиму зберігання.",
  },
];

const steps = [
  {
    title: "Збір даних",
    text: "Давачі температури та дверей передають показники з холодильного обладнання.",
  },
  {
    title: "Аналіз",
    text: "Система порівнює значення із заданими порогами та визначає стан камери.",
  },
  {
    title: "Реагування",
    text: "Персонал бачить відхилення на панелі та вчасно втручається, не допускаючи псування продукції.",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <section className="bg-paper border border-line rounded-3xl shadow-sm px-8 py-12 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-choco-400 mb-3">
          Моніторинг холодильного обладнання
        </p>
        <h1 className="text-4xl font-bold text-choco-800 mb-4">
          Температурний режим під постійним контролем
        </h1>
        <p className="max-w-2xl mx-auto text-choco-700/80 mb-8">
          Система збирає показники давачів температури та стану дверей,
          візуалізує їх на зрозумілих графіках і одразу повідомляє про
          відхилення від норми.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/dashboard-temp"
            className="px-6 py-3 rounded-xl bg-choco-700 text-cream font-medium hover:bg-choco-800 transition-colors"
          >
            Температура
          </Link>
          <Link
            href="/dashboard-door"
            className="px-6 py-3 rounded-xl border border-choco-300 text-choco-700 font-medium hover:bg-choco-50 transition-colors"
          >
            Стан дверей
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-choco-800 mb-6">
          Можливості системи
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-paper border border-line rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-choco-700 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-choco-700/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-choco-800 mb-6">
          Як це працює
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {steps.map((item, index) => (
            <li
              key={item.title}
              className="bg-choco-50 border border-line rounded-2xl p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-choco-700 text-cream text-sm font-bold mb-3">
                {index + 1}
              </span>
              <h3 className="font-semibold text-choco-800 mb-1">{item.title}</h3>
              <p className="text-sm text-choco-700/80">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}