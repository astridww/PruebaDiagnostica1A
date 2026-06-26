import { useForm } from 'react-hook-form';
import { useEvents } from '../hooks/UseApi';
import { Input } from '../components/Input'; 
import { EventCard } from '../components/EventCard';

export const EventsPage = () => {
  const { events, loading, error, addEvent } = useEvents();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    const payload = {
      customerName: data.customerName,
      cantPieces: Number(data.cantPieces),
      eventDate: data.eventDate
    };

    const success = await addEvent(payload);
    if (success) reset(); 
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-12 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        <header className="mb-12 border-b border-zinc-800 pb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">Evaluación Práctica</span>
          <h1 className="text-4xl font-extrabold tracking-tight mt-1 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            Control de Eventos
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* FORMULARIO POST - APUNTA A /insert */}
          <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-xl lg:col-span-1">
            <h2 className="text-xl font-bold text-white mb-1">Registrar Evento</h2>
            <p className="text-zinc-500 text-xs mb-6">Operación POST adaptada a tu Backend</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
              <Input 
                label="Nombre del Cliente"
                type="text"
                placeholder="Ej. Carlos Mendoza"
                error={errors.customerName?.message}
                {...register("customerName", { required: "El nombre es obligatorio" })}
              />

              <Input 
                label="Cantidad de Piezas"
                type="number"
                placeholder="Ej. 50"
                error={errors.cantPieces?.message}
                {...register("cantPieces", { 
                  required: "La cantidad es obligatoria",
                  min: { value: 1, message: "Mínimo 1 pieza" }
                })}
              />

              <Input 
                label="Fecha del Evento"
                type="date"
                error={errors.eventDate?.message}
                {...register("eventDate", { required: "La fecha es obligatoria" })}
              />

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600 text-black font-bold p-3 rounded-lg transition-all disabled:opacity-50 text-sm uppercase tracking-wider"
              >
                {isSubmitting ? 'Guardando...' : 'Guardar Evento'}
              </button>
            </form>
          </section>

          {/* LISTA DE CARDS - APUNTA AL POST DE LA RAÍZ */}
          <section className="lg:col-span-2">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white">Eventos Activos</h2>
                <p className="text-zinc-500 text-xs">Información devuelta desde Mongo</p>
              </div>
              <span className="bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full text-xs font-mono text-cyan-400">
                {events.length} items
              </span>
            </div>

            {loading && <p className="text-zinc-400 text-sm animate-pulse text-center py-8">Buscando eventos...</p>}
            {error && <p className="text-red-400 text-sm text-center py-4">❌ Error: {error}</p>}
            
            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {events.map((event, index) => (
                  <EventCard 
                    key={event._id || index} 
                    customerName={event.customerName}
                    cantPieces={event.cantPieces}
                    eventDate={event.eventDate}
                  />
                ))}
                {events.length === 0 && (
                  <p className="text-zinc-600 text-sm col-span-2 text-center py-12 border border-dashed border-zinc-800 rounded-xl">
                    No hay eventos registrados en este momento.
                  </p>
                )}
              </div>
            )}
          </section>

        </div>
      </div>
    </div>
  );
};