import React, { useState, useEffect } from 'react';

export default function Pokedex() {
  const [d, setD] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=18')
      .then(r => r.json())
      .then(data => {
        console.log("Success");
        setD(data.results);
      })
      .catch(e => console.error("Error", e));
  }, []);

  const btnClick = () => {
    console.log("Clicked");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-[#cc0000] p-[15px] text-[#ffffff] flex justify-between items-center">
        <h2 className="text-[24px] font-[700] m-0">Pokédex</h2>
        <div className="flex gap-[10px]">
          <input 
            type="text" 
            value={q} 
            onChange={e => setQ(e.target.value)} 
            className="text-[#000000] p-[5px] rounded-[4px]"
          />
          <button 
            onClick={btnClick}
            className="bg-[#ffcc00] text-[#000000] px-[10px] py-[5px] rounded-[4px] font-[600]"
          >
            Buscar
          </button>
        </div>
      </div>

      <div className="flex flex-1">
        <div className="w-[200px] bg-[#f0f0f0] p-[10px]">
          <ul className="list-none p-0 m-0">
            <li className="p-[8px] text-[#0000ff] border-b-[1px] border-b-[#808080] cursor-pointer hover:bg-[#e0e0e0]">Kanto</li>
            <li className="p-[8px] text-[#0000ff] border-b-[1px] border-b-[#808080] cursor-pointer hover:bg-[#e0e0e0]">Johto</li>
            <li className="p-[8px] text-[#0000ff] border-b-[1px] border-b-[#808080] cursor-pointer hover:bg-[#e0e0e0]">Hoenn</li>
          </ul>
        </div>

        <div className="flex flex-wrap p-[20px] gap-[20px] bg-[#ffffff] flex-1">
          {d.map((x, i) => (
            <div key={i} className="w-[150px] p-[10px] border-[2px] border-[#000000] rounded-[10px] text-center flex flex-col items-center">
              <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i + 1}.png`} alt={x.name} className="w-[96px] h-[96px]" />
              <h4 className="capitalize mt-[10px] mb-[15px] text-[18px] font-[600] text-[#333333]">{x.name}</h4>
              <button className="bg-[#ffcc00] w-full py-[8px] rounded-[6px] text-[#000000] font-[700] mt-auto hover:bg-[#e6b800]">Ver detalhes</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}