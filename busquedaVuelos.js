export async function buscarVuelos({ origen, destino, fechaSalida }) {
  if (!origen || !destino || !fechaSalida) {
    throw new Error("Origen, destino y fecha de salida son obligatorios.");
  }

  const params = new URLSearchParams({ origen, destino, fechaSalida });
  const response = await fetch(`/api/vuelos?${params.toString()}`, {
    headers: { "Accept": "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Error al consultar vuelos (${response.status})`);
  }

  return response.json();
}
