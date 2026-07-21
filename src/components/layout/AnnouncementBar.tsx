const messages = [
  "CALÇADOS NO ATACADO E VAREJO",
  "MODELOS INFANTIS E ADULTOS",
  "ENTREGA COM FRETE CALCULADO",
  "FAÇA SEU PEDIDO PELO WHATSAPP",
];

export function AnnouncementBar() {
  const track = [...messages, ...messages, ...messages, ...messages];
  return (
    <div className="w-full overflow-hidden border-b border-ink/10 bg-ink text-cream">
      <div className="relative flex whitespace-nowrap py-2.5">
        <div className="flex shrink-0 animate-marquee gap-12 pr-12">
          {track.map((message, index) => (
            <span
              key={index}
              className="flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase"
            >
              <span className="inline-block h-1 w-1 rounded-full bg-brand" />
              {message}
            </span>
          ))}
        </div>
        <div aria-hidden className="flex shrink-0 animate-marquee gap-12 pr-12">
          {track.map((message, index) => (
            <span
              key={index}
              className="flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase"
            >
              <span className="inline-block h-1 w-1 rounded-full bg-brand" />
              {message}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
