export interface Personaje{
    id: string;
    nombre: string;
    tipo: string;
    nivelPoder: number;
}

export type DatosPersonaje = Omit<Personaje, 'id'>;