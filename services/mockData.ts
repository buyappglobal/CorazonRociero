import { Hermandad, NewsArticle, SocialPost } from '../types';

const newLogoUrl = 'https://solonet.es/wp-content/uploads/2025/10/Gemini_Generated_Image_wmtxofwmtxofwmtx.png';
const newBannerUrl = 'https://solonet.es/wp-content/uploads/2025/10/Diseno-sin-titulo-14.png';


const generateSeed = (text: string) => text.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '');

export const historiaContent = {
  title: {
    es: "Evolución de la Aldea de El Rocío",
    en: "Evolution of the Village of El Rocío"
  },
  subtitle: {
    es: "Un viaje a través de más de 800 años de fe, tradición y evolución.",
    en: "A journey through more than 800 years of faith, tradition, and evolution."
  },
  sections: [
    {
      title: {
        es: "Orígenes Medievales (S. XIII)",
        en: "Medieval Origins (13th Century)"
      },
      content: {
        es: "La aldea se fundó alrededor del siglo XIII. El rey Alfonso X El Sabio ordenó la construcción de un santuario cerca de 1270 para albergar la imagen de la Virgen, inicialmente conocida como Santa María de las Rocinas. La primera referencia escrita conservada es de 1335.",
        en: "The village was founded around the 13th century. King Alfonso X 'the Wise' ordered the construction of a shrine around 1270 to house the image of the Virgin, initially known as Santa María de las Rocinas. The first surviving written reference dates back to 1335."
      },
      imageUrl: "https://www.rocio.com/wp-content/uploads/2017/11/rocio-plano-2.jpg"
    },
    {
      title: {
        es: "Rol Portuario y Expansión",
        en: "Port Role and Expansion"
      },
      content: {
        es: "Durante la Baja Edad Media, El Rocío fue uno de los principales puertos medievales del sur de España. La arquitectura de la aldea y elementos ecuestres fueron exportados a América, influyendo en la cultura del lejano oeste. La palabra 'Rocío' para la Virgen se usó por primera vez en un documento de 1653.",
        en: "During the Late Middle Ages, El Rocío was one of the main medieval ports in southern Spain. The village's architecture and equestrian elements were exported to the Americas, influencing the culture of the Wild West. The word 'Rocío' for the Virgin was first used in a document from 1653."
      },
      imageUrl: `https://s2.elespanol.com/2024/05/08/actualidad/853675340_242137758_1024x576.jpg`
    },
    {
      title: {
        es: "Desarrollo Moderno y Crecimiento de la Romería",
        en: "Modern Development and Growth of the Pilgrimage"
      },
      content: {
        es: "La ermita primitiva fue destruida por el Terremoto de Lisboa en 1755. El santuario actual, de estilo regionalismo blanco, se construyó entre 1964 y 1969. Tras la Coronación Canónica de la Virgen en 1919, el número de visitantes se disparó. Hoy, la aldea congrega a más de un millón de personas durante Pentecostés.",
        en: "The original shrine was destroyed by the Lisbon Earthquake in 1755. The current sanctuary, in the white regionalist style, was built between 1964 and 1969. After the Canonical Coronation of the Virgin in 1919, the number of visitors skyrocketed. Today, the village gathers more than a million people during Pentecost."
      },
      imageUrl: "https://virgendelrocio.net/wp-content/uploads/2019/08/Santuario-Virgen-del-Rocio-vista-aerea.jpg"
    },
    {
        title: {
          es: "Reconocimientos y Actualidad",
          en: "Recognitions and Present Day"
        },
        content: {
          es: "La aldea fue declarada Aldea Internacional del Caballo en 1992 y Bien de Interés Cultural (Sitio Histórico) en 2006. Su urbanismo único, con calles de arena, está diseñado para el tránsito animal. Con 1732 habitantes (INE 2021), se convierte temporalmente en uno de los municipios más poblados de España durante la romería.",
          en: "The village was declared an International Horse Village in 1992 and a Site of Cultural Interest (Historic Site) in 2006. Its unique urban layout, with sandy streets, is designed for animal transit. With 1732 inhabitants (INE 2021), it temporarily becomes one of the most populated municipalities in Spain during the pilgrimage."
        },
        imageUrl: `https://static.grupojoly.com/clip/9d3d3767-0ac1-4efd-beb1-91cbb398610f_source-aspect-ratio_1600w_0.jpg`
    }
  ]
};

