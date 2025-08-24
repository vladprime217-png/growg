import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  User,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  Lock,
  ArrowRight,
} from "lucide-react";

// Вспомогательные функции
const randChar = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return alphabet[Math.floor(Math.random() * alphabet.length)];
};

const genCode = () => {
  const open = Array.from({ length: 8 }, randChar).join("");
  const hidden = "••••-••••-••••";
  return { open, hidden };
};

// Случайный ник для уведомлений
const randomNick = () => {
  const syllables = [
    "Dark",
    "Fox",
    "Pro",
    "Kit",
    "Sun",
    "Sky",
    "Wolf",
    "Zero",
    "Max",
    "Neo",
  ];
  return (
    syllables[Math.floor(Math.random() * syllables.length)] +
    syllables[Math.floor(Math.random() * syllables.length)] +
    Math.floor(Math.random() * 99)
  );
};

export default function App() {
  const [code, setCode] = useState(() => genCode());
  const [nick, setNick] = useState("");
  const [step, setStep] = useState("idle");
  const canGoNext = nick.trim().length >= 3;

  const regenerate = () => {
    setCode(genCode());
    setNick("");
    setStep("idle");
  };

  // ===== Дополнительно: уведомления и онлайн =====
  const [toasts, setToasts] = useState([]);
  const [online, setOnline] = useState(
    Math.floor(Math.random() * (1200 - 540)) + 540
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setToasts((prev) => [...prev, { id: Date.now(), nick: randomNick() }]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        setToasts((prev) => prev.slice(1));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toasts]);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnline(Math.floor(Math.random() * (1200 - 540)) + 540);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-100 selection:bg-sky-500/30 overflow-hidden">
      {/* Анимированные частицы */}
      <div className="absolute inset-0 -z-10">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-sky-500/30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              x: [null, Math.random() * window.innerWidth],
              y: [null, Math.random() * window.innerHeight],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          />
        ))}
      </div>

      {/* Шапка */}
      <header className="border-b border-white/10 sticky top-0 backdrop-blur bg-slate-900/70 z-10">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sky-500/10 ring-1 ring-sky-500/30">
              <KeyRound className="w-5 h-5" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">GrowG Codes</h1>
          </div>
          <motion.span
            key={online}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-sm text-sky-400 font-semibold"
          >
            Онлайн: {online}
          </motion.span>
          <button
            onClick={regenerate}
            className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 ring-1 ring-white/10 transition"
            title="Сгенерировать новый код"
          >
            <RefreshCw className="w-4 h-4" /> Новый код
          </button>
        </div>
      </header>

      {/* Основной блок */}
      <main className="mx-auto max-w-3xl px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 md:p-8 shadow-2xl shadow-black/20"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-sky-400 uppercase">
                КОД НА КИТЦУНЭ
              </h2>
              <p className="text-slate-400 mt-3">
                Первая часть доступна сразу, закрытую часть можно открыть после верификации.
              </p>
            </div>
            <div className="hidden md:block p-3 rounded-xl bg-sky-500/10 ring-1 ring-sky-500/30">
              <Lock className="w-6 h-6" />
            </div>
          </div>

          {/* Карточка кода */}
          <div className="mt-6 grid gap-4">
            <div className="rounded-xl bg-black/30 ring-1 ring-white/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="font-mono text-lg md:text-xl tracking-widest text-center sm:text-left">
                <span className="text-sky-300">{code.open}</span>
                <span className="text-slate-500">-</span>
                <span className="text-slate-500">{code.hidden}</span>
              </div>
              <button
                onClick={() => setStep("ask-nick")}
                className="w-full sm:w-auto inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 transition"
              >
                Открыть закрытую часть <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Шаги */}
            <AnimatePresence initial={false}>
              {step === "ask-nick" && (
                <motion.div
                  key="ask-nick"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 ring-1 ring-white/10">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="grow">
                      <p className="text-sm text-slate-300">
                        Введите ваш ник Roblox для проверки и продолжения верификации:
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-col sm:flex-row gap-2">
                    <input
                      value={nick}
                      onChange={(e) => setNick(e.target.value)}
                      placeholder="Ваш ник Roblox"
                      className="w-full rounded-lg bg-black/30 ring-1 ring-white/10 px-3 py-2 outline-none focus:ring-sky-500/40"
                    />
                    <button
                      onClick={() => setStep("nick-ok")}
                      disabled={!canGoNext}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-600 enabled:hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      Далее <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === "nick-ok" && (
                <motion.div
                  key="nick-ok"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5" />
                    <div className="grow">
                      <p className="text-sm">
                        <span className="font-semibold">Пользователь найден:</span>{" "}
                        <span className="font-mono">{nick.trim()}</span>
                      </p>
                      <div className="mt-2 flex items-start gap-3 text-sm text-slate-300">
                        <ShieldCheck className="w-4 h-4 mt-0.5" />
                        <p>
                          Следующий этап верификации нужен, чтобы избежать спама и частого использования.
                          <span className="block mt-1 text-red-400">
                            ⚠️ Аккаунтам младше 2 недель пройти верификацию не удастся.
                          </span>
                        </p>
                      </div>
                      <div className="mt-3">
                        <a
                          href="https://www.roblox.com.pa/communities/6916254626/Verify-Games"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 transition"
                        >
                          Пройти верификацию <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === "final" && (
                <motion.div
                  key="final"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/30 p-4 text-center"
                >
                  <p className="font-mono text-xl tracking-widest text-emerald-300">
                    {code.open}-{Array.from({ length: 12 }, randChar).join("")}
                  </p>
                  <p className="mt-2 text-sm text-emerald-200">
                    Закрытая часть успешно открыта!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Уведомления снизу */}
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex flex-col gap-2 z-50">
          <AnimatePresence>
            {toasts.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                transition={{ duration: 0.4 }}
                className="px-4 py-2 rounded-xl bg-black/70 text-slate-100 text-sm shadow-lg"
              >
                🦊 Пользователь <span className="font-semibold">{t.nick}</span> забрал код на китсуне!
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
