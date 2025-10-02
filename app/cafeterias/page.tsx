const cafeterias = [
  { id: 1, nombre: "Café Aroma", direccion: "Calle 10 #23-45" },
  { id: 2, nombre: "Latte House", direccion: "Av. Principal 56" },
  { id: 3, nombre: "Espresso Bar", direccion: "Cra. 15 #12-34" },
];

export default function CafeteriasPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Nuestras Cafeterías</h2>
      <ul className="space-y-3">
        {cafeterias.map((cafe) => (
          <li key={cafe.id} className="p-4 bg-white shadow rounded-lg">
            <h3 className="text-xl font-bold">{cafe.nombre}</h3>
            <p>{cafe.direccion}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
