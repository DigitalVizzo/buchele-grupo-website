import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "gold" | "outline" | "navy";
  className?: string;
  external?: boolean;
};

export default function Button({ children, href = "#", variant = "gold", className = "", external }: ButtonProps) {
  const base = "inline-block font-montserrat font-bold text-sm sm:text-base px-6 py-3 rounded-lg transition-all duration-200 text-center";
  const variants = {
    gold: "bg-gold text-navy hover:bg-yellow-400 shadow-lg hover:shadow-xl",
    outline: "border-2 border-gold text-gold hover:bg-gold hover:text-navy",
    navy: "bg-navy text-white hover:bg-navy-light border border-white/20",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
  }
  return <Link href={href} className={cls}>{children}</Link>;
}