const hermandadesData = [
    { id: 0, name: { es: 'Hermandad Matriz de Almonte', en: 'Matriz Brotherhood of Almonte' }, founded: 'Siglo XV', history: { es: 'La hermandad primigenia, guardiana de la devoción a la Virgen del Rocío y organizadora de los cultos y la Romería.', en: 'The original brotherhood, guardian of the devotion to the Virgin of El Rocío and organizer of the rituals and the Pilgrimage.' }},
    { id: 1, name: { es: 'Villamanrique de la Condesa', en: 'Villamanrique de la Condesa' }, founded: 1813, history: { es: 'Nº 1. La más antigua de las filiales, su paso por el Vado de Quema congrega a miles de peregrinos.', en: 'No. 1. The oldest of the subsidiary brotherhoods, its crossing of the Quema Ford gathers thousands of pilgrims.' }},
    { id: 2, name: { es: 'Pilas', en: 'Pilas' }, founded: 1813, history: { es: 'Nº 2. Una hermandad con una profunda raigambre en el Aljarafe sevillano, de gran fervor popular.', en: 'No. 2. A brotherhood with deep roots in the Sevillian Aljarafe region, known for its great popular fervor.' }},
    { id: 3, name: { es: 'La Palma del Condado', en: 'La Palma del Condado' }, founded: 1840, history: { es: 'Nº 3. Destaca por la majestuosidad de su carreta de plata y la gran cantidad de peregrinos que la acompañan.', en: 'No. 3. It stands out for the majesty of its silver carriage and the large number of pilgrims who accompany it.' }},
    { id: 4, name: { es: 'Moguer', en: 'Moguer' }, founded: 1848, history: { es: 'Nº 4. Cuna de Platero y Yo, su camino por los pinares de Doñana es de una belleza singular.', en: 'No. 4. Birthplace of "Platero y Yo," its path through the pine forests of Doñana is singularly beautiful.' }},
    { id: 5, name: { es: 'Sanlúcar de Barrameda', en: 'Sanlúcar de Barrameda' }, founded: 1868, history: { es: 'Nº 5. Famosa por su espectacular cruce del Guadalquivir en barcaza, una de las imágenes más icónicas del Rocío.', en: 'No. 5. Famous for its spectacular crossing of the Guadalquivir River by barge, one of the most iconic images of El Rocío.' }},
    { id: 6, name: { es: 'Triana (Sevilla)', en: 'Triana (Seville)' }, founded: 1813, history: { es: 'Nº 6. Una de las hermandades más populares y numerosas. Su salida desde el barrio de Triana es un acontecimiento en Sevilla.', en: 'No. 6. One of the most popular and numerous brotherhoods. Its departure from the Triana neighborhood is a major event in Seville.' }},
    ...Array.from({ length: 121 }, (_, i) => {
        const id = i + 7;
        const name = { es: `Hermandad Ejemplo ${id}`, en: `Example Brotherhood ${id}` };
        return {
            id,
            name,
            founded: 1814 + i,
            history: { es: `Nº ${id}. Descripción de la hermandad.`, en: `No. ${id}. Description of the brotherhood.` },
        };
    })
];


