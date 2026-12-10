import Image from 'next/image';

type Props = {
  name: string;
  role: string;
  initials: string;
  /** a portrait under public/images without ".webp"; empty shows the initials */
  photo: string;
  message: string[];
  /** true for the first person on a page, so the picture loads straight away */
  eager?: boolean;
};

/** One person: portrait, name, role and a short message. Every second one is mirrored by CSS. */
export default function LeaderRow({ name, role, initials, photo, message, eager = false }: Props) {
  return (
    <article className={`leader${message.length ? '' : ' leader--short'}`}>
      <figure className="leader__photo">
        {photo ? (
          <Image src={`/images/${photo}.webp`} width={640} height={800} alt={`${name}, ${role}`} sizes="(max-width: 820px) 80vw, 380px" loading={eager ? 'eager' : 'lazy'} />
        ) : (
          <span className="leader__initials" role="img" aria-label={`${name}, ${role}`}>
            {initials}
          </span>
        )}
      </figure>
      <div className="leader__text">
        <span className="tag">{role}</span>
        <h2>{name}</h2>
        {message.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
