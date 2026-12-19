"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronRight, Feather, Heart, Sparkles } from "lucide-react";

const LETTER_BODY = `Quiero pedirte perdón por no haber sido la persona que mereces, por mis malas actitudes, por las cosas que hice mal y por todas esas veces en las que, de una u otra manera, pude haberte lastimado. Sé que hay cosas en mí que no están bien y que debo mejorar, y lamento que hayas tenido que vivir esas partes de mí.

Quiero que sepas que me gustas muchísimo, que disfruto demasiado estar contigo, compartir momentos a tu lado y todo lo bonito que me haces sentir. Precisamente por eso, esta decisión no es fácil para mí. Pero, aunque me gustas demasiado, hay algo dentro de mí que me dice que no estoy sintiendo lo mismo que tú, y me duele reconocerlo porque sé que mereces a alguien que pueda corresponderte de la misma manera, sin dudas ni sentimientos a medias.

A veces siento que no soy suficiente para ti y, aunque podríamos seguir intentándolo, sinceramente no quiero que te quedes esperando algo de mí que quizás nunca llegue a nacer de la manera en que tú lo mereces. No quiero que sigas entregándome tu tiempo, tu cariño y tus sentimientos mientras yo no puedo darte la misma seguridad ni el mismo amor.

Me duele pensar que puedo estar haciéndote daño y que, por no saber cómo manejar lo que siento, termine lastimando a una persona que no merece eso. Por eso creo que lo más honesto es dejar las cosas hasta aquí, aunque una parte de mí quiera seguir compartiendo momentos contigo.

Como dicen, lo que no nace no crece y tampoco florece. Y por mucho que me gustes, no quiero forzar sentimientos ni construir algo sobre una base en la que no estoy seguro de poder darte lo que necesitas.

Te pido perdón por hacerte invertir tu tiempo, por permitir que pusieras tus sentimientos en mí y por no poder corresponderte como esperabas. Nunca quisiera que pensaras que no vales lo suficiente, porque esto no se trata de que te falte algo a ti. Se trata de lo que yo siento, de lo que no logro sentir de la misma manera y de reconocerlo antes de que terminemos haciéndonos más daño.

Gracias por los momentos bonitos, por tu cariño y por permitirme conocerte y compartir una parte de mi vida contigo. De corazón, deseo que encuentres a alguien que te quiera con la misma intensidad con la que tú sabes querer, que te dé tranquilidad, que te elija sin dudar y que nunca te haga sentir que tienes que esforzarte para recibir el amor que mereces.

Perdóname por no haber podido ser esa persona para ti. No te digo esto porque no me importes, sino porque precisamente me importas y no quiero seguir alimentando una ilusión que no sé si podré corresponder.`;