export const hermandades: Hermandad[] = [
    { 
        id: 0, 
        name: { es: 'Hermandad Matriz de Almonte', en: 'Matriz Brotherhood of Almonte' }, 
        founded: 'Siglo XV', 
        history: { es: 'La hermandad primigenia, guardiana de la devoción a la Virgen del Rocío y organizadora de los cultos y la Romería.', en: 'The original brotherhood, guardian of the devotion to the Virgin of El Rocío and organizer of the rituals and the Pilgrimage.' }, 
        imageUrl: newLogoUrl,
        bannerImageUrl: newBannerUrl,
        associationFounded: "Data del siglo XV",
        fullHistory: { 
            es: "La Hermandad Matriz de Nuestra Señora del Rocío de Almonte es la más antigua de todas las hermandades rocieras y la encargada de la organización de los cultos y de la Romería de Pentecostés. Sus orígenes se remontan a la leyenda del hallazgo de la imagen de la Virgen por un cazador en el paraje de La Rocina. Desde entonces, ha sido el faro de la devoción rociera, manteniendo viva la llama de la fe y transmitiéndola de generación en generación.",
            en: "The Matriz Brotherhood of Our Lady of El Rocío of Almonte is the oldest of all the Rocío brotherhoods and is in charge of organizing the rituals and the Pentecost Pilgrimage. Its origins trace back to the legend of the discovery of the Virgin's image by a hunter in the area of La Rocina. Since then, it has been the beacon of Rocío devotion, keeping the flame of faith alive and passing it down from generation to generation."
        },
        interestingFacts: [
            { es: "Organiza el 'Rocío Chico' cada 19 de agosto.", en: "Organizes the 'Rocío Chico' every August 19th." },
            { es: "Es la responsable del traslado de la Virgen a Almonte cada siete años.", en: "It is responsible for moving the Virgin to Almonte every seven years." },
            { es: "Su Simpecado es el único que no necesita presentarse ante nadie en la ermita.", en: "Its Simpecado is the only one that does not need to be presented before anyone at the shrine."}
        ]
    },
    { 
        id: 1, 
        name: { es: 'Villamanrique de la Condesa', en: 'Villamanrique de la Condesa' }, 
        founded: 1813, 
        history: { es: 'Nº 1. La más antigua de las filiales, su paso por el Vado de Quema congrega a miles de peregrinos.', en: 'No. 1. The oldest of the subsidiary brotherhoods, its crossing of the Quema Ford gathers thousands of pilgrims.' }, 
        imageUrl: newLogoUrl,
        bannerImageUrl: newBannerUrl,
        associationFounded: "Siglo XVII",
        fullHistory: {
            es: "Considerada la primera filial, su historia está documentada desde el siglo XVII, aunque su antigüedad oficial como filial data de 1813. Su camino es uno de los más emblemáticos, especialmente el paso por el Vado de Quema, donde las demás hermandades le rinden pleitesía. Su carreta de plata es una joya del barroco.",
            en: "Considered the first subsidiary, its history is documented since the 17th century, although its official seniority as a subsidiary dates from 1813. Its path is one of the most emblematic, especially the crossing of the Quema Ford, where other brotherhoods pay their respects. Its silver carriage is a baroque jewel."
        },
        interestingFacts: [
            { es: "Posee el título de 'Real' desde 1859, concedido por Isabel II.", en: "It holds the title of 'Royal' since 1859, granted by Queen Isabel II." },
            { es: "Su presentación ante la Hermandad Matriz es uno de los momentos cumbres de la Romería.", en: "Its presentation before the Matriz Brotherhood is one of the highlights of the Pilgrimage."}
        ]
    },
    ...hermandadesData.slice(2).map(h => ({
        ...h,
        imageUrl: newLogoUrl,
        bannerImageUrl: newBannerUrl,
        fullHistory: h.history,
        interestingFacts: []
    }))
];

