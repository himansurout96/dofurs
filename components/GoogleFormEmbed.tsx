type GoogleFormEmbedProps = {
  title: string;
  description: string;
  formUrl: string;
};

export default function GoogleFormEmbed({ title, description, formUrl }: GoogleFormEmbedProps) {
  const embedUrl = `${formUrl}${formUrl.includes('?') ? '&' : '?'}embedded=true`;

  return (
    <div className="separator">
      <div className="section-shell space-y-8">
        <div className="space-y-3">
          <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">{title}</h2>
          <p className="max-w-2xl text-base text-slate md:text-lg">{description}</p>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-brand-300/60 bg-brand-cream shadow-soft">
          <iframe
            title={title}
            src={embedUrl}
            className="h-[840px] w-full bg-brand-cream"
            loading="lazy"
            frameBorder={0}
            marginHeight={0}
            marginWidth={0}
          >
            Loading…
          </iframe>
        </div>
      </div>
    </div>
  );
}
