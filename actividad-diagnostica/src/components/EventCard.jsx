// 1. Cambia el nombre de la constante a EventCard e incluye tus propiedades de Mongoose
export const EventCard = ({ customerName, cantPieces, eventDate }) => {
  const formattedDate = eventDate ? new Date(eventDate).toLocaleDateString() : 'Sin fecha';

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-lg hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-3">
          <span className="bg-cyan-500/10 text-cyan-400 text-xs font-semibold px-2.5 py-1 rounded">
            {cantPieces} piezas
          </span>
          <span className="text-zinc-500 text-xs font-mono">{formattedDate}</span>
        </div>
        <h3 className="text-lg font-bold text-white capitalize mb-2">{customerName}</h3>
      </div>
      <div className="mt-4 pt-3 border-t border-zinc-800/60 flex justify-end">
        <span className="text-xs text-zinc-500 font-mono">Evento Mongo</span>
      </div>
    </div>
  );
};