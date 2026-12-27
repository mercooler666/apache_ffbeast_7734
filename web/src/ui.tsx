import type { ReactNode } from 'react';

export function Group({ title, note, children }: { title?: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="group">
      {title && <h2>{title}</h2>}
      <div className="card">{children}</div>
      {note && <p className="note">{note}</p>}
    </section>
  );
}

interface RowProps {
  title: ReactNode;
  detail?: ReactNode;
  value?: ReactNode;
  icon?: ReactNode;
  color?: string;
  href?: string;
  download?: boolean;
  onClick?: () => void;
  selected?: boolean;
}

export function Row({ title, detail, value, icon, color, href, download, onClick, selected }: RowProps) {
  const body = (
    <>
      {icon && <span className="icon" style={{ background: color }} aria-hidden>{icon}</span>}
      <span className="row-text">
        <span>{title}</span>
        {detail && <small>{detail}</small>}
      </span>
      {value && <span className="row-value">{value}</span>}
      {selected !== undefined ? <span className="check" aria-hidden>{selected ? '✓' : ''}</span>
        : (href || onClick) && <span className="chevron" aria-hidden>{download ? '↓' : '›'}</span>}
    </>
  );
  if (href) {
    const external = href.startsWith('http');
    return (
      <a className="row" href={href} download={download || undefined} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        {body}
      </a>
    );
  }
  if (onClick) return <button type="button" className="row" onClick={onClick} aria-pressed={selected}>{body}</button>;
  return <div className="row">{body}</div>;
}

export function Segmented<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button type="button" key={o.id} aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="row">
      <span className="row-text">{label}</span>
      <input type="checkbox" role="switch" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}
