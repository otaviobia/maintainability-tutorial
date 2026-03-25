const REGIONS = ['Kanto', 'Johto', 'Hoenn', 'Sinnoh', 'Unova'];

export function Sidebar() {
  return (
    <aside className="w-56 bg-gray-100 p-4 border-r border-gray-200">
      <nav>
        <ul className="flex flex-col gap-1">
          {REGIONS.map((region) => (
            <li key={region}>
              <button className="w-full text-left px-3 py-2 text-blue-600 font-medium rounded-md hover:bg-gray-200 transition-colors">
                {region}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}