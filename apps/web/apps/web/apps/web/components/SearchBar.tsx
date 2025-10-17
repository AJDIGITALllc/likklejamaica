export default function SearchBar({ placeholder="Search Likkle Jamaica...", onSearch }:{
  placeholder?: string; onSearch?: (q:string)=>void;
}) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = (e.currentTarget.elements.namedItem("search") as HTMLInputElement).value;
    onSearch?.(q);
  };
  return (
    <form onSubmit={submit} className="flex items-center w-full max-w-xl mx-auto mt-4 bg-white rounded-full shadow-md overflow-hidden">
      <input name="search" placeholder={placeholder} className="flex-grow px-4 py-3 text-black focus:outline-none" />
      <button type="submit" className="px-6 py-3 bg-[#187A3C] text-white font-bold hover:bg-[#FFD34F] hover:text-black transition-all">Search</button>
    </form>
  );
}
