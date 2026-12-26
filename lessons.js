// Catalogo lezioni predefinite Filo Draw (viewBox 400x400)
export const BUILTIN_LESSONS = [
  {
    id: 'pesce-tropicale',
    title: 'Il Pesce Tropicale',
    difficulty: 'Facile',
    description: 'Un pesce armonioso costruito da un semplice ovale, ideale per scaldare la mano con linee curve e pulite.',
    steps: [
      {
        title: 'Ovale di costruzione e asse centrale',
        instruction: 'Traccia con mano leggera una linea orizzontale al centro del foglio, poi disegna un ovale allungato che sarà il corpo del pesce.',
        tip: 'Usa una matita HB tenendola leggermente lontana dalla punta: così le linee guida saranno facili da cancellare.',
        strokes: [
          { type: 'guide', d: 'M 75 205 L 330 205' },
          { type: 'guide', d: 'M 195 130 L 195 280' },
          { type: 'guide', d: 'M 105 205 C 105 148, 285 148, 285 205 C 285 262, 105 262, 105 205 Z' }
        ]
      },
      {
        title: 'Coda a ventaglio e pinne',
        instruction: 'Ricalca il profilo del corpo lasciando aperto il lato destro per attaccare una coda a ventaglio. Aggiungi la pinna dorsale in alto e quella ventrale in basso.',
        tip: 'Fai partire la coda stringendo leggermente il corpo, poi aprila con due curve morbide e simmetriche.',
        strokes: [
          { type: 'pencil', d: 'M 105 205 C 108 152, 235 148, 276 193' },
          { type: 'pencil', d: 'M 105 205 C 108 258, 235 262, 276 217' },
          { type: 'pencil', d: 'M 276 193 C 296 168, 322 152, 338 152 C 325 182, 325 228, 338 258 C 322 258, 296 242, 276 217' },
          { type: 'pencil', d: 'M 155 159 C 175 116, 232 114, 248 164' },
          { type: 'pencil', d: 'M 185 251 C 200 282, 235 280, 244 244' }
        ]
      },
      {
        title: 'Muso, occhio e branchia',
        instruction: 'Disegna un piccolo sorriso sul lato sinistro, un occhio rotondo con la pupilla e una curva verticale per la branchia, accompagnata dalla pinna laterale.',
        tip: 'Lascia un minuscolo punto bianco dentro la pupilla per dare subito vita allo sguardo.',
        strokes: [
          { type: 'pencil', d: 'M 106 206 C 117 212, 126 212, 134 207' },
          { type: 'pencil', d: 'M 142 186 A 10 10 0 1 0 142.1 186 Z' },
          { type: 'pencil', d: 'M 140 186 A 4 4 0 1 0 140.1 186 Z' },
          { type: 'pencil', d: 'M 164 168 C 176 192, 176 218, 164 242' },
          { type: 'pencil', d: 'M 176 210 C 194 206, 208 214, 204 226 C 196 232, 182 226, 176 218' }
        ]
      },
      {
        title: 'Strisce decorative e bolle',
        instruction: 'Aggiungi due fasce leggermente curve lungo il corpo del pesce, qualche raggio sulle pinne e tre bollicine che salgono verso l’alto.',
        tip: 'Le strisce non devono essere dritte: incurvale leggermente per seguire il volume arrotondato del corpo.',
        strokes: [
          { type: 'pencil', d: 'M 198 155 C 210 188, 210 222, 198 253' },
          { type: 'pencil', d: 'M 218 157 C 230 188, 230 222, 218 250' },
          { type: 'pencil', d: 'M 244 166 C 254 192, 254 218, 244 242' },
          { type: 'pencil', d: 'M 294 200 L 324 182' },
          { type: 'pencil', d: 'M 294 210 L 324 228' },
          { type: 'pencil', d: 'M 86 178 A 5 5 0 1 0 86.1 178 Z' },
          { type: 'pencil', d: 'M 74 152 A 8 8 0 1 0 74.1 152 Z' },
          { type: 'pencil', d: 'M 90 124 A 11 11 0 1 0 90.1 124 Z' }
        ]
      },
      {
        title: 'Tratteggio leggero di ombreggiatura',
        instruction: 'Aggiungi brevi tratti paralleli lungo il ventre del pesce e alla base delle pinne per creare profondità.',
        tip: 'Usa una matita più morbida (2B) o inclina leggermente la punta, mantenendo i tratti regolari e leggeri.',
        strokes: [
          { type: 'shading', d: 'M 128 232 L 138 242' },
          { type: 'shading', d: 'M 142 238 L 152 248' },
          { type: 'shading', d: 'M 156 242 L 166 252' },
          { type: 'shading', d: 'M 172 244 L 182 254' },
          { type: 'shading', d: 'M 224 236 L 234 246' },
          { type: 'shading', d: 'M 238 230 L 248 240' },
          { type: 'shading', d: 'M 176 146 L 184 156' },
          { type: 'shading', d: 'M 192 140 L 200 152' },
          { type: 'shading', d: 'M 208 140 L 216 152' },
          { type: 'shading', d: 'M 284 205 L 318 205' }
        ]
      }
    ]
  },
  {
    id: 'gatto-curioso',
    title: 'Il Gatto Curioso',
    difficulty: 'Facile',
    description: 'Un gattino seduto di fronte, costruito con cerchio e ovale per allenare simmetria e proporzioni.',
    steps: [
      {
        title: 'Cerchio testa e ovale corpo',
        instruction: 'Traccia un asse verticale centrale. Disegna un cerchio in alto per la testa e un ovale più grande sotto per il corpo seduto.',
        tip: 'Controlla che l’ovale del corpo sia largo circa quanto la testa e leggermente più alto.',
        strokes: [
          { type: 'guide', d: 'M 200 70 L 200 345' },
          { type: 'guide', d: 'M 135 148 L 265 148' },
          { type: 'guide', d: 'M 200 96 A 52 52 0 1 0 200.1 96 Z' },
          { type: 'guide', d: 'M 200 198 C 254 198, 266 332, 200 332 C 134 332, 146 198, 200 198 Z' }
        ]
      },
      {
        title: 'Orecchie triangolari e guance',
        instruction: 'Disegna le due orecchie a punta sopra il cerchio della testa, poi definisci il contorno morbido delle guance.',
        tip: 'Arrotonda leggermente la punta delle orecchie: i triangoli troppo rigidi sembrano artificiali.',
        strokes: [
          { type: 'pencil', d: 'M 155 124 L 146 76 C 158 80, 174 92, 184 102' },
          { type: 'pencil', d: 'M 245 124 L 254 76 C 242 80, 226 92, 216 102' },
          { type: 'pencil', d: 'M 184 102 C 194 98, 206 98, 216 102' },
          { type: 'pencil', d: 'M 155 124 C 142 152, 148 186, 178 196 C 192 200, 208 200, 222 196 C 252 186, 258 152, 245 124' },
          { type: 'pencil', d: 'M 156 112 L 154 90 L 172 103' },
          { type: 'pencil', d: 'M 244 112 L 246 90 L 228 103' }
        ]
      },
      {
        title: 'Occhi, naso a triangolo e baffi',
        instruction: 'Posiziona gli occhi lungo l’asse orizzontale, disegna un piccolo naso a triangolo rovesciato, la bocca a "w" e tre baffi per lato.',
        tip: 'Traccia i baffi con un movimento rapido del polso dall’interno verso l’esterno per renderli sottili in punta.',
        strokes: [
          { type: 'pencil', d: 'M 176 144 A 7 9 0 1 0 176.1 144 Z' },
          { type: 'pencil', d: 'M 224 144 A 7 9 0 1 0 224.1 144 Z' },
          { type: 'pencil', d: 'M 193 160 L 207 160 L 200 168 Z' },
          { type: 'pencil', d: 'M 200 168 C 200 176, 188 178, 184 172' },
          { type: 'pencil', d: 'M 200 168 C 200 176, 212 178, 216 172' },
          { type: 'pencil', d: 'M 164 162 L 122 156' },
          { type: 'pencil', d: 'M 164 168 L 120 170' },
          { type: 'pencil', d: 'M 166 174 L 126 184' },
          { type: 'pencil', d: 'M 236 162 L 278 156' },
          { type: 'pencil', d: 'M 236 168 L 280 170' },
          { type: 'pencil', d: 'M 234 174 L 274 184' }
        ]
      },
      {
        title: 'Zampe anteriori e schiena',
        instruction: 'Collega la testa al corpo tracciando i fianchi curvi, poi disegna le due zampe anteriori unite sul davanti con le piccole dita.',
        tip: 'Le zampe anteriori scendono quasi verticali al centro dell’ovale, dando stabilità alla posa.',
        strokes: [
          { type: 'pencil', d: 'M 168 194 C 145 228, 138 286, 158 326 C 166 332, 176 332, 182 328' },
          { type: 'pencil', d: 'M 232 194 C 255 228, 262 286, 242 326 C 234 332, 224 332, 218 328' },
          { type: 'pencil', d: 'M 182 238 L 182 324 C 182 334, 198 334, 198 324 L 198 250' },
          { type: 'pencil', d: 'M 218 238 L 218 324 C 218 334, 202 334, 202 324 L 202 250' },
          { type: 'pencil', d: 'M 188 324 L 188 331' },
          { type: 'pencil', d: 'M 212 324 L 212 331' }
        ]
      },
      {
        title: 'Coda curva',
        instruction: 'Fai partire una coda morbida dal fianco destro che si arriccia con eleganza verso l’alto.',
        tip: 'Mantieni lo spessore della coda costante fino alla punta arrotondata.',
        strokes: [
          { type: 'pencil', d: 'M 248 314 C 292 316, 318 282, 304 246 C 296 226, 276 232, 282 248 C 288 264, 280 294, 246 298' }
        ]
      },
      {
        title: 'Dettagli del pelo e ombre leggere',
        instruction: 'Aggiungi tre piccole striature sulla fronte, un po’ di pelo sul petto e un tratteggio leggero sotto il mento e alla base delle zampe.',
        tip: 'Pochi segni ben posizionati bastano a suggerire la morbidezza del manto senza appesantire il disegno.',
        strokes: [
          { type: 'pencil', d: 'M 192 106 L 194 118' },
          { type: 'pencil', d: 'M 200 103 L 200 119' },
          { type: 'pencil', d: 'M 208 106 L 206 118' },
          { type: 'shading', d: 'M 180 206 L 190 214' },
          { type: 'shading', d: 'M 194 208 L 204 216' },
          { type: 'shading', d: 'M 208 206 L 218 214' },
          { type: 'shading', d: 'M 152 292 L 164 304' },
          { type: 'shading', d: 'M 154 306 L 166 318' },
          { type: 'shading', d: 'M 142 336 L 266 336' }
        ]
      }
    ]
  },
  {
    id: 'tazzina-caffe',
    title: 'Tazzina di Caffè',
    difficulty: 'Intermedio',
    description: 'Un esercizio classico di prospettiva con ellissi, simmetria e ombreggiatura a tratteggio (hatching).',
    steps: [
      {
        title: 'Assi prospettici ed ellisse superiore',
        instruction: 'Disegna un asse verticale centrale e due linee orizzontali per l’altezza della tazza. Costruisci l’ellisse dell’imboccatura in alto.',
        tip: 'Gli angoli sinistro e destro di un’ellisse non sono mai a punta: devono sempre curvare dolcemente.',
        strokes: [
          { type: 'guide', d: 'M 200 95 L 200 325' },
          { type: 'guide', d: 'M 105 160 L 295 160' },
          { type: 'guide', d: 'M 120 268 L 280 268' },
          { type: 'guide', d: 'M 122 160 A 78 24 0 1 0 278 160 A 78 24 0 1 0 122 160 Z' }
        ]
      },
      {
        title: 'Corpo trapezoidale e piattino',
        instruction: 'Traccia i lati della tazzina che si restringono verso il basso, la base curva e l’ampia ellisse del piattino sottostante.',
        tip: 'La curva della base della tazzina deve essere parallela alla curva anteriore dell’ellisse in alto.',
        strokes: [
          { type: 'pencil', d: 'M 122 160 C 126 218, 144 256, 158 268 C 178 278, 222 278, 242 268 C 256 256, 274 218, 278 160' },
          { type: 'pencil', d: 'M 134 254 C 92 262, 82 284, 118 298 C 162 314, 238 314, 282 298 C 318 284, 308 262, 266 254' },
          { type: 'pencil', d: 'M 102 286 C 122 316, 278 316, 298 286' }
        ]
      },
      {
        title: 'Spessore del bordo e manico curvo',
        instruction: 'Definisci l’ellisse del bordo superiore con un leggero spessore interno e disegna il manico ad anello sul lato destro.',
        tip: 'Osserva lo spazio vuoto dentro il manico (spazio negativo): aiuta a dargli una curva elegante.',
        strokes: [
          { type: 'pencil', d: 'M 122 160 A 78 24 0 1 0 278 160 A 78 24 0 1 0 122 160 Z' },
          { type: 'pencil', d: 'M 274 176 C 316 172, 326 212, 302 234 C 288 246, 268 246, 256 240' },
          { type: 'pencil', d: 'M 272 188 C 300 186, 306 210, 292 224 C 282 232, 268 232, 260 228' }
        ]
      },
      {
        title: 'Superficie del caffè e scie di vapore',
        instruction: 'Traccia una curva interna per il livello del caffè e tre morbide onde che salgono verso l’alto per il vapore.',
        tip: 'Per il vapore alleggerisci la pressione man mano che sali, lasciando il tratto aereo.',
        strokes: [
          { type: 'pencil', d: 'M 134 166 C 160 154, 240 154, 266 166' },
          { type: 'pencil', d: 'M 172 134 C 164 116, 182 104, 174 84' },
          { type: 'pencil', d: 'M 202 128 C 194 106, 214 92, 204 70' },
          { type: 'pencil', d: 'M 230 134 C 224 118, 240 106, 232 88' }
        ]
      },
      {
        title: 'Ombreggiatura a tratteggio (hatching)',
        instruction: 'Immagina la luce da sinistra: aggiungi un tratteggio diagonale sul lato destro della tazzina e un’ombra portata sul piattino.',
        tip: 'Mantieni i tratti equidistanti e segui leggermente la curvatura cilindrica della ceramica.',
        strokes: [
          { type: 'shading', d: 'M 232 184 L 268 184' },
          { type: 'shading', d: 'M 228 196 L 266 196' },
          { type: 'shading', d: 'M 224 208 L 262 208' },
          { type: 'shading', d: 'M 220 220 L 258 220' },
          { type: 'shading', d: 'M 216 232 L 254 232' },
          { type: 'shading', d: 'M 212 244 L 248 244' },
          { type: 'shading', d: 'M 208 256 L 242 256' },
          { type: 'shading', d: 'M 244 272 L 284 278' },
          { type: 'shading', d: 'M 234 282 L 278 288' },
          { type: 'shading', d: 'M 220 292 L 264 296' }
        ]
      },
      {
        title: 'Rifinitura dei contorni',
        instruction: 'Rinforza con un tratto più deciso la base della tazza e il bordo inferiore del piattino per "appoggiare" l’oggetto sul tavolo.',
        tip: 'Scurire leggermente i punti di contatto tra due oggetti aumenta subito il realismo.',
        strokes: [
          { type: 'pencil', d: 'M 156 269 C 178 280, 222 280, 244 269' },
          { type: 'pencil', d: 'M 126 304 C 166 318, 234 318, 274 304' }
        ]
      }
    ]
  },
  {
    id: 'gufo-ramo',
    title: 'Gufo sul Ramo',
    difficulty: 'Intermedio',
    description: 'Un gufo appollaiato con grandi occhi espressivi e texture di piume, ottimo per esercitare le curve simmetriche.',
    steps: [
      {
        title: 'Forme base: testa e corpo',
        instruction: 'Disegna un asse verticale centrale, un cerchio in alto per la testa e un ovale più grande sovrapposto per il corpo.',
        tip: 'Fai sovrapporre testa e corpo di circa un quarto: i gufi hanno un collo corto e compatto.',
        strokes: [
          { type: 'guide', d: 'M 200 68 L 200 340' },
          { type: 'guide', d: 'M 200 94 A 46 44 0 1 0 200.1 94 Z' },
          { type: 'guide', d: 'M 200 164 C 266 164, 272 304, 200 304 C 128 304, 134 164, 200 164 Z' }
        ]
      },
      {
        title: 'Dischi facciali e ciuffetti',
        instruction: 'Aggiungi i due ciuffetti sulle orecchie a forma di "V" morbida e i due grandi cerchi del volto che si incontrano al centro.',
        tip: 'I ciuffetti danno carattere al gufo: inclinali leggermente verso l’esterno.',
        strokes: [
          { type: 'pencil', d: 'M 158 118 L 146 82 L 176 98 C 190 92, 210 92, 224 98 L 254 82 L 242 118' },
          { type: 'pencil', d: 'M 158 118 C 148 144, 158 168, 184 172' },
          { type: 'pencil', d: 'M 242 118 C 252 144, 242 168, 216 172' },
          { type: 'pencil', d: 'M 178 114 A 24 24 0 1 0 178.1 114 Z' },
          { type: 'pencil', d: 'M 222 114 A 24 24 0 1 0 222.1 114 Z' }
        ]
      },
      {
        title: 'Occhi grandi e becco a rombo',
        instruction: 'Disegna gli occhi rotondi al centro dei dischi facciali con grandi pupille, poi aggiungi un piccolo becco a rombo tra i due occhi.',
        tip: 'Disegna le pupille ben centrate e simmetriche per uno sguardo attento e magnetico.',
        strokes: [
          { type: 'pencil', d: 'M 178 126 A 12 12 0 1 0 178.1 126 Z' },
          { type: 'pencil', d: 'M 178 132 A 6 6 0 1 0 178.1 132 Z' },
          { type: 'pencil', d: 'M 222 126 A 12 12 0 1 0 222.1 126 Z' },
          { type: 'pencil', d: 'M 222 132 A 6 6 0 1 0 222.1 132 Z' },
          { type: 'pencil', d: 'M 200 144 L 209 156 L 200 170 L 191 156 Z' }
        ]
      },
      {
        title: 'Ali ripiegate e piume del petto',
        instruction: 'Traccia i lati del corpo con le due ali ripiegate a goccia e aggiungi piccole "U" sfalsate sul petto per suggerire il piumaggio.',
        tip: 'Non disegnare troppe piume: 6–8 archetti ben spaziati sono più eleganti di una griglia fitta.',
        strokes: [
          { type: 'pencil', d: 'M 154 166 C 128 202, 130 264, 158 292 C 166 266, 166 218, 164 176' },
          { type: 'pencil', d: 'M 246 166 C 272 202, 270 264, 242 292 C 234 266, 234 218, 236 176' },
          { type: 'pencil', d: 'M 158 292 C 176 306, 224 306, 242 292' },
          { type: 'pencil', d: 'M 176 202 C 180 212, 190 212, 194 202' },
          { type: 'pencil', d: 'M 206 202 C 210 212, 220 212, 224 202' },
          { type: 'pencil', d: 'M 191 224 C 195 234, 205 234, 209 224' },
          { type: 'pencil', d: 'M 176 246 C 180 256, 190 256, 194 246' },
          { type: 'pencil', d: 'M 206 246 C 210 256, 220 256, 224 246' }
        ]
      },
      {
        title: 'Ramo obliquo e artigli',
        instruction: 'Disegna un ramo leggermente inclinato sotto il gufo con una fogliolina, poi aggiungi gli artigli che si aggrappano saldamente al legno.',
        tip: 'Fai passare gli artigli leggermente sopra il bordo superiore del ramo per mostrare la presa.',
        strokes: [
          { type: 'pencil', d: 'M 72 318 C 145 304, 255 298, 336 286' },
          { type: 'pencil', d: 'M 74 334 C 148 320, 258 314, 338 302' },
          { type: 'pencil', d: 'M 174 294 C 170 306, 174 316, 180 314' },
          { type: 'pencil', d: 'M 183 295 C 180 307, 184 317, 190 315' },
          { type: 'pencil', d: 'M 210 294 C 207 306, 211 316, 217 314' },
          { type: 'pencil', d: 'M 219 293 C 216 305, 220 315, 226 313' },
          { type: 'pencil', d: 'M 294 292 C 304 274, 326 266, 336 272 C 326 286, 310 292, 294 292 Z' }
        ]
      },
      {
        title: 'Tratteggio per volume',
        instruction: 'Ombreggia leggermente l’interno delle ali, la zona sotto gli occhi e la parte inferiore del ramo.',
        tip: 'Un po’ di ombra lungo la parte inferiore del ramo gli darà subito un aspetto cilindrico.',
        strokes: [
          { type: 'shading', d: 'M 142 214 L 156 226' },
          { type: 'shading', d: 'M 140 232 L 156 244' },
          { type: 'shading', d: 'M 144 250 L 158 262' },
          { type: 'shading', d: 'M 258 214 L 244 226' },
          { type: 'shading', d: 'M 260 232 L 244 244' },
          { type: 'shading', d: 'M 256 250 L 242 262' },
          { type: 'shading', d: 'M 105 324 L 135 320' },
          { type: 'shading', d: 'M 160 316 L 198 312' },
          { type: 'shading', d: 'M 232 308 L 274 304' }
        ]
      }
    ]
  },

  // =========================================================================
  // NUOVE LEZIONI A DIFFICOLTÀ CRESCENTE (5–12)
  // =========================================================================
  {
    id: 'mela-classica',
    title: 'La Mela Classica',
    difficulty: 'Facile',
    description: 'Un esercizio fondamentale per allenare le curve simmetriche e introdurre i primi volumi con una fonte di luce semplice.',
    steps: [
      {
        title: 'Cerchio guida e asse di simmetria',
        instruction: 'Disegna un asse verticale al centro del foglio, una linea orizzontale leggermente sopra la metà e un grande cerchio di costruzione.',
        tip: 'Ruota leggermente il polso invece delle dita per tracciare un cerchio più fluido e regolare.',
        strokes: [
          { type: 'guide', d: 'M 200 85 L 200 335' },
          { type: 'guide', d: 'M 95 215 L 305 215' },
          { type: 'guide', d: 'M 110 215 A 90 90 0 1 0 290 215 A 90 90 0 1 0 110 215 Z' }
        ]
      },
      {
        title: 'Profilo organico della mela',
        instruction: 'Trasforma il cerchio in una mela reale: rientra leggermente in alto per creare la fossetta, allarga le spalle e assottiglia la base con una piccola rientranza.',
        tip: 'Le mele naturali non sono perfettamente simmetriche: una lieve asimmetria rende il disegno più vivo.',
        strokes: [
          { type: 'pencil', d: 'M 200 144 C 174 122, 114 134, 108 202 C 102 268, 146 314, 182 310 C 192 308, 196 303, 200 301' },
          { type: 'pencil', d: 'M 200 144 C 226 122, 286 134, 292 202 C 298 268, 254 314, 218 310 C 208 308, 204 303, 200 301' }
        ]
      },
      {
        title: 'Fossetta superiore e picciolo',
        instruction: 'Aggiungi una piccola curva concava nella parte alta e fai uscire il picciolo leggermente inclinato verso destra, più largo alla punta.',
        tip: 'Fai partire il picciolo da dentro la fossetta, non dal bordo esterno, per dare senso di profondità.',
        strokes: [
          { type: 'pencil', d: 'M 176 150 C 190 160, 210 160, 224 150' },
          { type: 'pencil', d: 'M 196 154 C 196 130, 202 108, 214 92' },
          { type: 'pencil', d: 'M 204 154 C 205 132, 211 112, 222 96' },
          { type: 'pencil', d: 'M 214 92 C 218 90, 223 93, 222 96' }
        ]
      },
      {
        title: 'Fogliolina e nervatura',
        instruction: 'Disegna una foglia che nasce alla base del picciolo e si apre verso destra con una curva a S, poi aggiungi la nervatura centrale.',
        tip: 'Traccia prima la curva centrale della foglia con la mente: i due bordi la seguiranno in modo naturale.',
        strokes: [
          { type: 'pencil', d: 'M 208 122 C 232 94, 272 92, 294 114 C 272 134, 234 136, 208 122 Z' },
          { type: 'pencil', d: 'M 212 121 C 238 113, 266 112, 288 114' },
          { type: 'pencil', d: 'M 238 115 L 250 104' },
          { type: 'pencil', d: 'M 256 114 L 268 124' }
        ]
      },
      {
        title: 'Punto luce e primo volume',
        instruction: 'Segna un piccolo ovale di luce sulla spalla sinistra e aggiungi tratti curvi sul lato destro e sotto la base per suggerire il volume.',
        tip: 'Segui la curvatura del frutto con il tratteggio: linee leggermente curve modellano subito la forma.',
        strokes: [
          { type: 'pencil', d: 'M 138 172 C 132 184, 134 198, 142 204 C 150 198, 152 182, 146 170 Z' },
          { type: 'shading', d: 'M 262 174 C 272 202, 270 238, 254 274' },
          { type: 'shading', d: 'M 248 186 C 258 214, 254 248, 238 282' },
          { type: 'shading', d: 'M 234 206 C 242 232, 238 260, 222 288' },
          { type: 'shading', d: 'M 148 318 L 288 318' },
          { type: 'shading', d: 'M 164 326 L 274 326' },
          { type: 'shading', d: 'M 184 334 L 254 334' }
        ]
      }
    ]
  },
  {
    id: 'barca-vela',
    title: 'Barca a Vela sul Mare',
    difficulty: 'Facile',
    description: 'Linee dritte, triangoli proporzionati e morbide curve d’acqua per allenare precisione e compostezza del tratto.',
    steps: [
      {
        title: 'Orizzonte, albero e triangoli guida',
        instruction: 'Traccia la linea dell’orizzonte, l’albero verticale leggermente spostato a sinistra e i triangoli guida delle due vele.',
        tip: 'Tieni l’albero ben perpendicolare all’orizzonte: è il punto di riferimento di tutta la composizione.',
        strokes: [
          { type: 'guide', d: 'M 40 278 L 360 278' },
          { type: 'guide', d: 'M 186 78 L 186 278' },
          { type: 'guide', d: 'M 186 86 L 94 252 L 186 252' },
          { type: 'guide', d: 'M 186 98 L 304 252 L 186 252' }
        ]
      },
      {
        title: 'Scafo della barca',
        instruction: 'Disegna lo scafo curvo appoggiato sull’acqua, più affilato a prua (destra) e tagliato netto a poppa (sinistra), con la linea di galleggiamento.',
        tip: 'Fai scendere leggermente la linea superiore dello scafo al centro per dargli slancio nautico.',
        strokes: [
          { type: 'pencil', d: 'M 86 256 C 160 264, 245 264, 318 250' },
          { type: 'pencil', d: 'M 86 256 L 106 290 C 172 296, 248 296, 294 288 L 318 250' },
          { type: 'pencil', d: 'M 98 274 C 170 280, 246 280, 304 270' }
        ]
      },
      {
        title: 'Vela maestra e fiocco gonfiati dal vento',
        instruction: 'Ricalca le vele incurvando leggermente i lati esterni verso destra, come se il vento le stesse spingendo in avanti.',
        tip: 'Lascia un piccolo spazio tra l’albero e la vela anteriore per far respirare la composizione.',
        strokes: [
          { type: 'pencil', d: 'M 186 82 L 186 256' },
          { type: 'pencil', d: 'M 186 92 C 154 148, 128 198, 96 248 C 132 242, 160 242, 186 248' },
          { type: 'pencil', d: 'M 194 102 C 242 146, 276 196, 302 246 C 266 240, 228 240, 194 248 Z' }
        ]
      },
      {
        title: 'Bandierina, sartie e dettagli',
        instruction: 'Aggiungi la bandierina in cima all’albero, i cavi tesi fino a prua e poppa, e qualche cucitura orizzontale sulle vele.',
        tip: 'Traccia i cavi con un unico movimento deciso e leggero, senza ripassarli due volte.',
        strokes: [
          { type: 'pencil', d: 'M 186 82 L 220 74 L 186 68' },
          { type: 'pencil', d: 'M 186 90 L 316 250' },
          { type: 'pencil', d: 'M 186 90 L 90 256' },
          { type: 'pencil', d: 'M 134 196 C 154 192, 170 192, 186 196' },
          { type: 'pencil', d: 'M 196 184 C 228 180, 254 182, 274 190' }
        ]
      },
      {
        title: 'Onde e ombreggiatura dello scafo',
        instruction: 'Disegna onde morbide intorno allo scafo e aggiungi un tratteggio leggero sulla parte bassa dello scafo e lungo la piega della vela sinistra.',
        tip: 'Rendi le onde più ampie in primo piano e più sottili vicino all’orizzonte per creare profondità.',
        strokes: [
          { type: 'pencil', d: 'M 52 292 C 84 284, 114 300, 146 292 C 178 284, 208 300, 240 292 C 272 284, 304 300, 344 292' },
          { type: 'pencil', d: 'M 78 314 C 118 308, 152 320, 194 314 C 234 308, 274 320, 318 314' },
          { type: 'pencil', d: 'M 122 334 C 164 330, 214 338, 266 332' },
          { type: 'shading', d: 'M 114 278 L 122 288' },
          { type: 'shading', d: 'M 134 280 L 142 290' },
          { type: 'shading', d: 'M 154 281 L 162 291' },
          { type: 'shading', d: 'M 174 282 L 182 292' },
          { type: 'shading', d: 'M 194 282 L 202 292' },
          { type: 'shading', d: 'M 214 282 L 222 292' },
          { type: 'shading', d: 'M 164 148 L 182 158' },
          { type: 'shading', d: 'M 156 170 L 182 182' },
          { type: 'shading', d: 'M 148 214 L 182 226' }
        ]
      }
    ]
  },
  {
    id: 'faro-costa',
    title: 'Il Faro sulla Scogliera',
    difficulty: 'Intermedio',
    description: 'Un soggetto architettonico che combina un cilindro rastremato in prospettiva con le forme irregolari delle rocce costiere.',
    steps: [
      {
        title: 'Asse verticale e tronco di cono',
        instruction: 'Traccia l’asse centrale del faro, la base della scogliera e i due lati inclinati che convergono leggermente verso l’alto.',
        tip: 'Controlla che la distanza dall’asse centrale sia uguale a sinistra e a destra sia in alto che in basso.',
        strokes: [
          { type: 'guide', d: 'M 200 58 L 200 326' },
          { type: 'guide', d: 'M 172 132 L 228 132' },
          { type: 'guide', d: 'M 154 294 L 246 294' },
          { type: 'guide', d: 'M 172 132 L 154 294' },
          { type: 'guide', d: 'M 228 132 L 246 294' }
        ]
      },
      {
        title: 'Torre del faro e balconata',
        instruction: 'Disegna il corpo della torre e la balconata sporgente con la ringhiera. Incurva leggermente verso il basso le linee orizzontali per seguire il cilindro.',
        tip: 'Una leggera curvatura verso il basso fa percepire subito che stai guardando la torre dal basso verso l’alto.',
        strokes: [
          { type: 'pencil', d: 'M 174 136 L 156 292' },
          { type: 'pencil', d: 'M 226 136 L 244 292' },
          { type: 'pencil', d: 'M 160 132 C 184 140, 216 140, 240 132' },
          { type: 'pencil', d: 'M 160 120 C 184 128, 216 128, 240 120' },
          { type: 'pencil', d: 'M 160 120 L 160 132' },
          { type: 'pencil', d: 'M 240 120 L 240 132' },
          { type: 'pencil', d: 'M 176 123 L 176 135' },
          { type: 'pencil', d: 'M 200 126 L 200 138' },
          { type: 'pencil', d: 'M 224 123 L 224 135' }
        ]
      },
      {
        title: 'Lanterna, cupola e pinnacolo',
        instruction: 'Sopra la balconata costruisci la camera vetrata della lanterna, la cupola arrotondata e il piccolo parafulmine in cima.',
        tip: 'Lascia la vetrata ben pulita con poche linee verticali sottili per suggerire i montanti metallici.',
        strokes: [
          { type: 'pencil', d: 'M 176 122 L 176 92' },
          { type: 'pencil', d: 'M 224 122 L 224 92' },
          { type: 'pencil', d: 'M 192 124 L 192 94' },
          { type: 'pencil', d: 'M 208 124 L 208 94' },
          { type: 'pencil', d: 'M 170 92 C 184 66, 216 66, 230 92 C 212 98, 188 98, 170 92 Z' },
          { type: 'pencil', d: 'M 200 72 L 200 54' },
          { type: 'pencil', d: 'M 196 64 L 204 64' }
        ]
      },
      {
        title: 'Fasce, finestrelle e porta',
        instruction: 'Aggiungi le fasce curve lungo la torre, due piccole finestre verticali allineate lungo l’asse e la porticina ad arco alla base.',
        tip: 'Più scendi verso la base, più le fasce curve diventano leggermente più ampie.',
        strokes: [
          { type: 'pencil', d: 'M 169 178 C 188 186, 212 186, 231 178' },
          { type: 'pencil', d: 'M 164 224 C 186 232, 214 232, 236 224' },
          { type: 'pencil', d: 'M 194 152 L 194 168 L 206 168 L 206 152 Z' },
          { type: 'pencil', d: 'M 193 200 L 193 216 L 207 216 L 207 200 Z' },
          { type: 'pencil', d: 'M 188 292 L 188 264 C 188 254, 212 254, 212 264 L 212 292' }
        ]
      },
      {
        title: 'Scogliera rocciosa e mare',
        instruction: 'Disegna le masse spigolose della scogliera sotto il faro e qualche onda sul lato destro, più un paio di gabbiani in lontananza.',
        tip: 'Usa linee spezzate e angoli netti per le rocce: creeranno un bel contrasto con le curve morbide del faro.',
        strokes: [
          { type: 'pencil', d: 'M 54 336 L 92 302 L 136 296 L 156 292 L 244 292 L 272 306 L 316 336' },
          { type: 'pencil', d: 'M 92 302 L 116 322 L 146 314 L 166 336' },
          { type: 'pencil', d: 'M 244 292 L 234 316 L 266 324 L 284 336' },
          { type: 'pencil', d: 'M 288 318 C 310 312, 330 322, 354 316' },
          { type: 'pencil', d: 'M 46 336 L 356 336' },
          { type: 'pencil', d: 'M 86 116 C 92 108, 98 110, 102 116 C 106 110, 112 108, 118 116' },
          { type: 'pencil', d: 'M 284 134 C 289 128, 294 130, 298 134 C 302 130, 307 128, 312 134' }
        ]
      },
      {
        title: 'Ombreggiatura cilindrica e rocce',
        instruction: 'Ombreggia il lato destro della torre (luce proveniente da sinistra) e i piani inclinati in ombra della scogliera.',
        tip: 'Concentra i tratti più fitti sul bordo destro del cilindro per far girare la forma nello spazio.',
        strokes: [
          { type: 'shading', d: 'M 216 142 L 228 142' },
          { type: 'shading', d: 'M 216 154 L 229 154' },
          { type: 'shading', d: 'M 216 166 L 230 166' },
          { type: 'shading', d: 'M 214 192 L 232 192' },
          { type: 'shading', d: 'M 214 204 L 234 204' },
          { type: 'shading', d: 'M 214 216 L 235 216' },
          { type: 'shading', d: 'M 216 240 L 238 240' },
          { type: 'shading', d: 'M 218 256 L 240 256' },
          { type: 'shading', d: 'M 220 272 L 242 272' },
          { type: 'shading', d: 'M 244 300 L 260 318' },
          { type: 'shading', d: 'M 256 306 L 274 324' },
          { type: 'shading', d: 'M 118 322 L 138 334' }
        ]
      }
    ]
  },
  {
    id: 'vaso-tulipani',
    title: 'Vaso con Tulipani',
    difficulty: 'Intermedio',
    description: 'Allena le ellissi prospettiche di un vaso in ceramica abbinate alla sovrapposizione naturale di steli, foglie e petali.',
    steps: [
      {
        title: 'Costruzione del vaso con ellissi',
        instruction: 'Traccia l’asse centrale, l’ellisse dell’imboccatura, la larghezza massima della pancia del vaso e l’ellisse di base.',
        tip: 'Ricorda che l’ellisse alla base è leggermente più aperta di quella in alto perché è più lontana dalla linea dell’orizzonte.',
        strokes: [
          { type: 'guide', d: 'M 200 184 L 200 344' },
          { type: 'guide', d: 'M 164 204 A 36 10 0 1 0 236 204 A 36 10 0 1 0 164 204 Z' },
          { type: 'guide', d: 'M 136 276 L 264 276' },
          { type: 'guide', d: 'M 160 334 A 40 12 0 1 0 240 334 A 40 12 0 1 0 160 334 Z' }
        ]
      },
      {
        title: 'Profilo armonioso del vaso',
        instruction: 'Collega il collo alla pancia e alla base con due curve simmetriche a S morbida, definendo il bordo superiore.',
        tip: 'Disegna prima tutto il lato sinistro, poi quello destro confrontando spesso gli spazi rispetto all’asse.',
        strokes: [
          { type: 'pencil', d: 'M 164 204 C 164 226, 134 246, 138 282 C 142 312, 154 326, 162 334' },
          { type: 'pencil', d: 'M 236 204 C 236 226, 266 246, 262 282 C 258 312, 246 326, 238 334' },
          { type: 'pencil', d: 'M 162 334 C 180 346, 220 346, 238 334' },
          { type: 'pencil', d: 'M 164 204 C 180 214, 220 214, 236 204' },
          { type: 'pencil', d: 'M 164 204 C 180 196, 220 196, 236 204' }
        ]
      },
      {
        title: 'Steli e posizione delle corolle',
        instruction: 'Fai uscire tre steli curvi dall’imboccatura del vaso con altezze diverse e segna tre ovali guida per i tulipani.',
        tip: 'Variare altezze e inclinazioni evita un effetto rigido e rende il mazzo naturale.',
        strokes: [
          { type: 'pencil', d: 'M 196 206 C 194 172, 198 142, 200 116' },
          { type: 'pencil', d: 'M 184 206 C 168 176, 152 152, 138 134' },
          { type: 'pencil', d: 'M 214 206 C 232 178, 248 156, 264 140' },
          { type: 'guide', d: 'M 176 92 A 24 28 0 1 0 224 92 A 24 28 0 1 0 176 92 Z' },
          { type: 'guide', d: 'M 114 114 A 20 24 0 1 0 154 114 A 20 24 0 1 0 114 114 Z' },
          { type: 'guide', d: 'M 248 120 A 20 24 0 1 0 288 120 A 20 24 0 1 0 248 120 Z' }
        ]
      },
      {
        title: 'Petali dei tre tulipani',
        instruction: 'Disegna i petali a coppa di ciascun tulipano: prima il petalo centrale arrotondato, poi i due petali laterali che lo abbracciano.',
        tip: 'Fai sovrapporre leggermente le punte dei petali per dare tridimensionalità al fiore.',
        strokes: [
          { type: 'pencil', d: 'M 200 116 C 178 112, 174 84, 184 64 C 192 74, 196 86, 200 94' },
          { type: 'pencil', d: 'M 200 116 C 222 112, 226 84, 216 64 C 208 74, 204 86, 200 94' },
          { type: 'pencil', d: 'M 188 76 C 194 58, 206 58, 212 76' },
          { type: 'pencil', d: 'M 138 134 C 118 130, 110 108, 118 90 C 128 98, 134 106, 138 114' },
          { type: 'pencil', d: 'M 138 134 C 154 126, 158 104, 148 88 C 142 98, 140 106, 138 114' },
          { type: 'pencil', d: 'M 264 140 C 246 132, 244 110, 254 94 C 260 102, 262 110, 264 118' },
          { type: 'pencil', d: 'M 264 140 C 282 134, 290 112, 280 96 C 272 104, 268 110, 264 118' }
        ]
      },
      {
        title: 'Foglie lunghe e slanciate',
        instruction: 'Aggiungi due grandi foglie nastriformi che si curvano verso l’esterno ai lati del vaso.',
        tip: 'Le foglie del tulipano sono ampie alla base e si chiudono a punta con una curva continua e sicura.',
        strokes: [
          { type: 'pencil', d: 'M 176 205 C 148 184, 116 174, 90 184 C 112 198, 142 206, 168 208' },
          { type: 'pencil', d: 'M 224 205 C 254 182, 286 176, 312 190 C 288 202, 258 208, 232 208' },
          { type: 'pencil', d: 'M 192 206 C 180 170, 174 144, 166 128 C 178 144, 188 172, 198 206' }
        ]
      },
      {
        title: 'Riflesso ceramico e ombra sul tavolo',
        instruction: 'Disegna un riflesso curvo sul lato sinistro del vaso, ombreggia il lato destro con tratti curvi e aggiungi la linea del tavolo con l’ombra portata.',
        tip: 'Lascia bianco il riflesso lungo la spalla sinistra: darà subito l’impressione di ceramica smaltata.',
        strokes: [
          { type: 'pencil', d: 'M 154 252 C 148 272, 150 294, 160 310' },
          { type: 'pencil', d: 'M 68 334 L 160 334' },
          { type: 'pencil', d: 'M 240 334 L 336 334' },
          { type: 'shading', d: 'M 244 242 C 254 268, 252 296, 238 322' },
          { type: 'shading', d: 'M 232 246 C 242 272, 240 298, 226 326' },
          { type: 'shading', d: 'M 220 256 C 228 280, 226 304, 214 330' },
          { type: 'shading', d: 'M 214 342 L 306 342' },
          { type: 'shading', d: 'M 228 349 L 296 349' },
          { type: 'shading', d: 'M 246 356 L 284 356' }
        ]
      }
    ]
  },
  {
    id: 'volpe-seduta',
    title: 'La Volpe Seduta',
    difficulty: 'Intermedio',
    description: 'Costruzione anatomica di un animale a partire da forme geometriche semplici, con focus su postura elegante e coda folta.',
    steps: [
      {
        title: 'Masse geometriche di testa e corpo',
        instruction: 'Imposta la posa con un cerchio per la testa, un ovale inclinato per il torace e un cerchio più basso per il bacino.',
        tip: 'Mantieni il corpo leggermente inclinato verso sinistra: darà alla volpe una postura attenta e slanciata.',
        strokes: [
          { type: 'guide', d: 'M 164 118 A 34 32 0 1 0 232 118 A 34 32 0 1 0 164 118 Z' },
          { type: 'guide', d: 'M 156 220 A 44 62 0 1 0 244 220 A 44 62 0 1 0 156 220 Z' },
          { type: 'guide', d: 'M 176 286 A 48 40 0 1 0 272 286 A 48 40 0 1 0 176 286 Z' }
        ]
      },
      {
        title: 'Testa triangolare e grandi orecchie',
        instruction: 'Trasforma il cerchio della testa in un muso affusolato con guance morbide e due grandi orecchie appuntite rivolte in alto.',
        tip: 'Le orecchie della volpe sono grandi quasi quanto la testa: non aver paura di farle generose.',
        strokes: [
          { type: 'pencil', d: 'M 172 104 L 154 54 L 194 86' },
          { type: 'pencil', d: 'M 224 104 L 242 54 L 202 86' },
          { type: 'pencil', d: 'M 164 70 L 184 90' },
          { type: 'pencil', d: 'M 232 70 L 212 90' },
          { type: 'pencil', d: 'M 172 104 C 156 120, 158 140, 178 148 L 198 160 L 218 148 C 238 140, 240 120, 224 104' }
        ]
      },
      {
        title: 'Espressione del muso e petto',
        instruction: 'Disegna gli occhi obliqui, il tartufo triangolare, le linee delle guance bianche e il folto collarino di pelo sul petto.',
        tip: 'Due occhi leggermente inclinati verso il naso trasmettono subito lo sguardo furbo della volpe.',
        strokes: [
          { type: 'pencil', d: 'M 178 122 C 184 118, 190 120, 192 126 C 186 128, 180 126, 178 122 Z' },
          { type: 'pencil', d: 'M 218 122 C 212 118, 206 120, 204 126 C 210 128, 216 126, 218 122 Z' },
          { type: 'pencil', d: 'M 193 152 L 203 152 L 198 159 Z' },
          { type: 'pencil', d: 'M 164 134 C 176 138, 186 144, 194 152' },
          { type: 'pencil', d: 'M 232 134 C 220 138, 210 144, 202 152' },
          { type: 'pencil', d: 'M 172 156 C 166 184, 176 206, 196 220 C 214 206, 224 184, 218 156' }
        ]
      },
      {
        title: 'Schiena e zampe anteriori',
        instruction: 'Disegna la curva continua della schiena a destra e le due zampe anteriori dritte e sottili appoggiate a terra.',
        tip: 'Le zampe anteriori della volpe sono fini ed eleganti: restringile gradualmente verso le zampette.',
        strokes: [
          { type: 'pencil', d: 'M 222 154 C 248 188, 266 234, 264 294' },
          { type: 'pencil', d: 'M 166 156 C 154 186, 152 216, 162 246' },
          { type: 'pencil', d: 'M 168 214 L 166 322 C 166 330, 184 330, 184 322 L 186 222' },
          { type: 'pencil', d: 'M 196 222 L 196 322 C 196 330, 214 330, 214 322 L 214 214' }
        ]
      },
      {
        title: 'Grande coda avvolta',
        instruction: 'Avvolgi la coda morbida e voluminosa attorno al corpo fino a coprire leggermente la base delle zampe, aggiungendo la punta bianca a zig-zag.',
        tip: 'Disegna la coda con curve ampie e sicure, poi spezza la linea della punta bianca con 3-4 ciuffetti.',
        strokes: [
          { type: 'pencil', d: 'M 264 294 C 296 286, 326 266, 328 232 C 330 202, 304 190, 280 206 C 266 216, 260 236, 252 260' },
          { type: 'pencil', d: 'M 214 322 C 254 328, 302 316, 320 276' },
          { type: 'pencil', d: 'M 280 206 L 288 218 L 300 212 L 306 226 L 322 222' }
        ]
      },
      {
        title: 'Tratteggio direzionale del manto',
        instruction: 'Aggiungi brevi tratti che seguono la direzione del pelo sulle orecchie, lungo il fianco in ombra e nella parte inferiore della coda.',
        tip: 'I tratti del pelo devono essere brevi, leggeri e orientati sempre lungo il flusso naturale del manto.',
        strokes: [
          { type: 'shading', d: 'M 160 66 L 164 82' },
          { type: 'shading', d: 'M 236 66 L 232 82' },
          { type: 'shading', d: 'M 236 196 L 248 214' },
          { type: 'shading', d: 'M 244 216 L 254 236' },
          { type: 'shading', d: 'M 248 240 L 256 262' },
          { type: 'shading', d: 'M 244 268 L 252 290' },
          { type: 'shading', d: 'M 170 294 L 182 294' },
          { type: 'shading', d: 'M 170 306 L 182 306' },
          { type: 'shading', d: 'M 200 294 L 212 294' },
          { type: 'shading', d: 'M 200 306 L 212 306' },
          { type: 'shading', d: 'M 264 304 C 282 302, 298 292, 308 278' },
          { type: 'shading', d: 'M 252 314 C 276 314, 296 304, 312 288' }
        ]
      }
    ]
  },
  {
    id: 'studio-sfera-cilindro',
    title: 'Sfera e Cilindro: Studio di Chiaroscuro',
    difficulty: 'Avanzato',
    description: 'L’esercizio classico d’accademia per padroneggiare le 5 zone della luce: punto luce, mezzitoni, terminatore d’ombra, luce riflessa e ombra portata.',
    steps: [
      {
        title: 'Impostazione solidi e direzione della luce',
        instruction: 'Traccia la linea del piano d’appoggio, un cerchio per la sfera a sinistra, un cilindro a destra e la freccia della luce che arriva da in alto a sinistra.',
        tip: 'Stabilire sempre da dove arriva la luce prima di ombreggiare è la regola d’oro del chiaroscuro.',
        strokes: [
          { type: 'guide', d: 'M 44 282 L 356 282' },
          { type: 'guide', d: 'M 58 70 L 106 112' },
          { type: 'guide', d: 'M 94 112 L 106 112 L 104 100' },
          { type: 'guide', d: 'M 92 224 A 64 64 0 1 0 220 224 A 64 64 0 1 0 92 224 Z' },
          { type: 'guide', d: 'M 234 116 A 42 14 0 1 0 318 116 A 42 14 0 1 0 234 116 Z' },
          { type: 'guide', d: 'M 234 274 A 42 14 0 1 0 318 274 A 42 14 0 1 0 234 274 Z' }
        ]
      },
      {
        title: 'Contorni puliti e piano d’appoggio',
        instruction: 'Definisci i contorni della sfera in primo piano e del cilindro leggermente dietro di essa, interrompendo le linee del cilindro dove la sfera lo copre.',
        tip: 'Tieni il contorno leggerissimo sul lato illuminato (sinistra): nel chiaroscuro la forma nasce dal tono, non da una linea spessa.',
        strokes: [
          { type: 'pencil', d: 'M 92 224 A 64 64 0 1 0 220 224 A 64 64 0 1 0 92 224 Z' },
          { type: 'pencil', d: 'M 234 116 A 42 14 0 1 0 318 116 A 42 14 0 1 0 234 116 Z' },
          { type: 'pencil', d: 'M 234 116 L 234 274' },
          { type: 'pencil', d: 'M 318 116 L 318 274' },
          { type: 'pencil', d: 'M 234 274 C 254 290, 298 290, 318 274' },
          { type: 'pencil', d: 'M 44 282 L 104 282' },
          { type: 'pencil', d: 'M 318 282 L 356 282' }
        ]
      },
      {
        title: 'Mappa delle ombre: terminatore e ombra portata',
        instruction: 'Traccia con mano leggerissima il confine tra luce e ombra (terminatore) sulla sfera e sul cilindro, e il perimetro ellittico delle ombre portate sul piano.',
        tip: 'Il terminatore sulla sfera è un’ellisse curva che abbraccia il volume; sul cilindro è una linea verticale netta.',
        strokes: [
          { type: 'guide', d: 'M 192 172 C 192 220, 160 264, 114 274' },
          { type: 'guide', d: 'M 284 128 L 284 286' },
          { type: 'guide', d: 'M 150 288 C 194 278, 248 284, 256 298 C 242 312, 184 312, 146 296 Z' },
          { type: 'guide', d: 'M 314 278 L 358 294 L 336 306 L 268 288' }
        ]
      },
      {
        title: 'Primo strato: mezzitoni con tratteggio parallelo',
        instruction: 'Stendi un primo strato uniforme di tratteggio parallelo inclinato a 45° su tutta la zona in ombra della sfera e sul lato destro del cilindro.',
        tip: 'Usa una matita HB con pressione costante e regolare, lasciando completamente bianco il punto luce in alto a sinistra.',
        strokes: [
          { type: 'shading', d: 'M 190 176 L 138 228' },
          { type: 'shading', d: 'M 200 184 L 136 248' },
          { type: 'shading', d: 'M 208 194 L 140 262' },
          { type: 'shading', d: 'M 214 206 L 148 272' },
          { type: 'shading', d: 'M 218 220 L 160 278' },
          { type: 'shading', d: 'M 216 236 L 176 276' },
          { type: 'shading', d: 'M 284 134 L 316 166' },
          { type: 'shading', d: 'M 284 152 L 316 184' },
          { type: 'shading', d: 'M 284 170 L 316 202' },
          { type: 'shading', d: 'M 284 188 L 316 220' },
          { type: 'shading', d: 'M 284 206 L 316 238' },
          { type: 'shading', d: 'M 284 224 L 316 256' },
          { type: 'shading', d: 'M 284 242 L 316 274' }
        ]
      },
      {
        title: 'Secondo strato: cross-hatching sul terminatore (Core Shadow)',
        instruction: 'Incrocia un secondo strato di tratteggio (cross-hatching) lungo la fascia più scura del terminatore, risparmiando un sottile margine più chiaro sul bordo destro per la luce riflessa.',
        tip: 'La fascia più scura NON è sul bordo esterno della sfera, ma poco prima: il rimbalzo della luce dal tavolo schiarisce leggermente il bordo.',
        strokes: [
          { type: 'shading', d: 'M 184 178 C 194 212, 174 252, 134 270' },
          { type: 'shading', d: 'M 192 184 C 202 218, 182 256, 144 274' },
          { type: 'shading', d: 'M 176 196 L 200 220' },
          { type: 'shading', d: 'M 168 214 L 194 240' },
          { type: 'shading', d: 'M 156 232 L 184 260' },
          { type: 'shading', d: 'M 142 248 L 168 274' },
          { type: 'shading', d: 'M 288 134 L 288 282' },
          { type: 'shading', d: 'M 294 134 L 294 282' },
          { type: 'shading', d: 'M 300 134 L 300 280' },
          { type: 'shading', d: 'M 284 146 L 306 130' },
          { type: 'shading', d: 'M 284 182 L 306 166' },
          { type: 'shading', d: 'M 284 218 L 306 202' },
          { type: 'shading', d: 'M 284 254 L 306 238' }
        ]
      },
      {
        title: 'Ombra portata e occlusione alla base',
        instruction: 'Riempi le ombre portate con tratti orizzontali fitti e decisi sotto il punto di contatto dei solidi, poi dirada i tratti verso il bordo esterno dell’ombra.',
        tip: 'Usa una matita 2B o 4B nel punto esatto in cui il solido tocca il tavolo (ombra di occlusione): ancorerà gli oggetti al piano.',
        strokes: [
          { type: 'pencil', d: 'M 144 288 L 188 288' },
          { type: 'pencil', d: 'M 272 286 L 314 286' },
          { type: 'shading', d: 'M 152 292 L 242 292' },
          { type: 'shading', d: 'M 160 298 L 252 298' },
          { type: 'shading', d: 'M 172 304 L 244 304' },
          { type: 'shading', d: 'M 188 309 L 228 309' },
          { type: 'shading', d: 'M 278 291 L 348 291' },
          { type: 'shading', d: 'M 292 297 L 354 297' },
          { type: 'shading', d: 'M 310 303 L 344 303' }
        ]
      }
    ]
  },
  {
    id: 'brocca-chiaroscuro',
    title: 'Brocca in Chiaroscuro',
    difficulty: 'Avanzato',
    description: 'Natura morta avanzata: combina costruzione di simmetria per rivoluzione con contour hatching curvo, cross-hatching profondo e luce riflessa.',
    steps: [
      {
        title: 'Asse di simmetria ed ellissi prospettiche',
        instruction: 'Traccia l’asse verticale e quattro ellissi orizzontali: imboccatura, gola del collo, diametro massimo della pancia e piede della brocca.',
        tip: 'Controlla simmetria e proporzioni in questa fase: una brocca storta non si corregge con il chiaroscuro.',
        strokes: [
          { type: 'guide', d: 'M 192 66 L 192 346' },
          { type: 'guide', d: 'M 154 96 A 38 12 0 1 0 230 96 A 38 12 0 1 0 154 96 Z' },
          { type: 'guide', d: 'M 164 152 A 28 9 0 1 0 220 152 A 28 9 0 1 0 164 152 Z' },
          { type: 'guide', d: 'M 118 242 A 74 20 0 1 0 266 242 A 74 20 0 1 0 118 242 Z' },
          { type: 'guide', d: 'M 146 326 A 46 13 0 1 0 238 326 A 46 13 0 1 0 146 326 Z' }
        ]
      },
      {
        title: 'Profilo della brocca e beccuccio',
        instruction: 'Disegna il profilo continuo della brocca collegando le ellissi, modellando un piccolo beccuccio sporgente sul lato sinistro dell’imboccatura.',
        tip: 'Fai scendere la curva dal collo alla pancia con un unico gesto fluido del braccio.',
        strokes: [
          { type: 'pencil', d: 'M 154 96 C 144 98, 138 102, 144 108 C 154 114, 164 130, 164 152 C 164 176, 118 198, 118 244 C 118 286, 136 312, 146 326' },
          { type: 'pencil', d: 'M 230 96 C 224 114, 220 132, 220 152 C 220 176, 266 198, 266 244 C 266 286, 248 312, 238 326' },
          { type: 'pencil', d: 'M 154 96 C 172 86, 212 86, 230 96 C 212 108, 172 108, 154 96' },
          { type: 'pencil', d: 'M 146 326 C 168 340, 216 340, 238 326' }
        ]
      },
      {
        title: 'Manico tridimensionale a nastro',
        instruction: 'Aggiungi il grande manico curvo sul lato destro con doppio spessore, facendolo attaccare saldamente al collo e alla pancia.',
        tip: 'Disegnare sia il bordo esterno sia quello interno del manico mostra subito lo spessore della ceramica.',
        strokes: [
          { type: 'pencil', d: 'M 224 114 C 288 106, 314 166, 294 218 C 284 242, 268 256, 260 264' },
          { type: 'pencil', d: 'M 222 128 C 272 124, 294 170, 278 214 C 270 234, 260 246, 256 252' },
          { type: 'pencil', d: 'M 48 316 L 138 316' },
          { type: 'pencil', d: 'M 248 316 L 352 316' }
        ]
      },
      {
        title: 'Impostazione luce, punto luce e terminatore',
        instruction: 'Con luce da sinistra, delimita con linee guida leggere il punto luce sul lato sinistro, la fascia del terminatore sul lato destro e l’ombra portata.',
        tip: 'Sul collo e sulla pancia il terminatore segue la forma esatta della sagoma: è una copia rientrata del profilo destro.',
        strokes: [
          { type: 'guide', d: 'M 148 198 C 138 220, 138 248, 148 268 C 158 248, 160 220, 154 198 Z' },
          { type: 'guide', d: 'M 206 106 C 204 134, 204 154, 214 178 C 234 214, 236 276, 214 330' },
          { type: 'guide', d: 'M 232 326 C 276 318, 326 322, 344 336 C 324 352, 266 352, 216 338' }
        ]
      },
      {
        title: 'Contour hatching: tratteggio curvo lungo il volume',
        instruction: 'Stendi tratti curvi che seguono le ellissi della brocca (contour hatching) nella zona d’ombra a destra e all’interno dell’imboccatura.',
        tip: 'Curva ogni tratto come se stessi avvolgendo un filo attorno alla pancia della brocca: l’occhio percepirà subito la rotondità.',
        strokes: [
          { type: 'shading', d: 'M 164 96 C 180 102, 202 102, 218 96' },
          { type: 'shading', d: 'M 172 92 C 186 96, 200 96, 212 92' },
          { type: 'shading', d: 'M 204 122 C 212 126, 218 125, 224 122' },
          { type: 'shading', d: 'M 204 138 C 212 142, 216 141, 221 138' },
          { type: 'shading', d: 'M 206 154 C 214 158, 218 157, 222 154' },
          { type: 'shading', d: 'M 212 174 C 226 180, 238 178, 246 174' },
          { type: 'shading', d: 'M 218 194 C 236 202, 248 200, 258 194' },
          { type: 'shading', d: 'M 222 216 C 242 224, 254 222, 264 216' },
          { type: 'shading', d: 'M 224 238 C 244 246, 256 244, 266 238' },
          { type: 'shading', d: 'M 222 260 C 242 268, 252 266, 262 260' },
          { type: 'shading', d: 'M 218 282 C 236 290, 246 288, 254 282' },
          { type: 'shading', d: 'M 212 304 C 228 310, 238 308, 244 304' }
        ]
      },
      {
        title: 'Cross-hatching profondo nell’ombra propria',
        instruction: 'Sovrapponi tratti verticali curvi lungo la fascia del terminatore e nella faccia interna del manico per approfondire il contrasto, lasciando una sottile luce riflessa sul bordo destro.',
        tip: 'Incrocia i tratti con un angolo di 30–45°, mai a 90° netti: la trama resterà morbida e pittorica.',
        strokes: [
          { type: 'shading', d: 'M 214 114 C 212 142, 216 168, 230 198 C 244 232, 244 276, 224 326' },
          { type: 'shading', d: 'M 222 118 C 220 146, 224 172, 238 202 C 252 234, 250 278, 232 324' },
          { type: 'shading', d: 'M 230 182 C 244 214, 248 254, 236 306' },
          { type: 'shading', d: 'M 238 194 C 252 226, 254 260, 244 298' },
          { type: 'shading', d: 'M 272 140 C 284 166, 282 198, 268 232' },
          { type: 'shading', d: 'M 282 150 C 292 174, 290 202, 276 236' }
        ]
      },
      {
        title: 'Ombra portata e accenti di occlusione',
        instruction: 'Rinforza con decisione l’attacco della base sul tavolo e stendi l’ombra portata verso destra, più scura vicino alla brocca e più ariosa verso il bordo.',
        tip: 'Usa la gomma pane (o lo spigolo della gomma) per ripulire il punto luce a sinistra e far brillare il contrasto finale.',
        strokes: [
          { type: 'pencil', d: 'M 156 332 C 180 340, 214 340, 238 328' },
          { type: 'shading', d: 'M 228 332 L 328 332' },
          { type: 'shading', d: 'M 224 338 L 340 338' },
          { type: 'shading', d: 'M 236 344 L 332 344' },
          { type: 'shading', d: 'M 254 350 L 312 350' },
          { type: 'shading', d: 'M 244 328 L 296 346' },
          { type: 'shading', d: 'M 268 328 L 316 344' }
        ]
      }
    ]
  },
  {
    id: 'occhio-chiaroscuro',
    title: 'Occhio Realistico in Chiaroscuro',
    difficulty: 'Avanzato',
    description: 'Studio realistico del ritratto: proporzioni anatomiche, iride radiale, punto luce riservato (catchlight), sfumatura dell’orbita e ciglia naturali.',
    steps: [
      {
        title: 'Assi proporzionali, mandorla e iride',
        instruction: 'Traccia un asse orizzontale, l’asse verticale centrale e il cerchio dell’iride (leggermente coperto in alto dalla palpebra).',
        tip: 'In un occhio rilassato la palpebra superiore copre circa un quinto dell’iride: evitarlo darebbe un’espressione spaventata.',
        strokes: [
          { type: 'guide', d: 'M 64 206 L 336 206' },
          { type: 'guide', d: 'M 200 116 L 200 296' },
          { type: 'guide', d: 'M 148 202 A 52 52 0 1 0 252 202 A 52 52 0 1 0 148 202 Z' }
        ]
      },
      {
        title: 'Rima palpebrale e condotto lacrimale',
        instruction: 'Disegna la palpebra superiore (con il punto più alto leggermente spostato a sinistra del centro), la palpebra inferiore più dolce e il piccolo condotto lacrimale interno.',
        tip: 'Aggiungi il sottile bordo interno (spessore) della palpebra inferiore: è uno dei segreti principali del realismo.',
        strokes: [
          { type: 'pencil', d: 'M 82 212 C 118 152, 232 142, 314 202' },
          { type: 'pencil', d: 'M 82 212 C 92 222, 106 222, 114 214 C 156 248, 256 246, 314 202' },
          { type: 'pencil', d: 'M 114 214 C 158 240, 252 238, 306 202' },
          { type: 'pencil', d: 'M 94 208 C 102 204, 108 208, 110 214' }
        ]
      },
      {
        title: 'Piega palpebrale superiore e sopracciglio',
        instruction: 'Traccia la curva della piega palpebrale che segue l’arco superiore e imposta la linea morbida del sopracciglio.',
        tip: 'Lascia la piega palpebrale più vicina all’occhio verso il centro e leggermente più distante verso l’esterno.',
        strokes: [
          { type: 'pencil', d: 'M 92 184 C 136 126, 246 120, 318 176' },
          { type: 'pencil', d: 'M 116 254 C 166 270, 238 268, 294 242' },
          { type: 'pencil', d: 'M 68 128 C 136 94, 248 90, 336 126' },
          { type: 'pencil', d: 'M 74 142 C 140 112, 246 110, 332 138' }
        ]
      },
      {
        title: 'Iride, pupilla e punto luce (Catchlight)',
        instruction: 'Definisci l’anello scuro esterno dell’iride (limbus), la pupilla centrale e un rettangolo curvo di luce riflessa (catchlight) in alto a sinistra: NON ombreggiarlo mai.',
        tip: 'Lasciare il catchlight bianco puro crea istantaneamente l’effetto umido e vitale dello sguardo.',
        strokes: [
          { type: 'pencil', d: 'M 152 178 C 144 212, 166 244, 200 244 C 234 244, 256 212, 248 178' },
          { type: 'pencil', d: 'M 180 202 A 20 20 0 1 0 220 202 A 20 20 0 1 0 180 202 Z' },
          { type: 'pencil', d: 'M 170 180 C 178 174, 188 176, 192 184 C 186 192, 176 194, 168 188 Z' },
          { type: 'pencil', d: 'M 218 214 A 4 4 0 1 0 226 214 A 4 4 0 1 0 218 214 Z' }
        ]
      },
      {
        title: 'Fibre radiali dell’iride e ombra della palpebra',
        instruction: 'Scurisci la pupilla, traccia le fibre dell’iride a raggiera verso il centro e stendi l’ombra portata della palpebra superiore sulla parte alta dell’iride e della sclera.',
        tip: 'La sclera (il bianco dell’occhio) non è mai piatta: ombreggia leggermente gli angoli interno ed esterno perché il bulbo è una sfera.',
        strokes: [
          { type: 'pencil', d: 'M 186 192 L 214 192' },
          { type: 'pencil', d: 'M 182 200 L 218 200' },
          { type: 'pencil', d: 'M 184 208 L 216 208' },
          { type: 'pencil', d: 'M 190 216 L 210 216' },
          { type: 'shading', d: 'M 156 184 L 176 194' },
          { type: 'shading', d: 'M 154 204 L 178 204' },
          { type: 'shading', d: 'M 162 224 L 182 214' },
          { type: 'shading', d: 'M 182 240 L 192 222' },
          { type: 'shading', d: 'M 204 242 L 202 222' },
          { type: 'shading', d: 'M 226 234 L 214 218' },
          { type: 'shading', d: 'M 244 216 L 222 208' },
          { type: 'shading', d: 'M 246 194 L 222 198' },
          { type: 'shading', d: 'M 118 182 C 166 164, 242 162, 294 188' },
          { type: 'shading', d: 'M 112 194 C 122 194, 134 198, 142 206' },
          { type: 'shading', d: 'M 258 206 C 270 198, 286 194, 298 196' }
        ]
      },
      {
        title: 'Chiaroscuro dell’orbita (Cross-hatching morbido)',
        instruction: 'Modella il volume della palpebra superiore e dell’incavo orbitale con tratti curvi sovrapposti, più intensi nel solco palpebrale e verso il ponte del naso (sinistra).',
        tip: 'Lascia più luminosa la parte centrale convessa della palpebra superiore: farà emergere la sfericità dell’occhio.',
        strokes: [
          { type: 'shading', d: 'M 98 176 C 142 132, 244 128, 308 174' },
          { type: 'shading', d: 'M 104 166 C 148 124, 242 120, 302 166' },
          { type: 'shading', d: 'M 86 154 L 112 174' },
          { type: 'shading', d: 'M 96 144 L 122 164' },
          { type: 'shading', d: 'M 110 136 L 136 154' },
          { type: 'shading', d: 'M 268 140 L 296 156' },
          { type: 'shading', d: 'M 284 148 L 310 164' },
          { type: 'shading', d: 'M 122 252 C 166 264, 236 262, 286 240' },
          { type: 'shading', d: 'M 134 260 C 172 272, 230 270, 274 252' }
        ]
      },
      {
        title: 'Ciglia a gruppi naturali e peli del sopracciglio',
        instruction: 'Aggiungi le ciglia superiori curve (più lunghe e fitte verso l’esterno), poche ciglia inferiori delicate e brevi tratti direzionali lungo l’arco del sopracciglio.',
        tip: 'Parti con pressione decisa alla radice del ciglio e solleva subito la matita verso la punta per ottenere un tratto affusolato.',
        strokes: [
          { type: 'pencil', d: 'M 136 168 C 128 154, 122 146, 114 140' },
          { type: 'pencil', d: 'M 158 158 C 154 142, 152 132, 148 124' },
          { type: 'pencil', d: 'M 184 152 C 186 136, 190 124, 196 116' },
          { type: 'pencil', d: 'M 212 152 C 220 134, 228 122, 238 114' },
          { type: 'pencil', d: 'M 240 158 C 254 140, 266 130, 278 124' },
          { type: 'pencil', d: 'M 266 168 C 282 154, 294 146, 308 142' },
          { type: 'pencil', d: 'M 290 182 C 306 172, 318 168, 330 166' },
          { type: 'pencil', d: 'M 154 238 C 152 246, 148 252, 144 256' },
          { type: 'pencil', d: 'M 196 244 C 198 252, 200 258, 202 262' },
          { type: 'pencil', d: 'M 242 238 C 248 246, 254 252, 260 256' },
          { type: 'pencil', d: 'M 278 224 C 286 230, 294 234, 302 236' },
          { type: 'shading', d: 'M 88 134 L 96 118' },
          { type: 'shading', d: 'M 114 124 L 126 108' },
          { type: 'shading', d: 'M 146 116 L 164 102' },
          { type: 'shading', d: 'M 184 112 L 206 100' },
          { type: 'shading', d: 'M 224 112 L 248 104' },
          { type: 'shading', d: 'M 264 116 L 288 112' },
          { type: 'shading', d: 'M 298 124 L 320 124' }
        ]
      }
    ]
  },
  {
    id: 'volto-manga',
    title: 'Volto Manga in Chiaroscuro',
    difficulty: 'Avanzato',
    description: 'Costruzione canonica di un volto manga frontale: proporzioni del cranio, grandi occhi luminosi, ciuffi dinamici e chiaroscuro stile illustrazione.',
    steps: [
      {
        title: 'Cerchio cranico, assi e proporzioni del volto',
        instruction: 'Disegna un cerchio per la scatola cranica, l’asse verticale di simmetria, la linea degli occhi nella parte bassa del cerchio e i riferimenti per naso, bocca e mento.',
        tip: 'Nello stile manga gli occhi stanno molto in basso rispetto alla testa: la linea degli occhi divide quasi a metà l’altezza totale dal vertice al mento.',
        strokes: [
          { type: 'guide', d: 'M 200 68 L 200 318' },
          { type: 'guide', d: 'M 124 166 A 76 76 0 1 0 276 166 A 76 76 0 1 0 124 166 Z' },
          { type: 'guide', d: 'M 118 206 L 282 206' },
          { type: 'guide', d: 'M 178 244 L 222 244' },
          { type: 'guide', d: 'M 172 268 L 228 268' },
          { type: 'guide', d: 'M 128 192 L 138 250 L 200 294 L 262 250 L 272 192' }
        ]
      },
      {
        title: 'Contorno del viso, orecchie e collo',
        instruction: 'Traccia le guance morbide che convergono in un mento delicato, aggiungi le orecchie tra la linea degli occhi e quella del naso, poi disegna il collo sottile e l’accenno delle spalle.',
        tip: 'Disegna prima entrambi i lati della mandibola in modo speculare: un leggero cambio d’angolo sotto gli zigomi rende il volto elegante.',
        strokes: [
          { type: 'pencil', d: 'M 130 198 C 130 226, 136 248, 152 264 C 168 280, 186 292, 200 294' },
          { type: 'pencil', d: 'M 270 198 C 270 226, 264 248, 248 264 C 232 280, 214 292, 200 294' },
          { type: 'pencil', d: 'M 130 202 C 116 202, 114 226, 124 240 C 128 245, 133 246, 136 244' },
          { type: 'pencil', d: 'M 270 202 C 284 202, 286 226, 276 240 C 272 245, 267 246, 264 244' },
          { type: 'pencil', d: 'M 178 284 C 179 304, 178 320, 174 334' },
          { type: 'pencil', d: 'M 222 284 C 221 304, 222 320, 226 334' },
          { type: 'pencil', d: 'M 174 328 C 154 334, 132 342, 112 354' },
          { type: 'pencil', d: 'M 226 328 C 246 334, 268 342, 288 354' },
          { type: 'pencil', d: 'M 168 332 C 184 352, 216 352, 232 332' }
        ]
      },
      {
        title: 'Grandi occhi manga e sopracciglia',
        instruction: 'Disegna gli occhi espressivi appoggiati sulla linea guida: palpebra superiore arcuata e spessa, piega palpebrale, grandi iridi ovali con doppio punto luce (catchlight) e sopracciglia sottili.',
        tip: 'Lascia tra i due occhi lo spazio esatto di un terzo occhio: è la proporzione classica che evita sguardi troppo stretti o troppo distanti.',
        strokes: [
          { type: 'pencil', d: 'M 142 204 C 150 188, 174 188, 184 202' },
          { type: 'pencil', d: 'M 144 201 C 152 191, 172 191, 182 200' },
          { type: 'pencil', d: 'M 148 220 C 158 224, 172 224, 180 218' },
          { type: 'pencil', d: 'M 150 194 C 146 212, 154 222, 165 222 C 176 222, 182 212, 178 194' },
          { type: 'pencil', d: 'M 159 208 A 5 6 0 1 0 169 208 A 5 6 0 1 0 159 208 Z' },
          { type: 'pencil', d: 'M 152 199 A 4 4 0 1 0 160 199 A 4 4 0 1 0 152 199 Z' },
          { type: 'pencil', d: 'M 148 184 C 158 178, 172 178, 182 184' },
          { type: 'pencil', d: 'M 142 174 C 154 166, 172 166, 186 172' },
          { type: 'pencil', d: 'M 258 204 C 250 188, 226 188, 216 202' },
          { type: 'pencil', d: 'M 256 201 C 248 191, 228 191, 218 200' },
          { type: 'pencil', d: 'M 252 220 C 242 224, 228 224, 220 218' },
          { type: 'pencil', d: 'M 250 194 C 254 212, 246 222, 235 222 C 224 222, 218 212, 222 194' },
          { type: 'pencil', d: 'M 231 208 A 5 6 0 1 0 241 208 A 5 6 0 1 0 231 208 Z' },
          { type: 'pencil', d: 'M 224 199 A 4 4 0 1 0 232 199 A 4 4 0 1 0 224 199 Z' },
          { type: 'pencil', d: 'M 252 184 C 242 178, 228 178, 218 184' },
          { type: 'pencil', d: 'M 258 174 C 246 166, 228 166, 214 172' }
        ]
      },
      {
        title: 'Naso essenziale e bocca espressiva',
        instruction: 'Accenna il naso con un piccolo tratto obliquo e un punto d’ombra, poi traccia la bocca con una curva lieve e un piccolo segno per il labbro inferiore.',
        tip: 'Nei volti manga meno è meglio per naso e bocca: bastano pochi millimetri di tratto pulito per non appesantire l’espressione.',
        strokes: [
          { type: 'pencil', d: 'M 200 234 L 196 244 L 201 246' },
          { type: 'pencil', d: 'M 184 266 C 194 271, 206 271, 216 266' },
          { type: 'pencil', d: 'M 194 276 C 198 278, 202 278, 206 276' }
        ]
      },
      {
        title: 'Frangia e ciuffi che incorniciano il viso',
        instruction: 'Disegna i ciuffi frontali a punte morbide che scendono sulla fronte e sfiorano le sopracciglia, più due ciocche lunghe ai lati delle guance.',
        tip: 'Fai convergere idealmente tutti i ciuffi verso il vertice della testa e varia la larghezza di ogni punta per evitare un effetto a pettine.',
        strokes: [
          { type: 'pencil', d: 'M 192 106 C 186 134, 188 162, 198 186 C 204 162, 208 138, 212 114' },
          { type: 'pencil', d: 'M 184 110 C 166 134, 158 158, 160 184 C 170 164, 178 144, 188 124' },
          { type: 'pencil', d: 'M 212 114 C 228 136, 238 158, 238 184 C 228 164, 220 144, 210 128' },
          { type: 'pencil', d: 'M 164 118 C 142 140, 134 166, 134 196 C 144 176, 152 154, 162 138' },
          { type: 'pencil', d: 'M 236 118 C 258 140, 266 166, 266 196 C 256 176, 248 154, 238 138' },
          { type: 'pencil', d: 'M 134 176 C 122 216, 122 258, 138 296 C 144 268, 140 236, 136 206' },
          { type: 'pencil', d: 'M 266 176 C 278 216, 278 258, 262 296 C 256 268, 260 236, 264 206' }
        ]
      },
      {
        title: 'Volume esterno della chioma',
        instruction: 'Costruisci la sagoma esterna dei capelli staccandoti con generosità dal cerchio guida del cranio, lasciando cadere le ciocche esterne fino alle spalle.',
        tip: 'I capelli hanno volume proprio: lascia sempre un buon margine sopra il cerchio guida blu per non schiacciare la testa.',
        strokes: [
          { type: 'pencil', d: 'M 200 72 C 146 72, 108 112, 104 172 C 100 226, 108 282, 124 328' },
          { type: 'pencil', d: 'M 200 72 C 254 72, 292 112, 296 172 C 300 226, 292 282, 276 328' },
          { type: 'pencil', d: 'M 124 328 C 134 312, 140 296, 146 280' },
          { type: 'pencil', d: 'M 276 328 C 266 312, 260 296, 254 280' },
          { type: 'pencil', d: 'M 192 74 C 198 60, 212 60, 218 72' },
          { type: 'pencil', d: 'M 114 148 C 104 196, 104 248, 114 294' },
          { type: 'pencil', d: 'M 286 148 C 296 196, 296 248, 286 294' }
        ]
      },
      {
        title: 'Chiaroscuro manga: iridi, collo e lucentezza dei capelli',
        instruction: 'Scurisci la parte alta delle iridi, aggiungi l’ombra netta proiettata dal mento sul collo, le ombre dei ciuffi sulla fronte e il tratteggio sui capelli lasciando una fascia bianca di luce ad arco.',
        tip: 'La fascia chiara interrotta a metà chioma (halo) e l’ombra decisa sotto il mento sono i due tratti distintivi del chiaroscuro manga.',
        strokes: [
          { type: 'shading', d: 'M 152 194 L 178 194' },
          { type: 'shading', d: 'M 150 200 L 179 200' },
          { type: 'shading', d: 'M 162 206 L 178 206' },
          { type: 'shading', d: 'M 222 194 L 248 194' },
          { type: 'shading', d: 'M 221 200 L 250 200' },
          { type: 'shading', d: 'M 222 206 L 238 206' },
          { type: 'shading', d: 'M 178 292 L 222 292' },
          { type: 'shading', d: 'M 180 298 L 220 298' },
          { type: 'shading', d: 'M 184 304 L 216 304' },
          { type: 'shading', d: 'M 190 310 L 210 310' },
          { type: 'shading', d: 'M 195 316 L 205 316' },
          { type: 'shading', d: 'M 154 186 L 166 190' },
          { type: 'shading', d: 'M 192 188 L 204 192' },
          { type: 'shading', d: 'M 232 186 L 244 190' },
          { type: 'shading', d: 'M 164 84 C 154 96, 146 110, 142 126' },
          { type: 'shading', d: 'M 182 78 C 174 92, 168 106, 166 120' },
          { type: 'shading', d: 'M 218 78 C 226 92, 232 106, 234 120' },
          { type: 'shading', d: 'M 236 84 C 246 96, 254 110, 258 126' },
          { type: 'shading', d: 'M 118 228 C 118 258, 122 284, 130 310' },
          { type: 'shading', d: 'M 110 242 C 112 268, 116 292, 124 316' },
          { type: 'shading', d: 'M 282 228 C 282 258, 278 284, 270 310' },
          { type: 'shading', d: 'M 290 242 C 288 268, 284 292, 276 316' }
        ]
      }
    ]
  },
  {
    id: 'scena-manga-luna',
    title: 'Scena Manga: Sotto la Luna e il Ciliegio',
    difficulty: 'Avanzato',
    description: 'Una vignetta manga poetica completa: profilo anime al vento, kimono giapponese, grande luna piena con nuvole, santuario torii sulle colline, fiori di ciliegio e chiaroscuro in controluce.',
    steps: [
      {
        title: 'Cornice vignetta, grande luna e schema del profilo',
        instruction: 'Traccia la cornice della vignetta, la linea d’orizzonte bassa, il grande cerchio della luna piena a destra e il cerchio cranico con le linee guida del profilo a sinistra.',
        tip: 'Posizionare il volto a sinistra rivolto verso la grande luna a destra crea un equilibrio visivo naturale secondo la regola dei terzi.',
        strokes: [
          { type: 'guide', d: 'M 24 24 L 376 24 L 376 376 L 24 376 Z' },
          { type: 'guide', d: 'M 24 306 L 376 306' },
          { type: 'guide', d: 'M 192 146 A 68 68 0 1 0 328 146 A 68 68 0 1 0 192 146 Z' },
          { type: 'guide', d: 'M 76 196 A 48 50 0 1 0 172 196 A 48 50 0 1 0 76 196 Z' },
          { type: 'guide', d: 'M 172 156 L 172 264' },
          { type: 'guide', d: 'M 80 206 L 178 206' },
          { type: 'guide', d: 'M 120 250 L 172 262' }
        ]
      },
      {
        title: 'Profilo manga: fronte, naso, labbra e mascella',
        instruction: 'Disegna con tratto continuo il profilo rivolto a destra: fronte morbida, rientranza tra gli occhi, nasino affilato, labbra delicate e mento leggero fino all’orecchio e al collo slanciato.',
        tip: 'Nel profilo manga il naso è piccolo e nitido, mentre il mento è arretrato di un paio di millimetri rispetto alle labbra.',
        strokes: [
          { type: 'pencil', d: 'M 162 168 C 169 180, 171 192, 170 203 C 170 208, 175 215, 180 221 C 181 223, 179 225, 172 226' },
          { type: 'pencil', d: 'M 172 226 C 173 229, 176 232, 175 235 C 173 237, 170 237, 167 237' },
          { type: 'pencil', d: 'M 173 238 C 175 241, 174 244, 170 246 C 172 251, 170 257, 163 260' },
          { type: 'pencil', d: 'M 163 260 C 150 262, 136 256, 126 245 L 122 232' },
          { type: 'pencil', d: 'M 122 212 C 113 210, 111 225, 117 234 C 120 237, 123 236, 124 233' },
          { type: 'pencil', d: 'M 118 219 C 116 224, 118 228, 121 229' },
          { type: 'pencil', d: 'M 145 259 C 148 274, 152 288, 156 300' },
          { type: 'pencil', d: 'M 108 248 C 106 266, 102 280, 95 294' }
        ]
      },
      {
        title: 'Occhio manga di profilo e sguardo verso la luna',
        instruction: 'Disegna l’occhio leggermente arretrato rispetto al ponte del naso: ciglia superiori slanciate verso l’esterno, piega palpebrale, iride ovale verticale con punto luce e sopracciglio fine.',
        tip: 'Prolunga di un millimetro la punta delle ciglia verso sinistra per dare eleganza allo sguardo di profilo.',
        strokes: [
          { type: 'pencil', d: 'M 145 204 C 152 197, 162 197, 167 203' },
          { type: 'pencil', d: 'M 147 202 C 154 195, 162 196, 166 201' },
          { type: 'pencil', d: 'M 149 204 L 143 200' },
          { type: 'pencil', d: 'M 148 193 C 155 189, 163 190, 168 194' },
          { type: 'pencil', d: 'M 151 213 C 157 215, 163 214, 167 211' },
          { type: 'pencil', d: 'M 161 199 C 158 204, 158 210, 162 213 C 165 211, 166 204, 164 199' },
          { type: 'pencil', d: 'M 161 203 A 1.5 1.5 0 1 0 164 203 A 1.5 1.5 0 1 0 161 203 Z' },
          { type: 'pencil', d: 'M 146 187 C 155 183, 164 183, 171 187' }
        ]
      },
      {
        title: 'Capelli manga: frangia leggera e ciocche fluenti',
        instruction: 'Disegna la chioma con un bel volume curvo sopra il cranio, una frangia a punte morbide sulla fronte, una ciocca davanti all’orecchio e lunghe ciocche che scivolano all’indietro mosse dalla brezza.',
        tip: 'Fai seguire a tutte le ciocche una curva a S armoniosa: eviterà spigoli rigidi e darà naturalezza al movimento.',
        strokes: [
          { type: 'pencil', d: 'M 173 162 C 168 134, 146 122, 118 126 C 84 130, 62 158, 58 198 C 56 228, 62 256, 44 282' },
          { type: 'pencil', d: 'M 173 162 C 182 172, 185 184, 180 198 C 176 186, 172 176, 163 170' },
          { type: 'pencil', d: 'M 160 154 C 151 174, 143 192, 136 212 C 141 194, 146 178, 152 162' },
          { type: 'pencil', d: 'M 136 164 C 130 194, 128 224, 134 254 C 125 232, 121 206, 125 176' },
          { type: 'pencil', d: 'M 110 240 C 100 264, 78 278, 44 282' },
          { type: 'pencil', d: 'M 94 246 C 78 264, 56 270, 32 262 C 50 250, 62 232, 68 208' },
          { type: 'pencil', d: 'M 102 152 C 84 172, 74 202, 72 234' },
          { type: 'pencil', d: 'M 126 136 C 106 150, 92 176, 88 206' }
        ]
      },
      {
        title: 'Spalle, colletto kimono e sciarpa mossa dal vento',
        instruction: 'Costruisci le spalle e il colletto incrociato di un kimono/haori giapponese fino al bordo inferiore della vignetta, con una sciarpa sottile che si solleva da dietro la spalla verso sinistra.',
        tip: 'Mantenere pulite le linee della spalla e del colletto a V mette subito in risalto il volto e il collo.',
        strokes: [
          { type: 'pencil', d: 'M 96 292 C 118 290, 140 294, 158 302' },
          { type: 'pencil', d: 'M 158 302 C 172 314, 184 338, 192 376' },
          { type: 'pencil', d: 'M 152 300 C 146 326, 138 352, 126 376' },
          { type: 'pencil', d: 'M 126 294 C 134 322, 142 350, 148 376' },
          { type: 'pencil', d: 'M 114 294 C 122 322, 130 350, 136 376' },
          { type: 'pencil', d: 'M 96 292 C 66 306, 46 334, 38 376' },
          { type: 'pencil', d: 'M 98 320 C 90 340, 86 358, 84 376' },
          { type: 'pencil', d: 'M 90 296 C 68 300, 46 302, 24 294' },
          { type: 'pencil', d: 'M 78 304 C 58 312, 40 314, 24 308' }
        ]
      },
      {
        title: 'Grande luna, nuvole serali e santuario torii',
        instruction: 'Disegna la grande luna piena, una sottile nuvola orizzontale che la attraversa, le colline morbide sullo sfondo e il portale torii affiancato da un paio di pini stilizzati.',
        tip: 'Disegnare le colline e le nuvole con mano leggera rispetto al personaggio crea immediatamente profondità atmosferica.',
        strokes: [
          { type: 'pencil', d: 'M 325.0 165.9 A 68 68 0 1 1 328.0 147.2' },
          { type: 'shading', d: 'M 224 166 L 352 166 C 362 166, 364 158, 354 154 C 344 150, 336 144, 322 146 C 310 136, 286 136, 274 148 C 258 144, 244 150, 236 156 C 222 156, 216 166, 224 166 Z' },
          { type: 'shading', d: 'M 188 214 L 256 214 C 264 214, 264 208, 254 206 C 244 200, 224 200, 214 206 C 202 204, 194 208, 188 214 Z' },
          { type: 'shading', d: 'M 180 314 C 222 292, 268 292, 308 304 C 334 294, 356 292, 376 298' },
          { type: 'shading', d: 'M 188 344 C 244 326, 308 326, 376 336' },
          { type: 'pencil', d: 'M 284 260 C 308 266, 334 266, 358 260' },
          { type: 'pencil', d: 'M 290 267 L 352 267' },
          { type: 'pencil', d: 'M 294 277 L 348 277' },
          { type: 'pencil', d: 'M 304 266 L 301 302' },
          { type: 'pencil', d: 'M 338 266 L 341 302' },
          { type: 'pencil', d: 'M 321 267 L 321 277' },
          { type: 'shading', d: 'M 244 296 C 244 284, 256 280, 264 286 C 270 278, 284 280, 286 292' },
          { type: 'shading', d: 'M 346 294 C 350 282, 362 280, 368 286 C 372 282, 376 284, 376 290' }
        ]
      },
      {
        title: 'Ramo di ciliegio, fiori sakura e cielo stellato',
        instruction: 'Rinforza la cornice della vignetta, aggiungi un ramo di ciliegio nell’angolo in alto a sinistra con fiori a cinque petali, alcuni petali sottili trasportati dal vento e piccole stelle manga nel cielo.',
        tip: 'Disegna i petali in volo come piccole gocce allungate inclinate tutte nella stessa direzione del vento.',
        strokes: [
          { type: 'pencil', d: 'M 24 24 L 376 24 L 376 376 L 24 376 Z' },
          { type: 'pencil', d: 'M 24 50 C 56 58, 92 66, 128 60' },
          { type: 'pencil', d: 'M 24 57 C 54 64, 86 71, 118 66' },
          { type: 'pencil', d: 'M 58 63 C 70 76, 82 86, 94 90' },
          { type: 'pencil', d: 'M 139 54 C 134 42, 145 40, 145 52' },
          { type: 'pencil', d: 'M 145 56 C 157 50, 161 60, 149 63' },
          { type: 'pencil', d: 'M 143 62 C 150 74, 140 79, 137 67' },
          { type: 'pencil', d: 'M 136 62 C 125 71, 120 62, 132 58' },
          { type: 'pencil', d: 'M 135 56 C 125 48, 132 41, 139 52' },
          { type: 'pencil', d: 'M 103 91 C 99 81, 108 80, 108 89' },
          { type: 'pencil', d: 'M 108 93 C 118 89, 121 97, 111 98' },
          { type: 'pencil', d: 'M 106 98 C 111 107, 103 111, 101 101' },
          { type: 'pencil', d: 'M 100 97 C 91 103, 88 96, 97 93' },
          { type: 'pencil', d: 'M 100 92 C 92 85, 98 80, 103 89' },
          { type: 'shading', d: 'M 174 84 C 182 78, 190 78, 194 82 C 186 88, 178 88, 174 84 Z' },
          { type: 'shading', d: 'M 218 194 C 226 188, 234 188, 236 193 C 228 198, 222 198, 218 194 Z' },
          { type: 'shading', d: 'M 244 246 C 252 242, 260 242, 262 247 C 254 250, 248 250, 244 246 Z' },
          { type: 'shading', d: 'M 342 192 C 350 186, 358 186, 360 191 C 352 196, 346 196, 342 192 Z' },
          { type: 'shading', d: 'M 348 48 Q 348 58 358 58 Q 348 58 348 68 Q 348 58 338 58 Q 348 58 348 48 Z' },
          { type: 'shading', d: 'M 322 74 Q 322 80 328 80 Q 322 80 322 86 Q 322 80 316 80 Q 322 80 322 74 Z' },
          { type: 'shading', d: 'M 192 48 Q 192 54 198 54 Q 192 54 192 60 Q 192 54 186 54 Q 192 54 192 48 Z' }
        ]
      },
      {
        title: 'Chiaroscuro manga: controluce, ombre fitte e sfumature',
        instruction: 'La luna illumina il volto da destra: stendi un tratteggio parallelo fitto sotto il mento, sul lato sinistro dei capelli (lasciando la luce sul bordo destro), nelle pieghe del kimono e sulle colline.',
        tip: 'Tieni i tratti di chiaroscuro vicini tra loro e inclinati in modo uniforme: il lato verso la luna resterà luminoso creando un forte effetto controluce.',
        strokes: [
          { type: 'shading', d: 'M 122 252 L 146 262' },
          { type: 'shading', d: 'M 118 258 L 148 270' },
          { type: 'shading', d: 'M 114 264 L 150 278' },
          { type: 'shading', d: 'M 110 270 L 151 286' },
          { type: 'shading', d: 'M 106 276 L 148 292' },
          { type: 'shading', d: 'M 102 282 L 136 294' },
          { type: 'shading', d: 'M 72 168 C 66 192, 66 220, 74 244' },
          { type: 'shading', d: 'M 79 158 C 72 186, 72 216, 82 246' },
          { type: 'shading', d: 'M 87 148 C 79 178, 79 210, 90 242' },
          { type: 'shading', d: 'M 96 142 C 88 172, 88 204, 98 236' },
          { type: 'shading', d: 'M 106 138 C 98 166, 98 198, 106 228' },
          { type: 'shading', d: 'M 116 136 C 108 160, 108 188, 114 214' },
          { type: 'shading', d: 'M 64 250 L 86 262' },
          { type: 'shading', d: 'M 54 258 L 80 272' },
          { type: 'shading', d: 'M 46 266 L 70 278' },
          { type: 'shading', d: 'M 84 304 L 54 334' },
          { type: 'shading', d: 'M 94 306 L 48 352' },
          { type: 'shading', d: 'M 98 314 L 44 368' },
          { type: 'shading', d: 'M 94 330 L 52 372' },
          { type: 'shading', d: 'M 90 346 L 64 372' },
          { type: 'shading', d: 'M 86 360 L 74 372' },
          { type: 'shading', d: 'M 96 326 L 122 340' },
          { type: 'shading', d: 'M 94 338 L 124 354' },
          { type: 'shading', d: 'M 90 350 L 124 368' },
          { type: 'shading', d: 'M 88 362 L 114 374' },
          { type: 'shading', d: 'M 232 162 L 354 162' },
          { type: 'shading', d: 'M 248 158 L 348 158' },
          { type: 'shading', d: 'M 212 312 L 268 312' },
          { type: 'shading', d: 'M 200 320 L 296 320' },
          { type: 'shading', d: 'M 244 342 L 368 342' },
          { type: 'shading', d: 'M 218 352 L 368 352' },
          { type: 'shading', d: 'M 202 362 L 368 362' },
          { type: 'shading', d: 'M 196 370 L 368 370' }
        ]
      }
    ]
  },
  {
    id: 'uomo-tigre',
    title: 'L’Uomo Tigre (Stile Manga Classico)',
    difficulty: 'Avanzato',
    description: 'Un tributo al grande classico anni ’70: costruzione simmetrica della maschera felina con basette e strisce, sguardo feroce, bocca ringhiante con zanne, spalle da lottatore e l’iconico mantello a colletto alto.',
    steps: [
      {
        title: 'Assi proporzionali, cranio e struttura da lottatore',
        instruction: 'Traccia l’asse verticale centrale, il cerchio del cranio, le linee orizzontali di occhi e muso, la mascella squadrata e le linee guida del collo possente e delle spalle larghe.',
        tip: 'Rispetto a un volto normale, disegna il collo quasi largo quanto la mascella: è la proporzione che comunica subito la forza fisica di un lottatore.',
        strokes: [
          { type: 'guide', d: 'M 200 58 L 200 374' },
          { type: 'guide', d: 'M 136 150 A 64 64 0 1 0 264 150 A 64 64 0 1 0 136 150 Z' },
          { type: 'guide', d: 'M 124 162 L 276 162' },
          { type: 'guide', d: 'M 158 202 L 242 202' },
          { type: 'guide', d: 'M 142 214 L 156 248 L 200 264 L 244 248 L 258 214' },
          { type: 'guide', d: 'M 156 250 L 146 294 L 58 328' },
          { type: 'guide', d: 'M 244 250 L 254 294 L 342 328' }
        ]
      },
      {
        title: 'Sagoma della maschera, orecchie feline e basette',
        instruction: 'Definisci la sommità della testa, le due orecchie da tigre inclinate verso l’esterno, i tre ciuffi curvi di pelo ai lati delle guance (basette feline) e il profilo robusto della mascella.',
        tip: 'Incurva leggermente i ciuffi laterali verso l’esterno e il basso: linee troppo dritte a zig-zag irrigidirebbero la silhouette.',
        strokes: [
          { type: 'pencil', d: 'M 172 95 C 188 87, 212 87, 228 95' },
          { type: 'pencil', d: 'M 142 118 C 126 102, 122 80, 138 76 C 152 73, 166 84, 172 95' },
          { type: 'pencil', d: 'M 145 109 C 136 98, 134 86, 142 84 C 150 83, 159 90, 163 97' },
          { type: 'pencil', d: 'M 258 118 C 274 102, 278 80, 262 76 C 248 73, 234 84, 228 95' },
          { type: 'pencil', d: 'M 255 109 C 264 98, 266 86, 258 84 C 250 83, 241 90, 237 97' },
          { type: 'pencil', d: 'M 142 118 C 134 128, 130 138, 128 148 C 116 150, 108 154, 102 161 C 112 162, 118 164, 122 168 C 108 172, 100 179, 96 188 C 108 189, 118 190, 124 194 C 116 200, 112 206, 112 214 C 122 214, 132 215, 142 218' },
          { type: 'pencil', d: 'M 258 118 C 266 128, 270 138, 272 148 C 284 150, 292 154, 298 161 C 288 162, 282 164, 278 168 C 292 172, 300 179, 304 188 C 292 189, 282 190, 276 194 C 284 200, 288 206, 288 214 C 278 214, 268 215, 258 218' },
          { type: 'pencil', d: 'M 142 218 C 146 239, 162 255, 184 262 C 194 265, 206 265, 216 262 C 238 255, 254 239, 258 218' }
        ]
      },
      {
        title: 'Sguardo feroce: sopracciglia aggrottate e occhi',
        instruction: 'Disegna le sopracciglia spesse inclinate verso la radice del naso con tre rughe di tensione al centro, poi gli occhi affilati con iridi concentrate e la piega sotto le palpebre.',
        tip: 'Più l’angolo interno delle sopracciglia scende verso il naso, più lo sguardo diventa determinato e grintoso in perfetto stile manga anni ’70.',
        strokes: [
          { type: 'pencil', d: 'M 140 144 C 158 141, 178 147, 194 161 L 190 165 C 176 155, 158 151, 142 153 Z' },
          { type: 'pencil', d: 'M 260 144 C 242 141, 222 147, 206 161 L 210 165 C 224 155, 242 151, 258 153 Z' },
          { type: 'pencil', d: 'M 195 144 L 196 157' },
          { type: 'pencil', d: 'M 205 144 L 204 157' },
          { type: 'pencil', d: 'M 200 139 L 200 153' },
          { type: 'pencil', d: 'M 148 159 C 160 154, 176 158, 188 167' },
          { type: 'pencil', d: 'M 149 162 C 160 172, 176 173, 187 168' },
          { type: 'pencil', d: 'M 164 162 A 5 5.5 0 1 0 174 162 A 5 5.5 0 1 0 164 162 Z' },
          { type: 'pencil', d: 'M 167 161 A 2 2 0 1 0 171 161 A 2 2 0 1 0 167 161 Z' },
          { type: 'pencil', d: 'M 152 175 C 164 179, 176 178, 185 173' },
          { type: 'pencil', d: 'M 252 159 C 240 154, 224 158, 212 167' },
          { type: 'pencil', d: 'M 251 162 C 240 172, 224 173, 213 168' },
          { type: 'pencil', d: 'M 226 162 A 5 5.5 0 1 0 236 162 A 5 5.5 0 1 0 226 162 Z' },
          { type: 'pencil', d: 'M 229 161 A 2 2 0 1 0 233 161 A 2 2 0 1 0 229 161 Z' },
          { type: 'pencil', d: 'M 248 175 C 236 179, 224 178, 215 173' }
        ]
      },
      {
        title: 'Naso felino, muso e bocca ringhiante con zanne',
        instruction: 'Costruisci il ponte largo del naso, il tartufo felino, il contorno arrotondato del muso bianco con i puntini dei baffi e la bocca ringhiante completa di denti serrati e quattro zanne affilate.',
        tip: 'Disegna prima l’arco completo della bocca e poi inserisci le quattro zanne ai lati: manterranno subito proporzione e simmetria.',
        strokes: [
          { type: 'pencil', d: 'M 191 167 C 189 177, 186 184, 184 190' },
          { type: 'pencil', d: 'M 209 167 C 211 177, 214 184, 216 190' },
          { type: 'pencil', d: 'M 182 190 C 192 185, 208 185, 218 190 C 214 200, 206 205, 200 206 C 194 205, 186 200, 182 190 Z' },
          { type: 'pencil', d: 'M 200 206 L 200 213' },
          { type: 'pencil', d: 'M 178 191 C 160 196, 151 211, 157 228 C 162 242, 173 252, 185 256' },
          { type: 'pencil', d: 'M 222 191 C 240 196, 249 211, 243 228 C 238 242, 227 252, 215 256' },
          { type: 'pencil', d: 'M 163 218 C 175 209, 190 210, 200 214 C 210 210, 225 209, 237 218' },
          { type: 'pencil', d: 'M 163 218 C 171 238, 186 244, 200 244 C 214 244, 229 238, 237 218' },
          { type: 'pencil', d: 'M 171 215 L 176 231 L 182 215' },
          { type: 'pencil', d: 'M 229 215 L 224 231 L 218 215' },
          { type: 'pencil', d: 'M 182 215 L 184 221 L 216 221 L 218 215' },
          { type: 'pencil', d: 'M 192 214 L 192 221' },
          { type: 'pencil', d: 'M 200 214 L 200 221' },
          { type: 'pencil', d: 'M 208 214 L 208 221' },
          { type: 'pencil', d: 'M 175 237 L 181 225 L 186 239' },
          { type: 'pencil', d: 'M 225 237 L 219 225 L 214 239' },
          { type: 'pencil', d: 'M 186 239 L 189 233 L 211 233 L 214 239' },
          { type: 'pencil', d: 'M 200 233 L 200 240' },
          { type: 'pencil', d: 'M 184 252 C 194 256, 206 256, 216 252' },
          { type: 'pencil', d: 'M 168 205 A 1.2 1.2 0 1 0 170.4 205 A 1.2 1.2 0 1 0 168 205 Z' },
          { type: 'pencil', d: 'M 176 202 A 1.2 1.2 0 1 0 178.4 202 A 1.2 1.2 0 1 0 176 202 Z' },
          { type: 'pencil', d: 'M 229.6 205 A 1.2 1.2 0 1 0 232 205 A 1.2 1.2 0 1 0 229.6 205 Z' },
          { type: 'pencil', d: 'M 221.6 202 A 1.2 1.2 0 1 0 224 202 A 1.2 1.2 0 1 0 221.6 202 Z' }
        ]
      },
      {
        title: 'Le iconiche strisce nere della tigre su fronte e guance',
        instruction: 'Disegna la striscia centrale a fiamma sulla fronte, le due strisce convergenti ai suoi lati, quelle sulle tempie e le due coppie di strisce affusolate sulle guance.',
        tip: 'Fai puntare tutte le strisce verso il centro del volto: seguiranno la curvatura tridimensionale della maschera.',
        strokes: [
          { type: 'pencil', d: 'M 200 96 C 196 110, 194 120, 200 137 C 206 120, 204 110, 200 96 Z' },
          { type: 'pencil', d: 'M 174 100 C 179 114, 185 125, 191 135 C 181 127, 172 117, 166 105 Z' },
          { type: 'pencil', d: 'M 226 100 C 221 114, 215 125, 209 135 C 219 127, 228 117, 234 105 Z' },
          { type: 'pencil', d: 'M 142 124 C 154 126, 166 131, 175 139 C 162 135, 149 133, 138 133 Z' },
          { type: 'pencil', d: 'M 258 124 C 246 126, 234 131, 225 139 C 238 135, 251 133, 262 133 Z' },
          { type: 'pencil', d: 'M 127 159 C 138 164, 146 169, 153 176 C 142 174, 133 170, 123 165 Z' },
          { type: 'pencil', d: 'M 122 182 C 134 185, 145 189, 155 194 C 143 193, 132 191, 120 189 Z' },
          { type: 'pencil', d: 'M 273 159 C 262 164, 254 169, 247 176 C 258 174, 267 170, 277 165 Z' },
          { type: 'pencil', d: 'M 278 182 C 266 185, 255 189, 245 194 C 257 193, 268 191, 280 189 Z' }
        ]
      },
      {
        title: 'Collo possente, trapezi e torace da lottatore',
        instruction: 'Traccia i lati robusti del collo, i muscoli a "V" (sternocleidomastoidei), i trapezi spessi e le linee essenziali di clavicole e pettorali.',
        tip: 'Pochi segni anatomici netti sul petto bastano a suggerire massa muscolare senza appesantire il disegno.',
        strokes: [
          { type: 'pencil', d: 'M 157 248 C 159 268, 155 284, 144 297' },
          { type: 'pencil', d: 'M 243 248 C 241 268, 245 284, 256 297' },
          { type: 'pencil', d: 'M 167 262 C 176 280, 185 292, 194 302' },
          { type: 'pencil', d: 'M 233 262 C 224 280, 215 292, 206 302' },
          { type: 'pencil', d: 'M 155 276 C 142 282, 128 288, 114 294' },
          { type: 'pencil', d: 'M 245 276 C 258 282, 272 288, 286 294' },
          { type: 'pencil', d: 'M 200 326 L 200 374' },
          { type: 'pencil', d: 'M 134 358 C 160 369, 184 369, 200 362' },
          { type: 'pencil', d: 'M 266 358 C 240 369, 216 369, 200 362' },
          { type: 'pencil', d: 'M 144 334 C 164 332, 180 334, 192 340' },
          { type: 'pencil', d: 'M 256 334 C 236 332, 220 334, 208 340' }
        ]
      },
      {
        title: 'L’iconico mantello con colletto rialzato e fermaglio',
        instruction: 'Disegna l’ampio colletto rigido che si slancia dietro la testa e le spalle, il fermaglio rotondo alla gola, le spalle drappeggiate del mantello e le pieghe principali del tessuto.',
        tip: 'Aggiungere il doppio bordo lungo l’esterno del colletto dà subito rigidità e spessore da costume da ring.',
        strokes: [
          { type: 'pencil', d: 'M 106 296 C 84 268, 72 234, 76 196 C 98 209, 124 228, 158 250' },
          { type: 'pencil', d: 'M 294 296 C 316 268, 328 234, 324 196 C 302 209, 276 228, 242 250' },
          { type: 'pencil', d: 'M 85 210 C 86 240, 96 268, 116 294' },
          { type: 'pencil', d: 'M 315 210 C 314 240, 304 268, 284 294' },
          { type: 'pencil', d: 'M 190 311 A 10 10 0 1 0 210 311 A 10 10 0 1 0 190 311 Z' },
          { type: 'pencil', d: 'M 195 311 A 5 5 0 1 0 205 311 A 5 5 0 1 0 195 311 Z' },
          { type: 'pencil', d: 'M 190 307 C 158 300, 126 294, 96 296 C 66 312, 46 340, 34 376' },
          { type: 'pencil', d: 'M 210 307 C 242 300, 274 294, 304 296 C 334 312, 354 340, 366 376' },
          { type: 'pencil', d: 'M 191 317 C 152 324, 120 344, 102 376' },
          { type: 'pencil', d: 'M 209 317 C 248 324, 280 344, 298 376' },
          { type: 'pencil', d: 'M 122 304 C 94 322, 74 348, 62 376' },
          { type: 'pencil', d: 'M 278 304 C 306 322, 326 348, 338 376' }
        ]
      },
      {
        title: 'Chiaroscuro anni ’70: riempimento strisce e ombre drammatiche',
        instruction: 'Riempi con tratteggio deciso le strisce della maschera, il naso e il fondo della bocca; poi aggiungi l’ombra netta del mento sul collo, le ombre nell’interno del colletto, sul mantello e sotto i pettorali.',
        tip: 'Su carta puoi ripassare le strisce nere della tigre con una matita morbida (2B o 4B) o un pennarello fine: il contrasto grafico farà esplodere il disegno.',
        strokes: [
          { type: 'shading', d: 'M 197 106 L 203 106' },
          { type: 'shading', d: 'M 196 114 L 204 114' },
          { type: 'shading', d: 'M 197 122 L 203 122' },
          { type: 'shading', d: 'M 199 130 L 201 130' },
          { type: 'shading', d: 'M 171 107 L 185 127' },
          { type: 'shading', d: 'M 175 104 L 187 123' },
          { type: 'shading', d: 'M 229 107 L 215 127' },
          { type: 'shading', d: 'M 225 104 L 213 123' },
          { type: 'shading', d: 'M 142 128 L 166 135' },
          { type: 'shading', d: 'M 146 131 L 169 137' },
          { type: 'shading', d: 'M 258 128 L 234 135' },
          { type: 'shading', d: 'M 254 131 L 231 137' },
          { type: 'shading', d: 'M 128 164 L 147 172' },
          { type: 'shading', d: 'M 126 186 L 149 191' },
          { type: 'shading', d: 'M 272 164 L 253 172' },
          { type: 'shading', d: 'M 274 186 L 251 191' },
          { type: 'shading', d: 'M 188 193 L 212 193' },
          { type: 'shading', d: 'M 192 199 L 208 199' },
          { type: 'shading', d: 'M 177 226 L 223 226' },
          { type: 'shading', d: 'M 183 229 L 217 229' },
          { type: 'shading', d: 'M 164 261 L 236 261' },
          { type: 'shading', d: 'M 168 268 L 232 268' },
          { type: 'shading', d: 'M 173 275 L 227 275' },
          { type: 'shading', d: 'M 180 282 L 220 282' },
          { type: 'shading', d: 'M 187 289 L 213 289' },
          { type: 'shading', d: 'M 92 220 L 122 240' },
          { type: 'shading', d: 'M 94 234 L 130 256' },
          { type: 'shading', d: 'M 100 250 L 134 272' },
          { type: 'shading', d: 'M 108 266 L 130 282' },
          { type: 'shading', d: 'M 308 220 L 278 240' },
          { type: 'shading', d: 'M 306 234 L 270 256' },
          { type: 'shading', d: 'M 300 250 L 266 272' },
          { type: 'shading', d: 'M 292 266 L 270 282' },
          { type: 'shading', d: 'M 82 324 L 60 362' },
          { type: 'shading', d: 'M 94 328 L 72 368' },
          { type: 'shading', d: 'M 108 334 L 86 372' },
          { type: 'shading', d: 'M 318 324 L 340 362' },
          { type: 'shading', d: 'M 306 328 L 328 368' },
          { type: 'shading', d: 'M 292 334 L 314 372' },
          { type: 'shading', d: 'M 148 364 L 164 373' },
          { type: 'shading', d: 'M 168 366 L 184 374' },
          { type: 'shading', d: 'M 252 364 L 236 373' },
          { type: 'shading', d: 'M 232 366 L 216 374' }
        ]
      }
    ]
  }
];
