export default function SectionTitle({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="text-center mb-12">
      <h2 className={`font-montserrat font-extrabold text-3xl sm:text-4xl ${light ? "text-white" : "text-navy"}`}>
        {children}
      </h2>
      <div className="mt-3 mx-auto w-20 h-1 bg-gold rounded-full" />
    </div>
  );
}