export default function LetterExperience() {
  const [isOpen, setIsOpen] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const isFinished = charIndex >= LETTER_BODY.length;

  useEffect(() => {
    if (!isOpen || isFinished) return;

    const timer = window.setInterval(() => {
      setCharIndex((prev) => {
        if (prev + 1 >= LETTER_BODY.length) {
          window.clearInterval(timer);
          return LETTER_BODY.length;
        }
        return prev + 1;
      });
    }, 22);

    return () => {
      window.clearInterval(timer);
    };
  }, [isOpen, isFinished]);

  const handleOpenLetter = () => {
    setIsOpen(true);
  };

  const handleShowFullLetter = () => {
    setCharIndex(LETTER_BODY.length);
  };

  const displayedText = LETTER_BODY.slice(0, charIndex);

  return (
    <>
      {/* Botón flotante opcional mientras se escribe la carta */}
      {isOpen && !isFinished && (
        <header className="sticky top-3 sm:top-4 z-40 w-full max-w-4xl mx-auto px-4 flex items-center justify-end pt-1">
          <button
            type="button"
            onClick={handleShowFullLetter}
            className="flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-full border text-xs font-medium backdrop-blur-md transition-all duration-300 shadow-md bg-space-800/85 border-slate-700 text-slate-300 hover:border-gold-500/50 hover:text-gold-300 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-xs">Leer completa</span>
          </button>
        </header>
      )}

      {/* Contenido principal */}
      <main className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex-1 flex flex-col items-center justify-center">
        {!isOpen ? (
          <div className="w-full max-w-xl text-center space-y-5 sm:space-y-7 py-2 sm:py-4 animate-gentle-fade">
            <div className="space-y-2.5 sm:space-y-3 px-1">
              <h1 className="text-3xl sm:text-5xl font-celestial font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-amber-200 to-gold-400 text-glow-gold leading-tight">
                Para{" "}
                <span className="italic font-script text-4xl sm:text-6xl text-gold-200 drop-shadow-[0_0_20px_rgba(245,208,97,0.5)]">
                  Dhamar
                </span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto font-light leading-relaxed">
                Hay palabras que merecen ser dichas con el corazón en la mano,
                sin prisa y con toda la sinceridad del mundo.
              </p>
            </div>

            {/* Tarjeta con imágenes y presentación */}
            <div className="relative max-w-md mx-auto w-full group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500/20 via-gold-500/25 to-indigo-500/20 rounded-3xl blur-md group-hover:blur-lg transition-all duration-500" />
              <div className="relative glass-card rounded-2xl p-4 sm:p-6 border border-gold-400/40 shadow-2xl space-y-3.5 sm:space-y-4 text-center">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                  <div className="relative aspect-square rounded-xl sm:rounded-2xl border-2 border-gold-400/70 overflow-hidden shadow-xl shadow-gold-500/15 group-hover:scale-[1.02] transition-transform duration-300">
                    <Image
                      src="/corazon.jpg"
                      alt="Corazón formado con las manos"
                      width={240}
                      height={240}
                      className="w-full h-full object-cover object-center"
                      priority
                    />
                  </div>
                  <div className="relative aspect-square rounded-xl sm:rounded-2xl border-2 border-gold-400/70 overflow-hidden shadow-xl shadow-gold-500/15 group-hover:scale-[1.02] transition-transform duration-300">
                    <Image
                      src="/recuerdo.jpg"
                      alt="Recuerdo juntos en el espejo"
                      width={240}
                      height={240}
                      className="w-full h-full object-cover object-center"
                      priority
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold flex items-center justify-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                    <span>De Mateo</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                    Una carta de disculpa y gratitud por todo lo compartido.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1 sm:pt-2">
              <button
                type="button"
                onClick={handleOpenLetter}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-gold-500 via-amber-400 to-gold-600 text-space-900 font-semibold text-sm sm:text-base shadow-xl shadow-gold-500/30 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto cursor-pointer"
              >
                <span>Abrir Carta</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400">
              * Tómate un momento tranquilo para leerla.
            </p>
          </div>
        ) : (
          <article className="w-full max-w-2xl animate-letter-unfold">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-gold-500/20 via-amber-400/20 to-indigo-500/20 rounded-3xl blur-md" />
              <div className="relative glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-10 border border-gold-400/35 shadow-2xl space-y-5 sm:space-y-6">
                {/* Encabezado de la carta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-700/60">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-gold-400 font-semibold flex items-center gap-1.5">
                      <Feather className="w-3.5 h-3.5" />
                      <span>Carta abierta</span>
                    </p>
                    <h2 className="text-xl sm:text-3xl font-celestial text-gold-300 text-glow-gold mt-1">
                      Para Dhamar, de Mateo
                    </h2>
                  </div>
                  <span className="self-start sm:self-center text-[11px] font-mono text-gold-300/90 bg-space-900/80 px-2.5 py-1 rounded-full border border-gold-500/30">
                    Con honestidad
                  </span>
                </div>

                {/* Cuerpo de la carta con efecto de escritura única */}
                <div className="text-slate-200 text-[15px] sm:text-base leading-7 sm:leading-loose font-light whitespace-pre-line break-words">
                  {displayedText}
                  {!isFinished && (
                    <span
                      className="inline-block w-0.5 h-4 sm:h-5 bg-gold-400 ml-0.5 align-middle animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Firma al terminar */}
                {isFinished && (
                  <div className="pt-4 sm:pt-5 border-t border-slate-700/50 flex flex-col items-end text-right space-y-1 animate-gentle-fade">
                    <p className="text-sm sm:text-base text-slate-300 font-light">
                      Con cariño,
                    </p>
                    <p className="font-script text-3xl sm:text-4xl text-gold-300 text-glow-gold">
                      Mateo
                    </p>
                  </div>
                )}
              </div>
            </div>
          </article>
        )}
      </main>

      {/* Pie de página */}
      <footer className="relative z-10 w-full py-3 sm:py-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center text-[10px] sm:text-[11px] text-slate-400 border-t border-slate-800/80 bg-space-900/60 backdrop-blur-sm px-3">
        <p className="flex items-center justify-center gap-1">
          <span>Escrito con sinceridad bajo las estrellas</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
          <span>para Dhamar</span>
        </p>
      </footer>
    </>
  );
}
