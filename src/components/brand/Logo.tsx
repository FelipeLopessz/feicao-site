import feicaoLogo from "@/assets/feicao-logo.jpeg";

export function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={feicaoLogo} alt="Feição" className={className + " w-auto object-contain"} />;
}

export function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={"font-display text-2xl font-black tracking-tight text-ink " + className}>
      fei<span className="text-brand">ç</span>ão
    </span>
  );
}