export const newsArticles: NewsArticle[] = [
  { 
    id: 1, 
    title: { es: 'Presentado el cartel de la Romería 2025', en: '2025 Pilgrimage Poster Unveiled' },
    date: { es: 'Hace 2 días', en: '2 days ago' }, 
    summary: { es: 'La Hermandad Matriz de Almonte ha desvelado la obra que anunciará la próxima Romería del Rocío, una pintura que fusiona tradición y modernidad.', en: 'The Matriz Brotherhood of Almonte has unveiled the artwork that will announce the next Rocío Pilgrimage, a painting that merges tradition and modernity.' }, 
    content: { es: 'El acto tuvo lugar en el Santuario de Ntra. Sra. del Rocío y contó con la presencia de autoridades locales y miembros de diversas hermandades. La obra, del aclamado artista local, ha sido recibida con entusiasmo por la comunidad rociera.', en: 'The event took place at the Sanctuary of Our Lady of El Rocío and was attended by local authorities and members of various brotherhoods. The work, by the acclaimed local artist, has been enthusiastically received by the Rocío community.' }, 
    imageUrl: `https://picsum.photos/seed/${generateSeed('Cartel-Romeria-2025')}/400/200` 
  },
  { 
    id: 2, 
    title: { es: 'Nuevas medidas de seguridad para los caminos', en: 'New Safety Measures for the Paths' }, 
    date: { es: 'Hace 1 semana', en: '1 week ago' }, 
    summary: { es: 'El Plan Romero 2025 implementará tecnología de drones para monitorizar las rutas y garantizar la seguridad de los peregrinos.', en: 'The Plan Romero 2025 will implement drone technology to monitor the routes and ensure the safety of the pilgrims.' }, 
    content: { es: 'La Junta de Andalucía, en colaboración con las fuerzas de seguridad, ha presentado un plan reforzado que busca minimizar riesgos y mejorar la coordinación durante la Romería. Se instalarán puntos de atención sanitaria adicionales.', en: 'The Government of Andalusia, in collaboration with security forces, has presented a reinforced plan that aims to minimize risks and improve coordination during the Pilgrimage. Additional health care points will be installed.' }, 
    imageUrl: `https://picsum.photos/seed/${generateSeed('Plan-Romero-Drones')}/400/200` 
  },
  { 
    id: 3, 
    title: { es: 'La Hermandad de Ávila es erigida canónicamente', en: 'Brotherhood of Ávila is Canonically Established' }, 
    date: { es: 'Hace 3 semanas', en: '3 weeks ago' }, 
    summary: { es: 'Ávila se convierte en la filial número 128, llevando la devoción rociera a Castilla y León.', en: 'Ávila becomes the 128th subsidiary, bringing the Rocío devotion to Castile and León.' }, 
    content: { es: 'En una emotiva ceremonia, el obispo de la diócesis confirmó la creación de la nueva hermandad, que realizará su primera peregrinación oficial en la próxima Romería. La noticia ha sido celebrada en todo el mundo rociero.', en: 'In an emotional ceremony, the bishop of the diocese confirmed the creation of the new brotherhood, which will make its first official pilgrimage in the next Romería. The news has been celebrated throughout the Rocío world.' }, 
    imageUrl: `https://picsum.photos/seed/${generateSeed('Hermandad-Avila-Canonizacion')}/400/200` 
  },
];

export const initialPosts: SocialPost[] = [
  { id: 1, author: 'Rociero_de_Corazón', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', text: 'Contando los días para volver a verla. ¡Viva la Virgen del Rocío!', image: `https://picsum.photos/seed/${generateSeed('Viva-Virgen-del-Rocio')}/600/400`, likes: 125, timestamp: 'Hace 2 horas' },
  { id: 2, author: 'Camino y Arena', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', text: 'Comparto esta foto del camino del año pasado. ¡Qué momentos inolvidables!', image: `https://picsum.photos/seed/${generateSeed('Camino-Inolvidable-Rocio')}/600/400`, likes: 230, timestamp: 'Hace 5 horas' },
  { id: 3, author: 'Flama_Rociera', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f', text: '¿Alguien sabe a qué hora canta el coro de Triana en la aldea este sábado?', likes: 45, timestamp: 'Hace 1 día' },
];