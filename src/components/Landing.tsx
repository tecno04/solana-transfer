import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { WalletModal } from "@/components/WalletModal";

const FEATURES = [
  {
    title: "Conecta tu Wallet",
    description:
      "Soportamos Phantom, Solflare y Backpack. Elige la que prefieras y conecta de forma segura.",
    icon: "🔗",
  },
  {
    title: "Transfiere SOL",
    description:
      "Envía SOL a cualquier dirección en la red Devnet de forma rápida y sencilla.",
    icon: "💸",
  },
  {
    title: "Explora Transacciones",
    description:
      "Consulta el detalle de cualquier transacción y verifica su estado en Solana Explorer.",
    icon: "🔍",
  },
];

export function Landing() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Orbes de fondo
      gsap.to(".orb-1", {
        x: 100,
        y: -80,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".orb-2", {
        x: -120,
        y: 60,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".orb-3", {
        x: 80,
        y: 100,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Título stagger
      gsap.from(".hero-word", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });

      // Subtítulo
      gsap.from(".hero-subtitle", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power3.out",
      });

      // SOL icon flotante
      gsap.to(".sol-icon", {
        y: -15,
        rotation: 5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Feature cards
      gsap.from(".feature-card", {
        scale: 0.8,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        delay: 0.8,
        ease: "back.out(1.4)",
      });

      // CTA button pulse
      gsap.from(".cta-wrapper", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 1.3,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const titleWords = ["Transfiere", "SOL", "en", "Solana", "Devnet"];

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative overflow-hidden bg-background"
    >
      {/* Orbes de fondo */}
      <div className="orb-1 absolute top-20 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="orb-2 absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
      <div className="orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />

      {/* Hero */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* SOL Icon */}
        <div className="sol-icon mb-8">
          <div className="w-20 h-20 rounded-full bg-linear-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <span className="text-white text-3xl font-bold">S</span>
          </div>
        </div>

        {/* Título */}
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 flex flex-wrap justify-center gap-x-4">
          {titleWords.map((word, i) => (
            <span
              key={i}
              className={`hero-word ${
                word === "SOL" || word === "Solana"
                  ? "bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent"
                  : "text-foreground"
              }`}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Subtítulo */}
        <p className="hero-subtitle text-lg md:text-xl text-muted-foreground text-center max-w-2xl mb-12">
          Una dapp para enviar SOL de forma rápida y segura. Conecta tu wallet,
          transfiere fondos y consulta tus transacciones en tiempo real.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mb-12">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="feature-card p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-purple-500/50 transition-colors"
            >
              <span className="text-4xl mb-4 block">{feature.icon}</span>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="cta-wrapper">
          <WalletModal />
        </div>
      </div>
    </div>
  );
}
