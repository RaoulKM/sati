const colors = ["bg-sati-red", "bg-sati-yellow", "bg-sati-green", "bg-sati-blue", "bg-sati-magenta"];

/** Bande aux 5 couleurs des personnages du logo. */
export default function BrandStripe() {
  return (
    <div aria-hidden="true" className="flex h-1.5">
      {colors.map((c) => (
        <div key={c} className={`flex-1 ${c}`} />
      ))}
    </div>
  );
}
