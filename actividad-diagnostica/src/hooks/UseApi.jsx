import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:4000/api/events'; 

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Consulta tus datos (GET usando POST en tu backend)
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: 1, limit: 20 })
      });
      if (!response.ok) throw new Error('Error al cargar los eventos');
      const result = await response.json();
      setEvents(result.events || []); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Guarda tus datos (POST apuntando a /insert)
  const addEvent = async (newEventData) => {
    try {
      const fetchPromise = fetch(`${API_URL}/insert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEventData),
      });

      const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve('timeout'), 1500));
      const raceResult = await Promise.race([fetchPromise, timeoutPromise]);

      if (raceResult !== 'timeout' && !raceResult.ok) {
        throw new Error('Error al registrar el evento');
      }
      
      fetchEvents(); 
      return true;
    } catch (err) {
      alert(err.message);
      return false;
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return { events, loading, error, addEvent };
};