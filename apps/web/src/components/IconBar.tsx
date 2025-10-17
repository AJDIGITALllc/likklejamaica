const items = [
  { name: "Home", src: "/assets/icons/Likkle__Jamaica_Icons_Home.png" },
  { name: "Deals", src: "/assets/icons/Likkle__Jamaica_Icons_Deal.png" },
  { name: "Food", src: "/assets/icons/Likkle__Jamaica_Icons_Food.png" },
  { name: "Events", src: "/assets/icons/Likkle__Jamaica_Icons_Event.png" },
  { name: "Nearby", src: "/assets/icons/Likkle__Jamaica_Icons_Nearby.png" },
];

export default function IconBar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: 16,
        justifyContent: "center",
        flexWrap: "wrap",
        padding: "8px 0",
      }}
    >
      {items.map((it) => (
        <div
          key={it.name}
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            padding: "8px 10px",
            background: "white",
            borderRadius: 12,
            border: "1px solid #eee",
          }}
        >
          <img src={it.src} alt={it.name} width={22} height={22} />
          <span>{it.name}</span>
        </div>
      ))}
    </nav>
  );
}
