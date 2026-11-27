import { useEffect, useState } from "react";
//import Chart from "react-apexcharts";
import Highcharts from "highcharts";
import * as HighchartsMoreModule from "highcharts/highcharts-more";
import HighchartsReact from "highcharts-react-official";

// Inicialización compatible con Vite / ESM
const HighchartsMore = HighchartsMoreModule.default || HighchartsMoreModule;
if (typeof HighchartsMore === "function") {
    HighchartsMore(Highcharts);
}

const Inventario = () => {
    const [infoInventario, setInfoInventario] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerInventario = async () => {
            try {
                const apiUrl = `http://192.168.17.25:3000/avances/inventario`;
                //const apiUrl = `http://192.168.17.25:3000/avances/inventario`;

                const response = await fetch(apiUrl);

                if (!response.ok) {
                    throw new Error("Error al consultar la API");
                }

                const datos = await response.json();

                if (!Array.isArray(datos)) {
                    throw new Error("La API no devolvió un arreglo");
                }

                console.log("Datos recibidos:", datos);

                setInfoInventario(datos);
                setError(null);

            } catch (error) {
                console.error("Error al consultar inventario:", error);
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };

        obtenerInventario();

        const intervalo = setInterval(obtenerInventario, 60000);

        return () => clearInterval(intervalo);

    }, []);

    return (
        <div>
            <h1>Inventario</h1>

            {cargando ? (
                <p>Cargando inventario...</p>
            ) : error ? (
                <p>Error: {error}</p>
            ) : (
                <>
                    <p>Total de productos: {infoInventario.length}</p>
                    <p>Bienvenido al módulo de Inventario.</p>
                </>
            )}

        </div>
    );
}

export default Inventario;