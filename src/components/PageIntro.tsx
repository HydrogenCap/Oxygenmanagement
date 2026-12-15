type PageIntroProps = {
  title: string;
  lede?: string;
};

export function PageIntro({ title, lede }: PageIntroProps) {
  return (
    <header className="border-b border-border">
      <div className="container-narrow py-14 md:py-20">
        <h1 className="max-w-3xl">{title}</h1>
        {lede ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{lede}</p>
        ) : null}
      </div>
    </header>
  );
}
