/* Datos del viaje. Este es el único archivo que hay que editar para cambiar el plan.
   - VIAJE: los 7 días. "lugar" y "desde" apuntan a LUGARES; "foto" apunta a FOTOS.
   - categoria: traslado, actividad, alimentacion o descanso.
   - aviso (opcional): dato verificado que se muestra destacado en la tarjeta. */

/* Se muestra al pie de la página. Cámbiala cada vez que edites el plan. */
const ACTUALIZADO = "martes 22 de diciembre, 6:35 a. m.";

const VIAJE = [
  {
    "id": 1,
    "fecha": "2026-12-25",
    "clave": "viernes-25",
    "dia": "Viernes 25",
    "fechaCompleta": "Viernes 25 de diciembre",
    "corto": "Llegada",
    "icono": "llegada",
    "titulo": "Llegada a Medellín y Acomodación",
    "objetivo": "Traslado sin estrés, cena por domicilio y aprovisionamiento inicial.",
    "exigencia": "Baja",
    "actividades": [
      {
        "hora": "4:30 – 5:30 p. m.",
        "inicio": "16:30",
        "fin": "17:30",
        "categoria": "traslado",
        "titulo": "Vuelo Cúcuta – Medellín/Rionegro",
        "lugar": "cucuta",
        "modo": "vuelo",
        "foto": "aeropuerto-cucuta",
        "descripcion": "Vuelo Cúcuta (CUC) - Medellín/Rionegro (MDE). Recogida de equipaje en el Aeropuerto José María Córdova.",
        "logistica": "Asegurar contacto previo con el transporte reservado."
      },
      {
        "hora": "6:00 – 7:15 p. m.",
        "inicio": "18:00",
        "fin": "19:15",
        "categoria": "traslado",
        "titulo": "Traslado del aeropuerto a la casa",
        "lugar": "casa",
        "desde": "aeropuerto",
        "modo": "carro",
        "foto": "aeropuerto-interior",
        "descripcion": "Traslado directo del Aeropuerto José María Córdova a la casa por el Túnel de Oriente. Al viajar solo con morrales personales, la salida de la terminal aérea será rápida.",
        "logistica": "Microbús/van punto a punto reservado previamente."
      },
      {
        "hora": "7:15 – 8:00 p. m.",
        "inicio": "19:15",
        "fin": "20:00",
        "categoria": "descanso",
        "titulo": "Check-in y descanso inicial",
        "lugar": "casa",
        "foto": "laureles",
        "descripcion": "Check-in, distribución de habitaciones y descanso inicial.",
        "logistica": "Pedir la cena por domicilio (Rappi / iFood) apenas lleguen."
      },
      {
        "hora": "8:00 – 9:30 p. m.",
        "inicio": "20:00",
        "fin": "21:30",
        "categoria": "alimentacion",
        "titulo": "Cena en casa y mercado básico",
        "lugar": "exito",
        "foto": "mercado",
        "descripcion": "Cena en casa. Dos personas salen a hacer el mercado básico para desayunos y cenas (huevos, arepas, queso, pan, fruta, café, agua).",
        "logistica": "El viernes 25 de diciembre muchos supermercados cierran a las 8:00 p. m. Verificar Éxito Laureles o tiendas D1/Ara; si están cerrados, pedir mercado por Rappi Turbo o comprarlo a las 7:00 a. m. del sábado 26 de diciembre.",
        "alerta": true
      }
    ]
  },
  {
    "id": 2,
    "fecha": "2026-12-26",
    "clave": "sabado-26",
    "dia": "Sábado 26",
    "fechaCompleta": "Sábado 26 de diciembre",
    "corto": "Jardín y Explora",
    "icono": "ciencia",
    "titulo": "Naturaleza, Ciencia y Primer Contacto con el Metro",
    "objetivo": "Jardín Botánico en la mañana y Parque Explora en la tarde. Quedan uno al frente del otro y el terreno es plano.",
    "exigencia": "Media",
    "actividades": [
      {
        "hora": "7:00 – 8:00 a. m.",
        "inicio": "07:00",
        "fin": "08:00",
        "categoria": "alimentacion",
        "titulo": "Desayuno y alistamiento",
        "lugar": "casa",
        "foto": "desayuno",
        "descripcion": "Desayuno en casa y alistamiento. Empacar agua, gorras y bloqueador en un par de morrales livianos.",
        "logistica": "Desayuno en casa."
      },
      {
        "hora": "8:15 – 8:50 a. m.",
        "inicio": "08:15",
        "fin": "08:50",
        "categoria": "traslado",
        "titulo": "Traslado al Jardín Botánico",
        "lugar": "botanico",
        "desde": "casa",
        "modo": "carro",
        "foto": "metro",
        "descripcion": "Traslado hacia la zona norte (sector Universidad) para entrar al Jardín apenas abra, a las 9:00 a. m.",
        "logistica": "2 InDrive desde la casa (~15-20 min) o Metro desde Estación Estadio → San Antonio → Universidad."
      },
      {
        "hora": "9:00 – 11:30 a. m.",
        "inicio": "09:00",
        "fin": "11:30",
        "categoria": "actividad",
        "titulo": "Jardín Botánico de Medellín",
        "lugar": "botanico",
        "foto": "botanico",
        "descripcion": "Ingreso gratuito. Recorrido pausado por el Orquideorama, el lago y senderos totalmente planos bajo sombra, con el clima fresco de la mañana.",
        "logistica": "Abre de 9:00 a. m. a 4:00 p. m. Caminata suave con múltiples paradas en bancas."
      },
      {
        "hora": "11:30 a. m. – 1:00 p. m.",
        "inicio": "11:30",
        "fin": "13:00",
        "categoria": "alimentacion",
        "titulo": "Almuerzo en Zona Norte",
        "lugar": "deseos",
        "foto": "deseos",
        "descripcion": "Almuerzo en restaurante económico cercano (zona de Carabobo Norte / Parque de los Deseos) o menú ejecutivo en la plazoleta del sector.",
        "logistica": "Almuerzo económico (~$20.000-$30.000 COP por persona)."
      },
      {
        "hora": "1:00 – 5:00 p. m.",
        "inicio": "13:00",
        "fin": "17:00",
        "categoria": "actividad",
        "titulo": "Parque Explora",
        "lugar": "explora",
        "foto": "explora",
        "descripcion": "Recorrido por el Acuario, el Vivario, las salas interactivas de ciencia y la zona de dinosaurios al aire libre. Cuenta con aire acondicionado, ascensores y bancas.",
        "logistica": "Abre de 10:00 a. m. a 6:30 p. m. y la taquilla cierra a las 5:00 p. m. Comprar las entradas en línea para agilizar el ingreso."
      },
      {
        "hora": "5:00 – 6:00 p. m.",
        "inicio": "17:00",
        "fin": "18:00",
        "categoria": "traslado",
        "titulo": "Regreso a la casa en Metro",
        "lugar": "estadio",
        "desde": "universidad",
        "modo": "metro",
        "foto": "estadio",
        "descripcion": "Metro desde la Estación Universidad, trasbordo en San Antonio y llegada a la Estación Estadio. De ahí a la casa, en carro.",
        "logistica": "Comprar tarjeta Cívica o tiquetes integrados en taquilla."
      },
      {
        "hora": "6:30 – 8:00 p. m.",
        "inicio": "18:30",
        "fin": "20:00",
        "categoria": "descanso",
        "titulo": "Cena ligera y descanso temprano",
        "lugar": "casa",
        "foto": "laureles",
        "descripcion": "Cena ligera en casa y descanso temprano. Preparar ropa cómoda y chaqueta liviana para la salida temprana a Guatapé al día siguiente.",
        "logistica": "Cena en casa. Dormir temprano."
      }
    ]
  },
  {
    "id": 3,
    "fecha": "2026-12-27",
    "clave": "domingo-27",
    "dia": "Domingo 27",
    "fechaCompleta": "Domingo 27 de diciembre",
    "corto": "Guatapé",
    "icono": "barco",
    "titulo": "Excursión a Guatapé y Paseo en Embalse",
    "objetivo": "Conocer Guatapé sin subir la Piedra.",
    "exigencia": "Media-Alta (por duración de jornada)",
    "actividades": [
      {
        "hora": "6:15 – 7:00 a. m.",
        "inicio": "06:15",
        "fin": "07:00",
        "categoria": "traslado",
        "titulo": "Desayuno rápido y encuentro del tour",
        "lugar": "estadio",
        "desde": "casa",
        "modo": "carro",
        "foto": "estadio",
        "descripcion": "Desayuno rápido en casa y traslado corto en carro al punto de encuentro del tour grupal (la mayoría de buses turísticos recogen en la Estación Estadio).",
        "logistica": "Tour grupal en bus turístico (~$95.000-$125.000 COP/persona; suele incluir transporte, almuerzo típico y barco)."
      },
      {
        "hora": "7:30 – 10:00 a. m.",
        "inicio": "07:30",
        "fin": "10:00",
        "categoria": "traslado",
        "titulo": "Trayecto panorámico y paradas en El Peñol",
        "lugar": "viejopenol",
        "desde": "estadio",
        "modo": "carro",
        "foto": "viejo-penol",
        "descripcion": "Trayecto panorámico por el Oriente Antioqueño. Parada breve en el mirador del Nuevo Peñol y en la Réplica del Viejo Peñol (terreno plano para fotos).",
        "logistica": "Llevar snacks y agua para el recorrido en bus."
      },
      {
        "hora": "10:00 – 11:30 a. m.",
        "inicio": "10:00",
        "fin": "11:30",
        "categoria": "actividad",
        "titulo": "Base de la Piedra del Peñol",
        "lugar": "piedra",
        "foto": "piedra",
        "descripcion": "Como el grupo decidió no subir los escalones, disfruten las vistas desde la plazoleta base, tomen fotos panorámicas y tómense un café o jugo mientras el resto del tour baja.",
        "logistica": "Sin escaleras; tiempo para descansar."
      },
      {
        "hora": "11:30 a. m. – 1:00 p. m.",
        "inicio": "11:30",
        "fin": "13:00",
        "categoria": "actividad",
        "titulo": "Paseo en barco por el embalse",
        "lugar": "malecon",
        "foto": "barco",
        "descripcion": "Recorrido guiado de ~1 hora en planchón turístico con música suave, vista a las islas y a la antigua finca sumergida.",
        "logistica": "Usar chaleco salvavidas; es obligatorio para menores de edad."
      },
      {
        "hora": "1:00 – 2:30 p. m.",
        "inicio": "13:00",
        "fin": "14:30",
        "categoria": "alimentacion",
        "titulo": "Almuerzo típico en el malecón de Guatapé",
        "lugar": "malecon",
        "foto": "bandeja-paisa",
        "descripcion": "Almuerzo típico antioqueño (bandeja paisa, trucha o pollo) en el malecón de Guatapé.",
        "logistica": "Incluido en la mayoría de los tours grupales."
      },
      {
        "hora": "2:30 – 4:15 p. m.",
        "inicio": "14:30",
        "fin": "16:15",
        "categoria": "actividad",
        "titulo": "Recorrido por el pueblo de Guatapé",
        "lugar": "zocalos",
        "foto": "zocalos",
        "descripcion": "Calle del Recuerdo, Plazoleta de los Zócalos y Parque Principal. Para descansar las piernas, hay mototaxis (tuk-tuk) que dan un paseo corto por el pueblo.",
        "logistica": "Evitar las calles más empinadas; mantenerse cerca del malecón y la plaza."
      },
      {
        "hora": "4:30 – 7:00 p. m.",
        "inicio": "16:30",
        "fin": "19:00",
        "categoria": "traslado",
        "titulo": "Regreso en bus hacia Medellín",
        "lugar": "estadio",
        "desde": "malecon",
        "modo": "carro",
        "foto": "guatape",
        "descripcion": "Regreso en bus turístico hacia Medellín (Estación Estadio) y regreso a la casa.",
        "logistica": "Cena ligera en casa y descanso profundo."
      }
    ]
  },
  {
    "id": 4,
    "fecha": "2026-12-28",
    "clave": "lunes-28",
    "dia": "Lunes 28",
    "fechaCompleta": "Lunes 28 de diciembre",
    "corto": "Arví y luces",
    "icono": "cable",
    "titulo": "Día Suave Post-Guatapé: Metrocable al Parque Arví y Alumbrados",
    "objetivo": "Recuperar energías con paseo panorámico en Metrocable y alumbrados en la noche.",
    "exigencia": "Baja",
    "actividades": [
      {
        "hora": "7:30 – 8:30 a. m.",
        "inicio": "07:30",
        "fin": "08:30",
        "categoria": "alimentacion",
        "titulo": "Mañana sin afán y desayuno en casa",
        "lugar": "casa",
        "foto": "desayuno",
        "descripcion": "Mañana sin afán. Desayuno tranquilo en casa para recuperarse de la jornada de Guatapé.",
        "logistica": "Desayuno en casa. Llevar chaqueta liviana (en Arví hace frío)."
      },
      {
        "hora": "8:45 – 10:00 a. m.",
        "inicio": "08:45",
        "fin": "10:00",
        "categoria": "traslado",
        "titulo": "Metro y Metrocable al Parque Arví",
        "lugar": "estacionarvi",
        "desde": "estadio",
        "modo": "metro",
        "foto": "metrocable",
        "descripcion": "Traslado en Metro (Estación Estadio → San Antonio → Acevedo) para abordar el Metrocable Línea K + Línea L (Parque Arví). Vuelo panorámico sobre la ciudad y el bosque de niebla.",
        "logistica": "La Línea L tiene tarifa adicional y opera de 9:00 a. m. a 6:00 p. m.",
        "aviso": {
          "titulo": "El lunes sí hay cable a Arví",
          "texto": "El Metro pasó el mantenimiento de la Línea L de los lunes a los martes. Revisen los avisos del Metro la noche anterior.",
          "fuente": "Metro de Medellín",
          "url": "https://www.metrodemedellin.gov.co/al-dia/noticias/estratos-12-y-3-pagaran-75-menos-por-viajar-en-el-metrocable-turistico-arvi"
        }
      },
      {
        "hora": "10:00 a. m. – 1:15 p. m.",
        "inicio": "10:00",
        "fin": "13:15",
        "categoria": "actividad",
        "titulo": "Parque Arví (horario matutino)",
        "lugar": "arvi",
        "foto": "arvi",
        "descripcion": "Disfrutar el mercado campesino de la plazoleta de entrada, tomar chocolate o café caliente con arepa de chócolo y almorzar comida típica en la zona sin hacer caminatas largas por senderos.",
        "logistica": "Almuerzo típico en Arví (~$22.000-$32.000 COP/persona)."
      },
      {
        "hora": "1:30 – 2:45 p. m.",
        "inicio": "13:30",
        "fin": "14:45",
        "categoria": "traslado",
        "titulo": "Descenso y regreso a la casa",
        "lugar": "estadio",
        "desde": "estacionarvi",
        "modo": "metro",
        "foto": "panoramica",
        "descripcion": "Descenso en Metrocable y regreso en Metro hasta la Estación Estadio, saliendo con amplio margen antes del cierre del parque (5:30 p. m.) y evitando congestiones de la tarde.",
        "logistica": "Metro Acevedo → San Antonio → Estadio."
      },
      {
        "hora": "2:45 – 5:30 p. m.",
        "inicio": "14:45",
        "fin": "17:30",
        "categoria": "descanso",
        "titulo": "Siesta y descanso en casa",
        "lugar": "casa",
        "foto": "laureles",
        "descripcion": "Siesta y descanso profundo en casa para recargar energías antes de la salida nocturna.",
        "logistica": "Merienda ligera en casa."
      },
      {
        "hora": "6:00 – 8:30 p. m.",
        "inicio": "18:00",
        "fin": "20:30",
        "categoria": "actividad",
        "titulo": "Alumbrados Navideños en Parques del Río",
        "lugar": "rio",
        "foto": "alumbrados",
        "descripcion": "Salida puntual al encenderse las luces para disfrutar las figuras monumentales y túneles de luz antes de la congestión máxima de las 8:30 p. m. Recorrer únicamente el tramo principal de Parques del Río y mantener al grupo unido.",
        "logistica": "2 InDrive desde la casa (~10 min) o Metro hasta Estación Exposiciones. Regreso antes de las 9:00 p. m.",
        "aviso": {
          "titulo": "Encendidos de 6:00 p. m. a medianoche",
          "texto": "Los alumbrados de este año van del 27 de noviembre al 11 de enero, con entrada libre.",
          "fuente": "El Colombiano",
          "url": "https://www.elcolombiano.com/medellin/alumbrados-epm-2026-encendido-medellin-lugares-horarios-BH44167446"
        }
      }
    ]
  },
  {
    "id": 5,
    "fecha": "2026-12-29",
    "clave": "martes-29",
    "dia": "Martes 29",
    "fechaCompleta": "Martes 29 de diciembre",
    "corto": "Animales",
    "icono": "animales",
    "titulo": "Animales, Outlets bajo techo y Pueblito Paisa de Noche",
    "objetivo": "Completar los infaltables urbanos (sin depender del Parque Arví) cerrando con la vista nocturna desde el Cerro Nutibara.",
    "exigencia": "Media",
    "actividades": [
      {
        "hora": "7:30 – 8:30 a. m.",
        "inicio": "07:30",
        "fin": "08:30",
        "categoria": "traslado",
        "titulo": "Desayuno y salida al Parque de la Conservación",
        "lugar": "conservacion",
        "desde": "casa",
        "modo": "carro",
        "foto": "desayuno",
        "descripcion": "Desayuno en casa y salida hacia el Parque de la Conservación (antiguo Zoológico Santa Fe) para entrar a primera hora (apertura 9:00 a. m.) con clima fresco.",
        "logistica": "2 InDrive desde la casa (~15 min)."
      },
      {
        "hora": "9:00 – 11:30 a. m.",
        "inicio": "09:00",
        "fin": "11:30",
        "categoria": "actividad",
        "titulo": "Parque de la Conservación",
        "lugar": "conservacion",
        "foto": "conservacion",
        "descripcion": "Recorrido por el Parque de la Conservación: terreno plano y arborizado. Hacer pausas en las zonas de descanso cada 30-40 minutos.",
        "logistica": "Llevar hidratación y snacks."
      },
      {
        "hora": "11:45 a. m. – 12:15 p. m.",
        "inicio": "11:45",
        "fin": "12:15",
        "categoria": "traslado",
        "titulo": "Metro hacia Mayorca Mega Plaza",
        "lugar": "itagui",
        "desde": "industriales",
        "modo": "metro",
        "foto": "itagui",
        "descripcion": "Traslado directo en Metro desde Estación Industriales hacia el sur hasta Estación Itagüí (conexión directa por puente peatonal al Centro Comercial Mayorca Mega Plaza).",
        "logistica": "Trayecto corto en Metro (~15 min sin trasbordos)."
      },
      {
        "hora": "12:15 – 4:30 p. m.",
        "inicio": "12:15",
        "fin": "16:30",
        "categoria": "actividad",
        "titulo": "Almuerzo y Compras en Outlets de Mayorca",
        "lugar": "mayorca",
        "foto": "mayorca",
        "descripcion": "Almuerzo en la plazoleta de comidas y recorrido bajo techo con aire acondicionado y ascensores por las tiendas outlet de ropa de marca (Adidas, Nike, Levi's, Arturo Calle, Studio F, Gef, Punto Blanco, Puma, etc.). Hay zonas de café para descansar.",
        "logistica": "Almuerzo económico (~$22.000-$32.000 COP/persona)."
      },
      {
        "hora": "4:30 – 5:30 p. m.",
        "inicio": "16:30",
        "fin": "17:30",
        "categoria": "descanso",
        "titulo": "Regreso a la casa y descanso breve",
        "lugar": "casa",
        "desde": "mayorca",
        "modo": "carro",
        "foto": "laureles",
        "descripcion": "Regreso a la casa para dejar las bolsas de compras, descansar brevemente y refrescarse antes de salir al anochecer.",
        "logistica": "2 InDrive desde Mayorca (más cómodo si llevan bolsas) o Metro hasta Estadio."
      },
      {
        "hora": "5:45 – 7:45 p. m.",
        "inicio": "17:45",
        "fin": "19:45",
        "categoria": "actividad",
        "titulo": "Pueblito Paisa de Noche (Cerro Nutibara)",
        "lugar": "nutibara",
        "foto": "pueblito-paisa",
        "descripcion": "Recorrido por la réplica tradicional iluminada, vista nocturna 360° de la ciudad y los alumbrados desde el mirador. Opción de cenar comida típica económica allí mismo o comer un antojo paisa.",
        "logistica": "2 InDrive desde la casa hasta el parqueadero superior del cerro (~10 min; evitar subir a pie). Regreso a casa sobre las 8:00 p. m."
      }
    ]
  },
  {
    "id": 6,
    "fecha": "2026-12-30",
    "clave": "miercoles-30",
    "dia": "Miércoles 30",
    "fechaCompleta": "Miércoles 30 de diciembre",
    "corto": "Rionegro",
    "icono": "pueblo",
    "titulo": "Traslado al Oriente Antioqueño y Tarde de Pueblo",
    "objetivo": "Desocupar la casa antes del mediodía y disfrutar Rionegro sin afanes.",
    "exigencia": "Baja-Media",
    "actividades": [
      {
        "hora": "7:30 – 10:00 a. m.",
        "inicio": "07:30",
        "fin": "10:00",
        "categoria": "descanso",
        "titulo": "Último desayuno en la casa y entrega de casa",
        "lugar": "casa",
        "foto": "desayuno",
        "descripcion": "Último desayuno en la casa, empaque de maletas, revisión de la casa y entrega de llaves antes del mediodía.",
        "logistica": "Aprovechar los alimentos restantes del mercado."
      },
      {
        "hora": "10:30 – 11:30 a. m.",
        "inicio": "10:30",
        "fin": "11:30",
        "categoria": "traslado",
        "titulo": "Traslado de la casa a Rionegro",
        "lugar": "hospedaje",
        "desde": "casa",
        "modo": "carro",
        "foto": "oriente",
        "descripcion": "Traslado de la casa al hospedaje en Rionegro / San Antonio de Pereira por el Túnel de Oriente.",
        "logistica": "Microbús/van punto a punto reservado."
      },
      {
        "hora": "11:30 a. m. – 12:30 p. m.",
        "inicio": "11:30",
        "fin": "12:30",
        "categoria": "descanso",
        "titulo": "Check-in o resguardo de equipaje en Rionegro",
        "lugar": "hospedaje",
        "foto": "rionegro",
        "descripcion": "Check-in o resguardo de equipaje en el hotel/finca de Rionegro.",
        "logistica": "Ver \"Dónde dormir el miércoles 30 de diciembre\" en Información útil."
      },
      {
        "hora": "12:45 – 2:30 p. m.",
        "inicio": "12:45",
        "fin": "14:30",
        "categoria": "alimentacion",
        "titulo": "Almuerzo tradicional en San Antonio de Pereira",
        "lugar": "sanantonio",
        "foto": "empanadas",
        "descripcion": "Almuerzo tradicional en San Antonio de Pereira (famoso por su parque plano, ambiente familiar, empanadas y postres tradicionales).",
        "logistica": "Almuerzo típico (~$25.000-$35.000 COP/persona)."
      },
      {
        "hora": "2:45 – 5:45 p. m.",
        "inicio": "14:45",
        "fin": "17:45",
        "categoria": "actividad",
        "titulo": "Tarde en San Antonio de Pereira",
        "lugar": "sanantonio",
        "foto": "san-antonio",
        "descripcion": "Paseo relajado y totalmente plano alrededor del Parque Principal y la Iglesia de San Antonio. Tiempo para disfrutar los famosos puestos de postres tradicionales (arroz con leche, fresas con crema, migote), cafés del sector y el ambiente tranquilo del Oriente sin necesidad de desplazamientos adicionales.",
        "logistica": "Recorrido a pie a ritmo suave, ideal para descansar antes del viaje de regreso."
      },
      {
        "hora": "6:30 – 8:30 p. m.",
        "inicio": "18:30",
        "fin": "20:30",
        "categoria": "descanso",
        "titulo": "Cena tranquila y preparación del vuelo",
        "lugar": "hospedaje",
        "foto": "rionegro",
        "descripcion": "Cena tranquila cerca del hospedaje, organización de documentos de vuelo y descanso temprano.",
        "logistica": "Confirmar transporte al aeropuerto para las 10:00 a. m. del jueves 31 de diciembre."
      }
    ]
  },
  {
    "id": 7,
    "fecha": "2026-12-31",
    "clave": "jueves-31",
    "dia": "Jueves 31",
    "fechaCompleta": "Jueves 31 de diciembre",
    "corto": "Regreso",
    "icono": "salida",
    "titulo": "Regreso a Cúcuta",
    "objetivo": "Mañana tranquila en Rionegro y llegada al aeropuerto 1.5 horas antes del vuelo.",
    "exigencia": "Baja",
    "actividades": [
      {
        "hora": "8:00 – 9:30 a. m.",
        "inicio": "08:00",
        "fin": "09:30",
        "categoria": "descanso",
        "titulo": "Desayuno en Rionegro y check-out",
        "lugar": "hospedaje",
        "foto": "desayuno",
        "descripcion": "Desayuno sin afán en el hospedaje de Rionegro, revisión de morrales personales y check-out.",
        "logistica": "Verificar cédulas, tarjetas de identidad o registros civiles, y pasabordos digitales (hacer web check-in el miércoles 30 de diciembre)."
      },
      {
        "hora": "10:00 – 10:30 a. m.",
        "inicio": "10:00",
        "fin": "10:30",
        "categoria": "traslado",
        "titulo": "Traslado al Aeropuerto José María Córdova",
        "lugar": "aeropuerto",
        "desde": "hospedaje",
        "modo": "carro",
        "foto": "aeropuerto-aereo",
        "descripcion": "Traslado al Aeropuerto José María Córdova (15-20 min desde San Antonio/Llanogrande) para llegar a las 10:30 a. m. (1.5 horas antes del vuelo). Al no documentar maletas en bodega, pasan directo a filtros de seguridad.",
        "logistica": "Microbús local o 2-3 vehículos reservados."
      },
      {
        "hora": "12:00 m.",
        "inicio": "12:00",
        "fin": "13:00",
        "categoria": "traslado",
        "titulo": "Vuelo de regreso Medellín (MDE) – Cúcuta (CUC)",
        "lugar": "aeropuerto",
        "modo": "vuelo",
        "foto": "aeropuerto-interior",
        "descripcion": "Vuelo de regreso Medellín (MDE) - Cúcuta (CUC). Fin del viaje.",
        "logistica": "¡Feliz Año Nuevo en casa!"
      }
    ]
  }
];

