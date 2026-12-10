import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '../hooks';

/** Fades content up into place when it enters the viewport. */
export function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/**
 * A band of Ajrak border that is "block printed" in as it scrolls into view:
 * the segments press down one after another, like a printer working along
 * the cloth with a single wooden block.
 */
export function PrintBand({ segments = 12, tone = 'indigo', className = '' }: { segments?: number; tone?: 'indigo' | 'red'; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`band band--${tone} ${seen ? 'is-printed' : ''} ${className}`} aria-hidden="true">
      {Array.from({ length: segments }, (_, i) => (
        <i key={i} style={{ '--i': i } as CSSProperties} />
      ))}
    </div>
  );
}

export function Kicker({ children, num }: { children: ReactNode; num?: string }) {
  return (
    <p className="kicker">
      <span className="kicker-rosette" aria-hidden="true" />
      {num && <span className="kicker-num">{num}</span>}
      {children}
    </p>
  );
}

export function Ext({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`ext ${className}`}>
      {children}
      <span aria-hidden="true" className="ext-arrow">
        ↗
      </span>
    </a>
  );
}

/** A giant pull quote whose words set one by one, like type being inked. */
export function PullQuote({ quote, source, href }: { quote: string; source: string; href?: string }) {
  const [ref, seen] = useInView<HTMLElement>(0.35);
  const words = quote.split(' ');
  return (
    <figure ref={ref} className={`pull ${seen ? 'is-in' : ''}`}>
      <span className="pull-mark" aria-hidden="true">
        “
      </span>
      <blockquote>
        <p aria-label={quote}>
          {words.map((w, i) => (
            <span key={i} aria-hidden="true" style={{ '--w': i } as CSSProperties}>
              {w}{' '}
            </span>
          ))}
        </p>
      </blockquote>
      <figcaption>
        {href ? <Ext href={href}>{source}</Ext> : source}
      </figcaption>
    </figure>
  );
}
