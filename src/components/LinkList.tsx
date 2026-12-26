type Props = { links: { label: string; url: string }[] };

export default function LinkList({ links }: Props) {
  return (
    <div className="links">
      {links.map(({ label, url }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ))}
    </div>
  );
}