/* "ruta" es la fila de cada lugar en RUTAS (null = se calcula por distancia). */
const LUGARES = {
  "cucuta": {"nombre":"Aeropuerto Camilo Daza, Cúcuta","busqueda":"Aeropuerto Internacional Camilo Daza, Cúcuta","lat":7.92722,"lng":-72.50818,"placeId":"ChIJFx3heE1FZo4RAVIumEUIjgk","ruta":null},
  "aeropuerto": {"nombre":"Aeropuerto José María Córdova","busqueda":"Aeropuerto Internacional José María Córdova, Rionegro","lat":6.17149,"lng":-75.42794,"placeId":"ChIJD3JAuHieRo4RuOG4qKKpY5I","ruta":0},
  "casa": {"nombre":"Casa, Cra 77A # 32BB-24","busqueda":"6.23573,-75.59782","lat":6.23573,"lng":-75.59782,"placeId":null,"ruta":1},
  "exito": {"nombre":"Éxito Laureles","busqueda":"Éxito Laureles, Medellín","lat":6.24619,"lng":-75.60222,"placeId":"ChIJbQdR7J4pRI4RY3XYduaAKtU","ruta":2},
  "estadio": {"nombre":"Estación Estadio (Metro)","busqueda":"Estación Estadio, Metro de Medellín","lat":6.25331,"lng":-75.58828,"placeId":"ChIJddil2wgpRI4RLs03IXsSpuk","ruta":3},
  "universidad": {"nombre":"Estación Universidad (Metro)","busqueda":"Estación Universidad, Metro de Medellín","lat":6.26939,"lng":-75.56575,"placeId":"ChIJLy0gkN0oRI4Rcbktvrbh3-s","ruta":4},
  "explora": {"nombre":"Parque Explora","busqueda":"Parque Explora, Medellín","lat":6.2708,"lng":-75.5657,"placeId":"ChIJ____pt0oRI4RN7Eyy9-1yNc","ruta":5},
  "botanico": {"nombre":"Jardín Botánico de Medellín","busqueda":"Jardín Botánico de Medellín","lat":6.26936,"lng":-75.56485,"placeId":"ChIJkR9BDugoRI4RU4O2_RK5KhQ","ruta":6},
  "deseos": {"nombre":"Parque de los Deseos","busqueda":"Parque de los Deseos, Medellín","lat":6.26844,"lng":-75.56609,"placeId":"ChIJKTNxeucoRI4RJpLlf2rrAVI","ruta":7},
  "viejopenol": {"nombre":"Réplica del Viejo Peñol","busqueda":"Réplica del Viejo Peñol, El Peñol, Antioquia","lat":6.21739,"lng":-75.22921,"placeId":"ChIJMYGJE-odRI4RBc_r4YnNyIE","ruta":8},
  "piedra": {"nombre":"Piedra del Peñol","busqueda":"Piedra del Peñol, Guatapé, Antioquia","lat":6.22361,"lng":-75.17833,"placeId":"ChIJP5AMJBYdRI4RGyDmtTm8c40","ruta":9},
  "malecon": {"nombre":"Malecón de Guatapé","busqueda":"Malecón de Guatapé, Antioquia","lat":6.23561,"lng":-75.16263,"placeId":"ChIJ655FW1odRI4RhVNhd9BBScs","ruta":10},
  "zocalos": {"nombre":"Plazoleta de los Zócalos, Guatapé","busqueda":"Plazoleta de los Zócalos, Guatapé, Antioquia","lat":6.23382,"lng":-75.16068,"placeId":"ChIJsYnmfSkdRI4Rqbrl4p4LZQ8","ruta":11},
  "estacionarvi": {"nombre":"Estación Arví (Metrocable)","busqueda":"Estación Metrocable Arví, Medellín","lat":6.28177,"lng":-75.50276,"placeId":"ChIJdfIranMmRI4R4x2B3ETN1_A","ruta":12},
  "arvi": {"nombre":"Parque Arví","busqueda":"Parque Arví, Medellín","lat":6.28037,"lng":-75.50265,"placeId":"ChIJU53qpEEmRI4RLHh7IcVt7TM","ruta":12},
  "rio": {"nombre":"Parques del Río","busqueda":"Parques del Río, Medellín","lat":6.2436,"lng":-75.57953,"placeId":"ChIJO_0OFawpRI4Rd3oqEZPjfuA","ruta":13},
  "conservacion": {"nombre":"Parque de la Conservación","busqueda":"Parque de la Conservación, Medellín","lat":6.22281,"lng":-75.57981,"placeId":"ChIJsSdpVMkpRI4RqMEeRrd8HTQ","ruta":14},
  "industriales": {"nombre":"Estación Industriales (Metro)","busqueda":"Estación Industriales, Metro de Medellín","lat":6.2302,"lng":-75.5757,"placeId":null,"ruta":null},
  "itagui": {"nombre":"Estación Itagüí (Metro)","busqueda":"Estación Itagüí, Metro de Medellín","lat":6.16302,"lng":-75.60634,"placeId":"ChIJb6IP-0WDRo4R-FI3AcQPpxc","ruta":15},
  "mayorca": {"nombre":"Mayorca Mega Plaza","busqueda":"Mayorca Mega Plaza, Sabaneta","lat":6.16182,"lng":-75.60552,"placeId":"ChIJqf1pJ8yDRo4RAhCvlaaGc5k","ruta":15},
  "nutibara": {"nombre":"Pueblito Paisa, Cerro Nutibara","busqueda":"Pueblito Paisa, Cerro Nutibara, Medellín","lat":6.23619,"lng":-75.58029,"placeId":"ChIJuahjIwApRI4RBDFpI4tkt-Y","ruta":16},
  "sanantonio": {"nombre":"Parque San Antonio de Pereira","busqueda":"Parque San Antonio de Pereira, Rionegro","lat":6.13,"lng":-75.38028,"placeId":"ChIJofH-iyWfRo4RngWQPwN3a-w","ruta":17},
  "hospedaje": {"nombre":"Hospedaje en Rionegro","busqueda":"San Antonio de Pereira, Rionegro, Antioquia","lat":6.13,"lng":-75.38028,"placeId":null,"ruta":17}
};

