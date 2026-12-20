const variants = {
  primary: 'bg-emerald text-white hover:bg-emerald-900',
  gold: 'bg-gold text-white hover:bg-gold-900',
  outline: 'border border-emerald text-emerald hover:bg-emerald-50',
};

export default function Button({ variant = 'primary', href, className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${variants[variant]} ${className}`;
  if (href) return <a href={href} className={cls} {...props}>{children}</a>;
  return <button type="button" className={cls} {...props}>{children}</button>;
}
