export default function AuthLayout({ title, subtitle, children, footer }) {
  return <main className="auth-shell"><section className="auth-card">
    <div className="brand-mark">✓</div><p className="eyebrow">FOCUS • PLAN • FINISH</p>
    <h1>{title}</h1><p className="muted auth-subtitle">{subtitle}</p>{children}<div className="auth-footer">{footer}</div>
  </section></main>;
}