/* Minutos en carro sin tráfico entre lugares (OSRM / OpenStreetMap, diciembre de 2026).
   Fila = salida, columna = llegada. */
const RUTAS = [
  [0,31.6,32.7,31.6,30.8,30.9,31,30.5,70.1,86.8,85.6,86.5,32.3,29.8,30.4,36,32.3,21.7],
  [31.8,0,3.3,5.5,9.1,9.1,9.3,8.8,97,113.7,112.5,113.4,40.4,5.4,6.2,15,7.4,48.5],
  [33.7,4.8,0,4.4,9.4,9.5,9.6,9.1,98.9,115.6,114.4,115.3,40.7,6.1,8.7,17.8,10.3,50.5],
  [30.7,5.5,4.8,0,5.6,5.7,5.8,5.4,95.9,112.6,111.4,112.3,36.7,2.4,5.8,14.1,7.6,47.5],
  [32,8,9.5,7,0,1.2,0.2,0.9,97.2,113.9,112.7,113.6,32.6,4.5,7,16.2,8.9,48.7],
  [32.6,8.6,10.1,7.5,1.8,0,0.8,1.5,97.7,114.4,113.2,114.1,31.9,5.1,7.6,16.7,9.5,49.3],
  [32.5,8.5,10,7.5,1.7,1.7,0,1.4,97.7,114.3,113.2,114,32.4,5,7.5,16.6,9.4,49.2],
  [32.3,8.3,9.8,7.2,0.3,0.3,0.5,0,97.4,114.1,112.9,113.8,32.2,4.8,7.3,16.4,9.2,49],
  [72.8,99.7,100.8,99.6,98.8,98.9,99,98.6,0,17.2,16,16.9,84.1,97.8,98.5,104.1,100.3,57],
  [86.9,114,115.1,113.9,113.1,113.2,113.3,112.9,14.3,0,8.1,8.9,98.4,112.1,112.8,118.4,114.6,70.9],
  [85.7,112.7,113.8,112.6,111.9,111.9,112.1,111.6,13.1,8.1,0,0.9,97.2,110.8,111.5,117.1,113.4,69.6],
  [86.9,113.9,115,113.8,113.1,113.1,113.3,112.8,14.3,9.3,1.2,0,98.4,112,112.7,118.3,114.6,70.9],
  [33.5,40,41.5,39,32.9,33.1,32.9,33.6,86.7,103.4,102.2,103.1,0,36.5,39.2,48.3,41.1,50.2],
  [28.3,5.1,6.2,5.8,5.7,5.7,5.8,5.4,93.5,110.2,109,109.9,36.9,0,3.4,11.7,5.2,45.1],
  [30,6.1,8.4,7.6,8.2,8.3,8.4,7.9,95.2,111.9,110.7,111.6,39.5,5.1,0,10.9,6.2,46.8],
  [36,14.4,16.7,15.9,15.3,15.3,15.4,15,101.2,117.9,116.7,117.6,46.5,14,12.9,0,14.5,52.8],
  [32.1,6.8,9.1,8.5,8.7,8.7,8.9,8.4,97.3,114,112.8,113.7,40,6,6.1,14.8,0,48.9],
  [21.8,48.9,50,48.8,48,48.1,48.2,47.8,55.4,72.1,70.9,71.8,49.6,47,47.7,53.3,49.5,0]
];

