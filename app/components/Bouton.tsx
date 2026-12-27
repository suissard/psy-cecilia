import { useEffect, useState, type ComponentProps, type CSSProperties, type MouseEvent } from "react";

const couleurs = [
  ["var(--rose)", "#fad9df"],
  ["var(--ocre)", "#fff3cc"],
  ["var(--bleu)", "#bfe3ea"],
];

/** Fleurs cachées derrière le bouton : position en % de la largeur, bord d'où elles sortent. */
const cachees = [
  { x: 9, bord: "haut", taille: 1.7 },
  { x: 33, bord: "haut", taille: 1.35 },
  { x: 66, bord: "haut", taille: 1.8 },
  { x: 92, bord: "haut", taille: 1.4 },
  { x: 20, bord: "bas", taille: 1.35 },
  { x: 80, bord: "bas", taille: 1.6 },
];

/** Éclat : fleurs et pétales qui s'écartent du bouton, puis retombent en s'effaçant. */
const morceaux = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * 2 * Math.PI + (i % 3) * 0.12;
  const distance = 2.6 + ((i * 7) % 5) * 0.5;
  return {
    petale: i % 2 !== 0,
    style: {
      left: `${Math.round(50 + 42 * Math.cos(angle))}%`,
      top: `${Math.round(50 + 30 * Math.sin(angle))}%`,
      "--dx": `${(distance * Math.cos(angle)).toFixed(2)}rem`,
      "--dy": `${(distance * Math.sin(angle)).toFixed(2)}rem`,
      "--tour": `${(i % 2 ? 1 : -1) * (90 + ((i * 37) % 120))}deg`,
      animationDelay: `${(i % 4) * 30}ms`,
    } as CSSProperties,
  };
});

function Fleur({ n, petale = false }: { n: number; petale?: boolean }) {
  const [tour, coeur] = couleurs[n % 3];
  return (
    <svg viewBox="-25 -25 50 50">
      {petale ? (
        <ellipse rx="9" ry="14" fill={tour} />
      ) : (
        <>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cy="-13" rx="8" ry="11" fill={tour} transform={`rotate(${a})`} />
          ))}
          <circle r="7.5" fill={coeur} />
        </>
      )}
    </svg>
  );
}

type Props = { plein?: boolean; enveloppe?: string } & (
  | ({ href: string } & ComponentProps<"a">)
  | ({ href?: undefined } & ComponentProps<"button">)
);

/** Bouton du site : des fleurs sortent au survol, et s'envolent au clic. */
export function Bouton({ plein, enveloppe, ...props }: Props) {
  const [eclat, setEclat] = useState(0);
  useEffect(() => {
    if (!eclat) return;
    const fin = setTimeout(() => setEclat(0), 1600);
    return () => clearTimeout(fin);
  }, [eclat]);

  const className = `bouton${plein ? " plein" : ""}`;
  const eclater = () => setEclat((n) => n + 1);

  return (
    <span className={`fleuri${enveloppe ? ` ${enveloppe}` : ""}${eclat ? " eclate" : ""}`}>
      <span className="floraison" aria-hidden="true">
        {cachees.map(({ x, bord, taille }, i) => (
          <span
            key={i}
            className={bord}
            style={{ left: `${x}%`, width: `${taille}rem`, "--retard": `${((i * 5) % 6) * 45}ms` } as CSSProperties}
          >
            <Fleur n={i} />
          </span>
        ))}
        {eclat > 0 && (
          <span key={eclat}>
            {morceaux.map(({ petale, style }, i) => (
              <span key={i} className={petale ? "morceau petale" : "morceau"} style={style}>
                <Fleur n={i >> 1} petale={petale} />
              </span>
            ))}
          </span>
        )}
      </span>
      {props.href !== undefined ? (
        <a
          {...props}
          className={className}
          onClick={(e: MouseEvent<HTMLAnchorElement>) => {
            eclater();
            props.onClick?.(e);
          }}
        />
      ) : (
        <button
          type="button"
          {...props}
          className={className}
          onClick={(e: MouseEvent<HTMLButtonElement>) => {
            eclater();
            props.onClick?.(e);
          }}
        />
      )}
    </span>
  );
}
