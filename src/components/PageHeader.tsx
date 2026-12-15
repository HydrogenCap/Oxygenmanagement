type PageHeaderProps = {
  title: string;
  lede?: string;
};

const PageHeader = ({ title, lede }: PageHeaderProps) => {
  return (
    <header className="bg-charcoal">
      <div className="container-narrow py-12 md:py-16">
        <h1 className="max-w-3xl text-balance text-off-white">{title}</h1>
        {lede ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-off-white/80">{lede}</p>
        ) : null}
      </div>
    </header>
  );
};

export default PageHeader;
