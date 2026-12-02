export default function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="wrap pt-40 pb-16 md:pt-52 md:pb-24">
      <h1 className="display max-w-[16ch]">{title}</h1>
      <p className="lead mt-8">{children}</p>
    </div>
  );
}