/* Fotos de Wikimedia Commons, recortadas. La licencia exige mantener estos créditos. */
const FOTOS = {
  "aeropuerto-cucuta": {"texto":"Aeropuerto Camilo Daza, Cúcuta","autor":"EEIM","licencia":"CC BY-SA 4.0","archivo":"2019 Aeropuerto Camilo Daza de Cúcuta.jpg"},
  "aeropuerto-interior": {"texto":"Aeropuerto José María Córdova","autor":"SajoR","licencia":"Dominio público","archivo":"Aeropuerto Jose Maria Cordova-interior1.JPG"},
  "aeropuerto-aereo": {"texto":"Aeropuerto José María Córdova desde el aire","autor":"Felipe Restrepo Acosta","licencia":"CC BY-SA 4.0","archivo":"2018 aeropuerto internacional José María Córdova, vista aérea.jpg"},
  "laureles": {"texto":"Barrio Laureles","autor":"Jorge Gomez","licencia":"CC BY-SA 3.0","archivo":"Laureles.JPG"},
  "mercado": {"texto":"Frutas en un supermercado colombiano","autor":"ProtoplasmaKid","licencia":"CC BY-SA 4.0","archivo":"Frutas y verduras a la venta en un supermercado Carulla de Bogotá 4.jpg"},
  "desayuno": {"texto":"Desayuno con arepa, queso y café","autor":"Edgar Zuniga Jr.","licencia":"CC BY 2.0","archivo":"Desayuno Bogotano.jpg"},
  "metro": {"texto":"Metro de Medellín","autor":"AXF02","licencia":"CC BY 4.0","archivo":"Metro de Medellín - Tren MAN Modernizado.jpg"},
  "explora": {"texto":"Parque Explora","autor":"Averpues","licencia":"CC BY-SA 4.0","archivo":"Parque Explora (Medellín, Colombia).JPG"},
  "deseos": {"texto":"Parque de los Deseos","autor":"Yimicorrea","licencia":"CC BY-SA 3.0","archivo":"Parque de los Deseos - Medellín.JPG"},
  "botanico": {"texto":"Orquideorama del Jardín Botánico","autor":"Miguel Olaya","licencia":"CC BY-SA 2.0","archivo":"Orquideorama (3182479648).jpg"},
  "estadio": {"texto":"Estación Estadio","autor":"Zack Knowles","licencia":"CC BY-SA 3.0","archivo":"Estación Estadio, Metro de Medellín.jpg"},
  "viejo-penol": {"texto":"Cruz del Viejo Peñol, sobre el embalse","autor":"399scout","licencia":"CC BY-SA 4.0","archivo":"ElViejoPeñolCross.png"},
  "piedra": {"texto":"Piedra del Peñol","autor":"Juan Gómez","licencia":"CC BY 2.0","archivo":"Piedra y Embalse del Peñol desde dron 05.jpg"},
  "barco": {"texto":"Lancha en el embalse","autor":"Jose Emanuel Toro Medina","licencia":"CC BY-SA 4.0","archivo":"Barco desde la cima del Peñol.png"},
  "bandeja-paisa": {"texto":"Bandeja paisa en Guatapé","autor":"Jhonatan Grisales C.","licencia":"CC BY-SA 4.0","archivo":"Bandeja paisa en Guatapé.JPG"},
  "zocalos": {"texto":"Fachada con zócalos en Guatapé","autor":"Javier Perez Montes","licencia":"CC BY-SA 4.0","archivo":"Colombia-Guatape-Fachadas 02.jpg"},
  "guatape": {"texto":"Guatapé y su malecón desde el aire","autor":"camilogaleano.com","licencia":"CC BY-SA 4.0","archivo":"Guatape - Antioquia - camilogaleano(.)com.jpg"},
  "metrocable": {"texto":"Metrocable a Arví","autor":"Sebas1000","licencia":"Dominio público","archivo":"MetrocableArví1.JPG"},
  "arvi": {"texto":"Entrada a Arví","autor":"Zack Knowles","licencia":"CC BY-SA 3.0","archivo":"Arvi Metrocable station - panoramio.jpg"},
  "panoramica": {"texto":"Medellín desde el Metrocable","autor":"Alejandro Rojas (SajoR)","licencia":"CC BY-SA 4.0","archivo":"Panorámica de Medellín desde metrocable.jpg"},
  "alumbrados": {"texto":"Alumbrados en Parques del Río, 2022","autor":"XalD","licencia":"CC BY-SA 4.0","archivo":"Alumbrado navideño en Medellín, 2022 - Parques del Río Medellín - 57.jpg"},
  "conservacion": {"texto":"Flamencos en el Parque de la Conservación","autor":"Diego Tirira","licencia":"CC BY-SA 2.0","archivo":"Phoenicopterus ruber DT -CO Zoo Medellin- (2) (20250239493).jpg"},
  "itagui": {"texto":"Estación Itagüí","autor":"SajoR","licencia":"CC BY-SA 2.5","archivo":"Estacion Itagui-Metro de Medellin.JPG"},
  "mayorca": {"texto":"Mayorca Mega Plaza","autor":"XalD","licencia":"CC BY-SA 3.0","archivo":"Mayorca el Outlet-interior.JPG"},
  "pueblito-paisa": {"texto":"Pueblito Paisa en Navidad","autor":"Edgar Jiménez","licencia":"CC BY-SA 2.0","archivo":"Pueblito Paisa-Navidad 2008-Medellin.jpg"},
  "oriente": {"texto":"Zona rural de Rionegro","autor":"Barbara","licencia":"CC BY 2.0","archivo":"Area Rural Rionegro-Colombia.jpg"},
  "rionegro": {"texto":"Concatedral de Rionegro","autor":"SajoR","licencia":"CC BY-SA 4.0","archivo":"Concatedral de Rionegro - Antioquia 1.jpg"},
  "empanadas": {"texto":"Empanadas con ají","autor":"Huhorihe2","licencia":"CC BY-SA 4.0","archivo":"Colombian empanadas with ají.jpg"},
  "san-antonio": {"texto":"Iglesia de San Antonio de Pereira","autor":"laloking97","licencia":"CC BY-SA 2.0","archivo":"Iglesia de San Antonio de Pereira.jpg"}
};

