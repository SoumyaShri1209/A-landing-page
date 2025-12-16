export default function Button({ children, onClick, href, variant = "primary" }) {
  const base =
    "inline-flex items-center justify-center px-8 py-4 rounded-2xl font-semibold transition-all duration-300";

  const styles = {
    primary: "bg-slate-900 text-white hover:bg-slate-800",
    secondary: "bg-white text-slate-900 hover:bg-slate-100",
  };

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer"
         className={`${base} ${styles[variant]}`}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}
