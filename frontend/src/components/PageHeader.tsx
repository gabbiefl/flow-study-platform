type PageHeaderProps = {
  title: string;
  icon: string;
};

const PageHeader = ({ title, icon }: PageHeaderProps) => {
  return (
    <header>
      {/* banner: gradiente do tema (muda com o data-theme) */}
      <div className="h-24 w-full bg-(image:--banner)" />

      <div className="px-10">
        {/* ícone: sobe metade da altura (-mt-8 = 32px) e sobrepõe o banner */}
        <div className="-mt-8 flex h-16 w-16 items-center justify-center rounded-(--corner-icon) border border-stroke bg-surface text-2xl">
          {icon}
        </div>

        {/* título: abaixo do ícone, alinhado à esquerda */}
        <h1 className="mt-3 font-heading text-(length:--font-size-title) text-foreground">
          {title}
        </h1>
      </div>
    </header>
  );
};

export default PageHeader;