/* Módulo "Mi hospedaje". Las coordenadas están en LUGARES.casa. */
const HOSPEDAJE = {
  direccion: "Cra 77A # 32BB-24, Medellín",
  sector: "Belén, al lado de Laureles",
  referencia: "Sobre la Carrera 77A, entre la Calle 32BB y la Calle 32C.",
  fechas: "Del viernes 25 al miércoles 30 de diciembre"
};

const INFO = [
  {
    "titulo": "Vuelos y transporte",
    "intro": "",
    "puntos": [
      "Ida: viernes 25 de diciembre, 4:30 p. m. (Cúcuta → Rionegro).",
      "Regreso: jueves 31 de diciembre, 12:00 m. (Rionegro → Cúcuta).",
      "Equipaje: solo morral por persona.",
      "InDrive: 4 pasajeros por carro. Para ir holgados, pidan 3 carros."
    ]
  },
  {
    "titulo": "Traslados en van",
    "intro": "",
    "puntos": [
      "Viernes 25 de diciembre, aeropuerto → casa: $220.000–$280.000. Reservar con 48 h y confirmar que incluye peaje.",
      "Miércoles 30 de diciembre, casa → Rionegro: $220.000–$280.000.",
      "Jueves 31 de diciembre, Rionegro → aeropuerto: $90.000–$130.000. Reservar la noche anterior."
    ]
  },
  {
    "titulo": "Presupuesto estimado (COP)",
    "intro": "Por persona: $600.000–$745.000. Grupo: $5.400.000–$6.705.000. No incluye vuelos, hospedaje, compras ni cenas opcionales.",
    "puntos": []
  },
  {
    "titulo": "Dónde dormir el miércoles 30 de diciembre",
    "intro": "",
    "puntos": [
      "San Antonio de Pereira (recomendado): a 15 min del aeropuerto, con parque para caminar.",
      "Llanogrande: a 10–15 min, campestre y tranquilo.",
      "Sajonia: a 5–10 min, ideal para madrugar."
    ]
  },
  {
    "titulo": "Planes de noche",
    "intro": "",
    "puntos": [
      "Laureles (Segundo Parque, Av. Jardín): a 5–10 min.",
      "Provenza, El Poblado: a unos 20 min.",
      "Mercado del Río: a unos 15 min."
    ]
  }
];
