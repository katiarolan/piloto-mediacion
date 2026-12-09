// Estímulos del estudio piloto para el móvil (versión en español)
// Fuente: Anexo II del proyecto (banco de 75 ítems). «formulacion» es la versión en primera persona que se muestra
// en la burbuja de la persona participante (Anexo VII); «formulacion_original» es la del Anexo II.
// Cuando el panel seleccione los 60 ítems, basta con dejar en esta lista solo esos ítems.
const ESTIMULOS = [
 {
  "item": 1,
  "contexto": "Llevas tres años con tu pareja. Últimamente sientes que no te escucha. Habíais quedado para cenar y celebrar tu ascenso.",
  "formulacion_original": "El otro día, te dio plantón en la cena de tu ascenso sin avisar.",
  "formulacion": "El otro día, mi pareja me dio plantón en la cena de mi ascenso sin avisar.",
  "objetiva": "Es decir, el otro día tu pareja no acudió a la cena de tu ascenso que teníais prevista.",
  "emocional": "Es decir, te decepcionó que no viniera porque te importa que tu pareja te tenga en cuenta.",
  "repeticion": "Es decir, el otro día tu pareja te dio plantón en la cena de tu ascenso sin avisar."
 },
 {
  "item": 2,
  "contexto": "Compartes piso con tu pareja desde hace un año. Te molesta que las tareas no estén repartidas. Siempre acabas limpiando tú.",
  "formulacion_original": "El otro día, se desentendió por completo de la limpieza.",
  "formulacion": "El otro día, mi pareja se desentendió por completo de la limpieza.",
  "objetiva": "Es decir, el otro día tu pareja no participó en la limpieza de la casa.",
  "emocional": "Es decir, te molestó lo de la limpieza porque te importa cuidar la casa.",
  "repeticion": "Es decir, el otro día tu pareja se desentendió por completo de la limpieza."
 },
 {
  "item": 3,
  "contexto": "Tu pareja y tú estabais ahorrando para un viaje. Teníais una cuenta común para ese dinero. Llevabais meses sin daros caprichos.",
  "formulacion_original": "El otro día, despilfarró parte de los ahorros en una consola.",
  "formulacion": "El otro día, mi pareja despilfarró parte de los ahorros en una consola.",
  "objetiva": "Es decir, el otro día tu pareja utilizó parte de los ahorros para comprar una consola.",
  "emocional": "Es decir, te indignó que gastara los ahorros porque te importa crear un proyecto en común.",
  "repeticion": "Es decir, el otro día tu pareja despilfarró parte de los ahorros en una consola."
 },
 {
  "item": 4,
  "contexto": "Tu familia organizó una comida para conocer a tu pareja. Te hacía mucha ilusión ese día. Les habías hablado muy bien de tu pareja.",
  "formulacion_original": "El otro día, en esa comida, menospreció a tu familia.",
  "formulacion": "El otro día, en esa comida, mi pareja menospreció a mi familia.",
  "objetiva": "Es decir, en esa comida tu pareja hizo comentarios negativos sobre tu familia.",
  "emocional": "Es decir, te hirió lo que dijo porque tu familia es importante para ti.",
  "repeticion": "Es decir, el otro día, en esa comida, tu pareja menospreció a tu familia."
 },
 {
  "item": 5,
  "contexto": "Tu pareja y tú teníais planes para el fin de semana desde hacía semanas. Te habías cogido el viernes libre. Era vuestra primera escapada en meses.",
  "formulacion_original": "El otro día, canceló la escapada en el último momento.",
  "formulacion": "El otro día, mi pareja canceló la escapada en el último momento.",
  "objetiva": "Es decir, el otro día tu pareja anuló la escapada el mismo día de salir.",
  "emocional": "Es decir, te decepcionó que la cancelara porque te importa pasar tiempo en pareja.",
  "repeticion": "Es decir, el otro día tu pareja canceló la escapada en el último momento."
 },
 {
  "item": 6,
  "contexto": "Llevas tiempo con problemas en tu trabajo y se lo has contado a tu pareja. Para ti es un tema delicado. No se lo habías contado a nadie más.",
  "formulacion_original": "El otro día, aireó tus problemas laborales delante de sus amigos.",
  "formulacion": "El otro día, mi pareja aireó mis problemas laborales delante de sus amigos.",
  "objetiva": "Es decir, el otro día tu pareja conversó sobre tus problemas laborales con sus amigos.",
  "emocional": "Es decir, te avergonzó que lo contara porque para ti es clave la confianza en la pareja.",
  "repeticion": "Es decir, el otro día tu pareja aireó tus problemas laborales delante de sus amigos."
 },
 {
  "item": 7,
  "contexto": "Tu pareja y tú discutís a menudo por el móvil. Te molesta que lo use cuando estáis hablando. Querías contarle algo importante.",
  "formulacion_original": "El otro día, te ignoró mirando el móvil toda la cena.",
  "formulacion": "El otro día, mi pareja me ignoró mirando el móvil toda la cena.",
  "objetiva": "Es decir, el otro día tu pareja estuvo mirando el móvil durante la cena.",
  "emocional": "Es decir, te decepcionó no poder contárselo porque te importa que tu pareja te escuche.",
  "repeticion": "Es decir, el otro día tu pareja te ignoró mirando el móvil toda la cena."
 },
 {
  "item": 8,
  "contexto": "Era vuestro aniversario. Habías preparado una sorpresa con mucho cariño. Llevabas semanas organizándola.",
  "formulacion_original": "El otro día, se olvidó del aniversario y llegó tardísimo.",
  "formulacion": "El otro día, mi pareja se olvidó del aniversario y llegó tardísimo.",
  "objetiva": "Es decir, el otro día tu pareja no recordó el aniversario y llegó tarde a casa.",
  "emocional": "Es decir, te dolió lo del aniversario porque te importa que tu pareja también lo valore.",
  "repeticion": "Es decir, el otro día tu pareja se olvidó del aniversario y llegó tardísimo."
 },
 {
  "item": 9,
  "contexto": "Tu pareja y tú tenéis un perro desde hace dos años. Acordasteis turnaros para sacarlo. Esta semana te tocaba descansar.",
  "formulacion_original": "El otro día, se escaqueó de su turno y te lo endosó a ti.",
  "formulacion": "El otro día, mi pareja se escaqueó de su turno y me lo endosó a mí.",
  "objetiva": "Es decir, el otro día tu pareja no sacó al perro en su turno y fuiste tú.",
  "emocional": "Es decir, te enfadó lo del turno porque te importa que hagáis las cosas a medias.",
  "repeticion": "Es decir, el otro día tu pareja se escaqueó de su turno y te lo endosó a ti."
 },
 {
  "item": 10,
  "contexto": "Tienes un examen importante esta semana. Le pediste a tu pareja que no hubiera ruido en casa. Necesitabas concentrarte.",
  "formulacion_original": "El otro día, montó una fiesta en casa la noche antes de tu examen.",
  "formulacion": "El otro día, mi pareja montó una fiesta en casa la noche antes de mi examen.",
  "objetiva": "Es decir, el otro día tu pareja invitó a personas a casa antes de tu examen.",
  "emocional": "Es decir, te agobió lo de la fiesta porque te importa su apoyo en tus estudios.",
  "repeticion": "Es decir, el otro día tu pareja montó una fiesta en casa la noche antes de tu examen."
 },
 {
  "item": 11,
  "contexto": "Tu pareja te prometió que dejaría de llegar tarde. Siempre te toca esperar. Habíais quedado con tus amigos.",
  "formulacion_original": "El otro día, te hizo esperar una hora sin dar explicaciones.",
  "formulacion": "El otro día, mi pareja me hizo esperar una hora sin dar explicaciones.",
  "objetiva": "Es decir, el otro día tu pareja llegó una hora tarde a la cita que teníais.",
  "emocional": "Es decir, te molestó la espera porque te importa que respete tu tiempo.",
  "repeticion": "Es decir, el otro día tu pareja te hizo esperar una hora sin dar explicaciones."
 },
 {
  "item": 12,
  "contexto": "Le contaste a tu pareja que querías cambiar de carrera. Era una decisión muy pensada. Esperabas su apoyo.",
  "formulacion_original": "El otro día, se burló de tu decisión delante de tu hermana.",
  "formulacion": "El otro día, mi pareja se burló de mi decisión delante de mi hermana.",
  "objetiva": "Es decir, el otro día tu pareja hizo bromas sobre tu decisión delante de tu hermana.",
  "emocional": "Es decir, te ofendió lo de las bromas porque te importa que tu pareja valore tus decisiones.",
  "repeticion": "Es decir, el otro día tu pareja se burló de tu decisión delante de tu hermana."
 },
 {
  "item": 13,
  "contexto": "Tu pareja y tú compartís coche. Habíais acordado avisaros antes de usarlo. Tenías una entrevista de trabajo.",
  "formulacion_original": "El otro día, se llevó el coche sin avisarte y perdiste la entrevista.",
  "formulacion": "El otro día, mi pareja se llevó el coche sin avisarme y perdí la entrevista.",
  "objetiva": "Es decir, el otro día tu pareja utilizó el coche sin avisarte y no llegaste a la entrevista.",
  "emocional": "Es decir, te frustró lo del coche porque esa entrevista era importante para tu futuro.",
  "repeticion": "Es decir, el otro día tu pareja se llevó el coche sin avisarte y perdiste la entrevista."
 },
 {
  "item": 14,
  "contexto": "Tus amigos son muy importantes para ti. Habías organizado una cena para presentárselos a tu pareja. Te costó mucho cuadrar las fechas.",
  "formulacion_original": "El otro día, plantó a tus amigos en la cena a última hora.",
  "formulacion": "El otro día, mi pareja plantó a mis amigos en la cena a última hora.",
  "objetiva": "Es decir, el otro día tu pareja no acudió a la cena que tenías con tus amigos.",
  "emocional": "Es decir, te decepcionó que no fuera porque te importa dar ese paso en la relación.",
  "repeticion": "Es decir, el otro día tu pareja plantó a tus amigos en la cena a última hora."
 },
 {
  "item": 15,
  "contexto": "Tu pareja y tú discutisteis por un tema de dinero. Querías hablarlo con calma. Le llamaste para intentar arreglarlo.",
  "formulacion_original": "El otro día, te colgó el teléfono a mitad de la conversación.",
  "formulacion": "El otro día, mi pareja me colgó el teléfono a mitad de la conversación.",
  "objetiva": "Es decir, el otro día tu pareja finalizó la llamada antes de acabar la conversación.",
  "emocional": "Es decir, te sentó mal que colgara porque necesitas poder hablar las cosas a fondo.",
  "repeticion": "Es decir, el otro día tu pareja te colgó el teléfono a mitad de la conversación."
 },
 {
  "item": 16,
  "contexto": "Llevas meses preparando una oposición. Tu pareja sabe lo importante que es para ti. Aprobaste el primer examen.",
  "formulacion_original": "El otro día, menospreció tu aprobado delante de sus padres.",
  "formulacion": "El otro día, mi pareja menospreció mi aprobado delante de sus padres.",
  "objetiva": "Es decir, el otro día tu pareja restó importancia a tu aprobado delante de sus padres.",
  "emocional": "Es decir, te decepcionó su comentario porque te importa que celebre tus logros.",
  "repeticion": "Es decir, el otro día tu pareja menospreció tu aprobado delante de sus padres."
 },
 {
  "item": 17,
  "contexto": "La familia de tu pareja viene a menudo a casa. Te gustaría tener más tiempo a solas. Lo hablasteis hace poco.",
  "formulacion_original": "El otro día, invitó a su familia a pasar el fin de semana sin consultarte.",
  "formulacion": "El otro día, mi pareja invitó a su familia a pasar el fin de semana sin consultarme.",
  "objetiva": "Es decir, el otro día tu pareja organizó una visita de su familia sin hablarlo antes contigo.",
  "emocional": "Es decir, te molestó no participar porque te importa que vuestro hogar sea de los dos.",
  "repeticion": "Es decir, el otro día tu pareja invitó a su familia a pasar el fin de semana sin consultarte."
 },
 {
  "item": 18,
  "contexto": "Celebrabas tu cumpleaños con tus amigos y tu pareja. Estabas pasándolo muy bien. Hacía tiempo que no salíais.",
  "formulacion_original": "El otro día, te montó una escena delante de todo el mundo en tu cumpleaños.",
  "formulacion": "El otro día, mi pareja me montó una escena delante de todo el mundo en mi cumpleaños.",
  "objetiva": "Es decir, el otro día tu pareja discutió contigo delante de todo el mundo en tu cumpleaños.",
  "emocional": "Es decir, te avergonzó la discusión porque te importa que cuidéis la relación delante de los demás.",
  "repeticion": "Es decir, el otro día tu pareja te montó una escena delante de todo el mundo en tu cumpleaños."
 },
 {
  "item": 19,
  "contexto": "Le habías pedido a tu pareja que recogiera un paquete importante. Era el regalo para tu madre. Solo tenía que pasar por correos.",
  "formulacion_original": "El otro día, pasó de recoger el paquete y lo devolvieron.",
  "formulacion": "El otro día, mi pareja pasó de recoger el paquete y lo devolvieron.",
  "objetiva": "Es decir, el otro día tu pareja no recogió el paquete y lo devolvieron.",
  "emocional": "Es decir, te decepcionó lo del paquete porque te importa contar con tu pareja.",
  "repeticion": "Es decir, el otro día tu pareja pasó de recoger el paquete y lo devolvieron."
 },
 {
  "item": 20,
  "contexto": "Tu pareja y tú estáis buscando piso. Es una decisión que os afecta por igual. Habíais quedado en verlo en común.",
  "formulacion_original": "El otro día, fue a ver un piso a tus espaldas.",
  "formulacion": "El otro día, mi pareja fue a ver un piso a mis espaldas.",
  "objetiva": "Es decir, el otro día tu pareja fue a ver un piso sin contar contigo.",
  "emocional": "Es decir, te molestó que fuera sin ti porque te importa decidir juntos.",
  "repeticion": "Es decir, el otro día tu pareja fue a ver un piso a tus espaldas."
 },
 {
  "item": 21,
  "contexto": "Tu pareja sabe que te cuesta hablar en público. Tenías que dar un discurso en la boda de tu hermano. Le pediste que te ayudara a prepararlo.",
  "formulacion_original": "El otro día, se rio de tu discurso mientras ensayabas.",
  "formulacion": "El otro día, mi pareja se rio de mi discurso mientras yo ensayaba.",
  "objetiva": "Es decir, el otro día tu pareja interrumpió con risas tu ensayo del discurso.",
  "emocional": "Es decir, te sentó mal que se riera porque te importa sentir su apoyo.",
  "repeticion": "Es decir, el otro día tu pareja se rio de tu discurso mientras ensayabas."
 },
 {
  "item": 22,
  "contexto": "Tu pareja y tú acordasteis no hablar de trabajo los fines de semana. Era un acuerdo importante para descansar. El domingo ibais a pasar el día en el campo.",
  "formulacion_original": "El otro día, se pasó el domingo entero contestando correos del trabajo.",
  "formulacion": "El otro día, mi pareja se pasó el domingo entero contestando correos del trabajo.",
  "objetiva": "Es decir, el otro día tu pareja estuvo todo el domingo contestando correos del trabajo.",
  "emocional": "Es decir, te frustró lo del domingo porque te importa el tiempo que pasáis en pareja.",
  "repeticion": "Es decir, el otro día tu pareja se pasó el domingo entero contestando correos del trabajo."
 },
 {
  "item": 23,
  "contexto": "Le prestaste a tu pareja tu portátil. Tenías ahí todo tu trabajo de fin de grado. Le pediste que tuviera mucho cuidado.",
  "formulacion_original": "El otro día, te rompió el portátil y lo ocultó.",
  "formulacion": "El otro día, mi pareja me rompió el portátil y lo ocultó.",
  "objetiva": "Es decir, el otro día tu pareja estropeó tu portátil y no te dijo nada.",
  "emocional": "Es decir, te enfadó no saberlo porque te importa la sinceridad en pareja.",
  "repeticion": "Es decir, el otro día tu pareja te rompió el portátil y lo ocultó."
 },
 {
  "item": 24,
  "contexto": "Tu pareja y tú queríais adoptar un gato siamés. Lo habíais hablado muchas veces. Era una decisión compartida.",
  "formulacion_original": "El otro día, descartó la adopción sin contar contigo.",
  "formulacion": "El otro día, mi pareja descartó la adopción sin contar conmigo.",
  "objetiva": "Es decir, el otro día tu pareja decidió no adoptar el gato sin consultarlo contigo.",
  "emocional": "Es decir, te dolió no decidirlo en común porque te importa decidir en pareja.",
  "repeticion": "Es decir, el otro día tu pareja descartó la adopción sin contar contigo."
 },
 {
  "item": 25,
  "contexto": "Tu pareja sabía que estabas pasando una mala semana. Le pediste que te llamara al salir del trabajo. Necesitabas desahogarte.",
  "formulacion_original": "El otro día, te dejó sin respuesta a tus mensajes toda la tarde.",
  "formulacion": "El otro día, mi pareja me dejó sin respuesta a mis mensajes toda la tarde.",
  "objetiva": "Es decir, el otro día tu pareja no te llamó ni respondió tus mensajes por la tarde.",
  "emocional": "Es decir, te preocupó no saber de tu pareja porque te importa sentir su apoyo si lo pides.",
  "repeticion": "Es decir, el otro día tu pareja te dejó sin respuesta a tus mensajes toda la tarde."
 },
 {
  "item": 26,
  "contexto": "Te encanta cocinar para tu pareja. Habías preparado su plato favorito. Te llevó toda la tarde.",
  "formulacion_original": "El otro día, despreció la cena y pidió comida a domicilio.",
  "formulacion": "El otro día, mi pareja despreció la cena y pidió comida a domicilio.",
  "objetiva": "Es decir, el otro día tu pareja no probó la cena y pidió comida a domicilio.",
  "emocional": "Es decir, te sentó mal lo de la cena porque te importa que valore lo que preparas.",
  "repeticion": "Es decir, el otro día tu pareja despreció la cena y pidió comida a domicilio."
 },
 {
  "item": 27,
  "contexto": "Tu pareja y tú estabais viendo una serie en común. Habíais acordado verla siempre a la vez. Te quedaban solo dos capítulos.",
  "formulacion_original": "El otro día, vio el final de la serie sin ti y te lo destripó.",
  "formulacion": "El otro día, mi pareja vio el final de la serie sin mí y me lo destripó.",
  "objetiva": "Es decir, el otro día tu pareja vio el desenlace de la serie y te contó lo que sucedía.",
  "emocional": "Es decir, te fastidió lo del final de la serie porque tu pareja no cumplió su promesa.",
  "repeticion": "Es decir, el otro día tu pareja vio el final de la serie sin ti y te lo destripó."
 },
 {
  "item": 28,
  "contexto": "Le contaste a tu pareja que tus padres se están separando. Es un tema que te afecta mucho. Le pediste discreción.",
  "formulacion_original": "El otro día, divulgó lo de tus padres en un grupo de amigos.",
  "formulacion": "El otro día, mi pareja divulgó lo de mis padres en un grupo de amigos.",
  "objetiva": "Es decir, el otro día tu pareja conversó sobre tus padres con un grupo de amigos.",
  "emocional": "Es decir, te ofendió que lo contara porque te importa que se cuide a tu familia.",
  "repeticion": "Es decir, el otro día tu pareja divulgó lo de tus padres en un grupo de amigos."
 },
 {
  "item": 29,
  "contexto": "Tu pareja y tú ibais a ir a un concierto. Compraste las entradas hace meses. Era tu grupo favorito.",
  "formulacion_original": "El otro día, vendió su entrada del concierto sin decírtelo.",
  "formulacion": "El otro día, mi pareja vendió su entrada del concierto sin decírmelo.",
  "objetiva": "Es decir, el otro día tu pareja vendió su entrada del concierto sin consultarlo contigo.",
  "emocional": "Es decir, te decepcionó lo de la entrada porque te importaba ir a ese concierto.",
  "repeticion": "Es decir, el otro día tu pareja vendió su entrada del concierto sin decírtelo."
 },
 {
  "item": 30,
  "contexto": "Tu pareja conduce cuando vais de viaje. Le has pedido muchas veces que vaya más despacio. Te genera mucha ansiedad.",
  "formulacion_original": "El otro día, condujo a toda velocidad ignorando tus peticiones.",
  "formulacion": "El otro día, mi pareja condujo a toda velocidad ignorando mis peticiones.",
  "objetiva": "Es decir, el otro día tu pareja condujo rápido aunque le pediste que fuera despacio.",
  "emocional": "Es decir, te molestó que ignorase tu petición porque te importa que respete lo que le pides.",
  "repeticion": "Es decir, el otro día tu pareja condujo a toda velocidad ignorando tus peticiones."
 },
 {
  "item": 31,
  "contexto": "Llevabas semanas pidiéndole a tu pareja que arreglara el grifo. Te había dicho que se encargaba. La cocina se inundó.",
  "formulacion_original": "El otro día, te echó a ti la culpa de la inundación.",
  "formulacion": "El otro día, mi pareja me echó a mí la culpa de la inundación.",
  "objetiva": "Es decir, el otro día tu pareja dijo que la inundación había sido culpa tuya.",
  "emocional": "Es decir, te sentó mal que te culpara porque te importa afrontarlo en pareja.",
  "repeticion": "Es decir, el otro día tu pareja te echó a ti la culpa de la inundación."
 },
 {
  "item": 32,
  "contexto": "Este año os tocaba pasar la Navidad con tu familia. Tus padres lo tenían todo preparado. Lo habíais acordado en verano.",
  "formulacion_original": "El otro día, se negó en redondo a ir a casa de tus padres.",
  "formulacion": "El otro día, mi pareja se negó en redondo a ir a casa de mis padres.",
  "objetiva": "Es decir, el otro día tu pareja dijo que no iría contigo a casa de tus padres.",
  "emocional": "Es decir, te entristeció su negativa porque te importa que tu pareja vea a tu familia.",
  "repeticion": "Es decir, el otro día tu pareja se negó en redondo a ir a casa de tus padres."
 },
 {
  "item": 33,
  "contexto": "Tu pareja sabe que te importa tu imagen en redes. Le pediste que no subiera fotos tuyas sin preguntarte. Lo hablasteis varias veces.",
  "formulacion_original": "El otro día, colgó una foto tuya ridícula en sus redes.",
  "formulacion": "El otro día, mi pareja colgó una foto mía ridícula en sus redes.",
  "objetiva": "Es decir, el otro día tu pareja publicó una foto tuya en sus redes sin preguntarte.",
  "emocional": "Es decir, te avergonzó lo de la foto porque te importa decidir sobre tu imagen.",
  "repeticion": "Es decir, el otro día tu pareja colgó una foto tuya ridícula en sus redes."
 },
 {
  "item": 34,
  "contexto": "Tenías fiebre y estabas en casa. Le pediste a tu pareja que te comprara medicinas. Te dijo que no tardaría.",
  "formulacion_original": "El otro día, se olvidó de ti y se quedó de cañas con sus amigos.",
  "formulacion": "El otro día, mi pareja se olvidó de mí y se quedó de cañas con sus amigos.",
  "objetiva": "Es decir, el otro día tu pareja se quedó con sus amigos y no trajo las medicinas.",
  "emocional": "Es decir, te dolió lo de las medicinas porque te importa que te cuide si estás mal.",
  "repeticion": "Es decir, el otro día tu pareja se olvidó de ti y se quedó de cañas con sus amigos."
 },
 {
  "item": 35,
  "contexto": "Tu pareja te pidió ayuda con su trabajo final. Le dedicaste varios fines de semana. Lo presentó ante el tribunal.",
  "formulacion_original": "El otro día, se atribuyó todo el mérito delante de sus compañeros.",
  "formulacion": "El otro día, mi pareja se atribuyó todo el mérito delante de sus compañeros.",
  "objetiva": "Es decir, el otro día tu pareja no mencionó tu ayuda delante de sus compañeros.",
  "emocional": "Es decir, te frustró que no te mencionara porque te importa que se vea tu esfuerzo.",
  "repeticion": "Es decir, el otro día tu pareja se atribuyó todo el mérito delante de sus compañeros."
 },
 {
  "item": 36,
  "contexto": "Tu pareja y tú discutisteis el fin de semana. Querías arreglarlo cuanto antes. Le escribiste para hablar.",
  "formulacion_original": "El otro día, te bloqueó en el móvil durante dos días.",
  "formulacion": "El otro día, mi pareja me bloqueó en el móvil durante dos días.",
  "objetiva": "Es decir, el otro día tu pareja dejó de contestarte durante dos días.",
  "emocional": "Es decir, te dolió el silencio porque te importa resolver juntos los problemas.",
  "repeticion": "Es decir, el otro día tu pareja te bloqueó en el móvil durante dos días."
 },
 {
  "item": 37,
  "contexto": "Una persona muy cercana a ti se casaba. Tu pareja estaba invitada contigo. Era un día muy especial para ti.",
  "formulacion_original": "El otro día, se emborrachó en la boda y te dejó en ridículo.",
  "formulacion": "El otro día, mi pareja se emborrachó en la boda y me dejó en ridículo.",
  "objetiva": "Es decir, el otro día tu pareja bebió demasiado durante la boda y llamó la atención.",
  "emocional": "Es decir, te avergonzó lo de la boda porque ese día era especial para ti y te importaba.",
  "repeticion": "Es decir, el otro día tu pareja se emborrachó en la boda y te dejó en ridículo."
 },
 {
  "item": 38,
  "contexto": "Te habían ofrecido un trabajo en otra ciudad. Querías decidirlo con tu pareja. Le pediste tiempo para pensarlo con calma.",
  "formulacion_original": "El otro día, zanjó la conversación sobre el trabajo diciendo que era una tontería.",
  "formulacion": "El otro día, mi pareja zanjó la conversación sobre el trabajo diciendo que era una tontería.",
  "objetiva": "Es decir, el otro día tu pareja finalizó la conversación sobre el trabajo diciendo que no tenía sentido.",
  "emocional": "Es decir, te frustró que cerrara la conversación porque te importa que esa decisión sea de los dos.",
  "repeticion": "Es decir, el otro día tu pareja zanjó la conversación sobre el trabajo diciendo que era una tontería."
 },
 {
  "item": 39,
  "contexto": "Tu pareja y tú os turnáis para hacer la compra. Esta semana le tocaba a tu pareja. La nevera llevaba días vacía.",
  "formulacion_original": "El otro día, volvió a ignorar la compra y no quedaba nada para cenar.",
  "formulacion": "El otro día, mi pareja volvió a ignorar la compra y no quedaba nada para cenar.",
  "objetiva": "Es decir, el otro día tu pareja no hizo la compra y no había nada para cenar.",
  "emocional": "Es decir, te enfadó lo de la compra porque te importa repartir las tareas de la casa.",
  "repeticion": "Es decir, el otro día tu pareja volvió a ignorar la compra y no quedaba nada para cenar."
 },
 {
  "item": 40,
  "contexto": "Te cuesta relacionarte con la familia de tu pareja. Le pediste que te ayudara a encajar. Fuisteis a casa de sus padres.",
  "formulacion_original": "El otro día, te abandonó toda la tarde con su familia y se fue al sofá.",
  "formulacion": "El otro día, mi pareja me abandonó toda la tarde con su familia y se fue al sofá.",
  "objetiva": "Es decir, el otro día tu pareja pasó la tarde en el sofá mientras te quedabas con su familia.",
  "emocional": "Es decir, te molestó quedarte sin su compañía porque te importa que tu pareja esté a tu lado.",
  "repeticion": "Es decir, el otro día tu pareja te abandonó toda la tarde con su familia y se fue al sofá."
 },
 {
  "item": 41,
  "contexto": "Tu pareja y tú compartís las facturas de casa. Este mes le tocaba pagar la luz. Te había asegurado que lo haría.",
  "formulacion_original": "El otro día, dejó sin pagar la factura y os cortaron la luz.",
  "formulacion": "El otro día, mi pareja dejó sin pagar la factura y nos cortaron la luz.",
  "objetiva": "Es decir, el otro día tu pareja no pagó la factura y os cortaron la luz.",
  "emocional": "Es decir, te agobió lo de la factura porque te importa repartir bien los gastos.",
  "repeticion": "Es decir, el otro día tu pareja dejó sin pagar la factura y os cortaron la luz."
 },
 {
  "item": 42,
  "contexto": "Te habías apuntado a clases de baile. Era algo que te hacía mucha ilusión. Le pediste a tu pareja que te acompañara a la primera.",
  "formulacion_original": "El otro día, ridiculizó tus clases de baile delante de sus amigos.",
  "formulacion": "El otro día, mi pareja ridiculizó mis clases de baile delante de sus amigos.",
  "objetiva": "Es decir, el otro día tu pareja hizo bromas sobre tus clases de baile con sus amigos.",
  "emocional": "Es decir, te hirió lo de las bromas porque tus clases de baile son importantes para ti.",
  "repeticion": "Es decir, el otro día tu pareja ridiculizó tus clases de baile delante de sus amigos."
 },
 {
  "item": 43,
  "contexto": "Tu pareja y tú habíais reservado una casa rural. Pagaste tú la señal. Quedasteis en que te devolvería su parte.",
  "formulacion_original": "El otro día, se negó a pagarte su parte de la reserva.",
  "formulacion": "El otro día, mi pareja se negó a pagarme su parte de la reserva.",
  "objetiva": "Es decir, el otro día tu pareja afirmó que no te pagaría su parte de la reserva.",
  "emocional": "Es decir, te enfadó lo de la reserva porque te importa cumplir lo que se acuerda.",
  "repeticion": "Es decir, el otro día tu pareja se negó a pagarte su parte de la reserva."
 },
 {
  "item": 44,
  "contexto": "Tu madre estaba en el hospital. Le pediste a tu pareja que te acompañara a visitarla. Te dijo que intentaría ir.",
  "formulacion_original": "El otro día, prefirió quedarse jugando a la consola y no apareció.",
  "formulacion": "El otro día, mi pareja prefirió quedarse jugando a la consola y no apareció.",
  "objetiva": "Es decir, el otro día tu pareja se quedó en casa jugando y no fue al hospital.",
  "emocional": "Es decir, te dolió que no fuera porque te importa tener su compañía en lo malo.",
  "repeticion": "Es decir, el otro día tu pareja prefirió quedarse jugando a la consola y no apareció."
 },
 {
  "item": 45,
  "contexto": "Tu pareja y tú queríais redecorar el salón. Habíais elegido los colores en común. Fuiste a comprar la pintura.",
  "formulacion_original": "El otro día, pintó el salón de otro color sin consultarte.",
  "formulacion": "El otro día, mi pareja pintó el salón de otro color sin consultarme.",
  "objetiva": "Es decir, el otro día tu pareja pintó el salón de otro color sin hablarlo contigo.",
  "emocional": "Es decir, te molestó lo del salón porque te importa que decidáis juntos sobre la casa.",
  "repeticion": "Es decir, el otro día tu pareja pintó el salón de otro color sin consultarte."
 },
 {
  "item": 46,
  "contexto": "Te cuesta concentrarte cuando la casa está desordenada. Lo has comentado muchas veces. Teníais visita el sábado.",
  "formulacion_original": "El otro día, dejó toda la casa patas arriba antes de la visita.",
  "formulacion": "El otro día, mi pareja dejó toda la casa patas arriba antes de la visita.",
  "objetiva": "Es decir, el otro día tu pareja dejó la casa desordenada antes de la visita.",
  "emocional": "Es decir, te agobió lo del desorden porque te importa recibir bien a las visitas.",
  "repeticion": "Es decir, el otro día tu pareja dejó toda la casa patas arriba antes de la visita."
 },
 {
  "item": 47,
  "contexto": "Le habías regalado a tu pareja un reloj muy especial. Había sido de tu abuelo. Le pediste que lo cuidara.",
  "formulacion_original": "El otro día, perdió el reloj y ni siquiera se disculpó.",
  "formulacion": "El otro día, mi pareja perdió el reloj y ni siquiera se disculpó.",
  "objetiva": "Es decir, el otro día tu pareja perdió el reloj y no pidió disculpas.",
  "emocional": "Es decir, te dolió lo del reloj porque ese recuerdo familiar te importa.",
  "repeticion": "Es decir, el otro día tu pareja perdió el reloj y ni siquiera se disculpó."
 },
 {
  "item": 48,
  "contexto": "Tu pareja y tú ibais a la boda de tu prima. Llevabas semanas organizando el viaje. Teníais los billetes de tren comprados.",
  "formulacion_original": "El otro día, se durmió y perdisteis el tren.",
  "formulacion": "El otro día, mi pareja se durmió y perdimos el tren.",
  "objetiva": "Es decir, el otro día tu pareja no se despertó y perdisteis el tren.",
  "emocional": "Es decir, te frustró perder el tren porque la boda de tu prima te importaba.",
  "repeticion": "Es decir, el otro día tu pareja se durmió y perdisteis el tren."
 },
 {
  "item": 49,
  "contexto": "Estás aprendiendo a conducir. Te cuesta mucho y te genera tensión. Tu pareja se ofreció a acompañarte a practicar.",
  "formulacion_original": "El otro día, se impacientó y te obligó a dejar de conducir a medio camino.",
  "formulacion": "El otro día, mi pareja se impacientó y me obligó a dejar de conducir a medio camino.",
  "objetiva": "Es decir, el otro día tu pareja te pidió que dejaras de conducir a medio camino.",
  "emocional": "Es decir, te sentó mal lo del coche porque te importa aprender con calma y con su apoyo.",
  "repeticion": "Es decir, el otro día tu pareja se impacientó y te obligó a dejar de conducir a medio camino."
 },
 {
  "item": 50,
  "contexto": "Tu pareja y tú hablasteis de cómo celebrar tu cumpleaños. Le dijiste que querías algo tranquilo. Te apetecía una cena a solas.",
  "formulacion_original": "El otro día, te organizó una fiesta multitudinaria sin preguntarte.",
  "formulacion": "El otro día, mi pareja me organizó una fiesta multitudinaria sin preguntarme.",
  "objetiva": "Es decir, el otro día tu pareja organizó una fiesta con mucha gente sin preguntarte.",
  "emocional": "Es decir, te agobió lo de la fiesta porque querías celebrarlo a tu manera.",
  "repeticion": "Es decir, el otro día tu pareja te organizó una fiesta multitudinaria sin preguntarte."
 },
 {
  "item": 51,
  "contexto": "Tu pareja te pidió dinero prestado para un imprevisto. Le dejaste una cantidad importante. Prometió devolvértelo ese mes.",
  "formulacion_original": "El otro día, te dio largas otra vez con el dinero.",
  "formulacion": "El otro día, mi pareja me dio largas otra vez con el dinero.",
  "objetiva": "Es decir, el otro día tu pareja te dijo que aún no podía devolverte el dinero.",
  "emocional": "Es decir, te preocupó lo del dinero porque necesitas poder confiar en su palabra.",
  "repeticion": "Es decir, el otro día tu pareja te dio largas otra vez con el dinero."
 },
 {
  "item": 52,
  "contexto": "Tu pareja y tú decidisteis tener un huerto en el balcón. Normalmente te encargas de regarlo tú. Te ibas fuera el fin de semana.",
  "formulacion_original": "El otro día, dejó que se secaran todas las plantas.",
  "formulacion": "El otro día, mi pareja dejó que se secaran todas las plantas.",
  "objetiva": "Es decir, el otro día tu pareja no regó las plantas y se secaron.",
  "emocional": "Es decir, te entristeció que no cuidara por ti las plantas que te importan.",
  "repeticion": "Es decir, el otro día tu pareja dejó que se secaran todas las plantas."
 },
 {
  "item": 53,
  "contexto": "Estás preparando una maratón. Llevas meses entrenando con mucha disciplina. Te costó mucho conseguir el dorsal.",
  "formulacion_original": "El otro día, se mofó de tu entrenamiento delante de tus amigos.",
  "formulacion": "El otro día, mi pareja se mofó de mi entrenamiento delante de mis amigos.",
  "objetiva": "Es decir, el otro día tu pareja hizo bromas sobre tu entrenamiento delante de tus amigos.",
  "emocional": "Es decir, te ofendió lo de las bromas porque tu entrenamiento es algo importante para ti.",
  "repeticion": "Es decir, el otro día tu pareja se mofó de tu entrenamiento delante de tus amigos."
 },
 {
  "item": 54,
  "contexto": "Tu pareja y tú queríais pasar las vacaciones en la playa. Lo habíais hablado durante meses. Ya habías pedido los días en el trabajo.",
  "formulacion_original": "El otro día, reservó un viaje a la montaña sin decirte nada.",
  "formulacion": "El otro día, mi pareja reservó un viaje a la montaña sin decirme nada.",
  "objetiva": "Es decir, el otro día tu pareja reservó un viaje a la montaña sin consultarlo contigo.",
  "emocional": "Es decir, te molestó lo del viaje porque te importa planear en común las vacaciones.",
  "repeticion": "Es decir, el otro día tu pareja reservó un viaje a la montaña sin decirte nada."
 },
 {
  "item": 55,
  "contexto": "Tu pareja trabaja desde casa. Tú también necesitas el despacho algunos días. Habíais hecho un calendario para compartirlo.",
  "formulacion_original": "El otro día, se adueñó del despacho el día que te tocaba.",
  "formulacion": "El otro día, mi pareja se adueñó del despacho el día que me tocaba.",
  "objetiva": "Es decir, el otro día tu pareja utilizó el despacho el día que te correspondía.",
  "emocional": "Es decir, te enfadó lo del despacho porque necesitas que se respete lo que acordáis.",
  "repeticion": "Es decir, el otro día tu pareja se adueñó del despacho el día que te tocaba."
 },
 {
  "item": 56,
  "contexto": "Tienes una mascota a la que adoras. Tu pareja se quedó a cargo mientras viajabas. Le dejaste instrucciones muy claras.",
  "formulacion_original": "El otro día, se olvidó de darle la medicación al gato.",
  "formulacion": "El otro día, mi pareja se olvidó de darle la medicación al gato.",
  "objetiva": "Es decir, el otro día tu pareja no le dio la medicación al gato como le indicaste.",
  "emocional": "Es decir, te preocupó la medicación porque la salud de tu gato es importante.",
  "repeticion": "Es decir, el otro día tu pareja se olvidó de darle la medicación al gato."
 },
 {
  "item": 57,
  "contexto": "Tu pareja conoce tu miedo a los perros grandes. Le pediste que no trajera a casa el perro de su hermano. Lo hablasteis con claridad.",
  "formulacion_original": "El otro día, trajo al perro a casa sin avisarte.",
  "formulacion": "El otro día, mi pareja trajo al perro a casa sin avisarme.",
  "objetiva": "Es decir, el otro día tu pareja trajo el perro de su hermano sin avisarte.",
  "emocional": "Es decir, te enfadó lo del perro porque te importa sentirte a salvo.",
  "repeticion": "Es decir, el otro día tu pareja trajo al perro a casa sin avisarte."
 },
 {
  "item": 58,
  "contexto": "Tu pareja y tú os ibais a mudar. Repartisteis las tareas de la mudanza. A ti te tocaba empaquetar la cocina.",
  "formulacion_original": "El otro día, tiró a la basura cosas tuyas sin preguntarte.",
  "formulacion": "El otro día, mi pareja tiró a la basura cosas mías sin preguntarme.",
  "objetiva": "Es decir, el otro día tu pareja tiró cosas tuyas durante la mudanza sin preguntarte.",
  "emocional": "Es decir, te indignó lo de tus cosas porque es tu derecho decidir sobre ellas.",
  "repeticion": "Es decir, el otro día tu pareja tiró a la basura cosas tuyas sin preguntarte."
 },
 {
  "item": 59,
  "contexto": "Tu pareja sabe que te cuesta pedir ayuda. Le contaste que el trabajo te estaba desbordando. Necesitabas que te escuchara.",
  "formulacion_original": "El otro día, cortó tu conversación para hablar de sus problemas.",
  "formulacion": "El otro día, mi pareja cortó mi conversación para hablar de sus problemas.",
  "objetiva": "Es decir, el otro día tu pareja cambió de tema para hablar de sus problemas.",
  "emocional": "Es decir, te sentó mal que cambiara de tema porque necesitas sentir que te escucha.",
  "repeticion": "Es decir, el otro día tu pareja cortó tu conversación para hablar de sus problemas."
 },
 {
  "item": 60,
  "contexto": "Celebrabais la Nochevieja con tu familia. Tu madre había cocinado durante días. Era una noche muy especial para ella.",
  "formulacion_original": "El otro día, se marchó antes de las campanadas sin despedirse.",
  "formulacion": "El otro día, mi pareja se marchó antes de las campanadas sin despedirse.",
  "objetiva": "Es decir, el otro día tu pareja se fue antes de medianoche y no se despidió.",
  "emocional": "Es decir, te entristeció que se fuera porque esa noche era importante para tu familia.",
  "repeticion": "Es decir, el otro día tu pareja se marchó antes de las campanadas sin despedirse."
 },
 {
  "item": 61,
  "contexto": "Tu pareja y tú habíais quedado en pintar la habitación el sábado. Compraste todo el material. Te levantaste temprano para empezar.",
  "formulacion_original": "El otro día, se escabulló toda la mañana y te tocó pintar.",
  "formulacion": "El otro día, mi pareja se escabulló toda la mañana y me tocó pintar.",
  "objetiva": "Es decir, el otro día tu pareja no estuvo esa mañana y pintaste la habitación sin ayuda.",
  "emocional": "Es decir, te molestó lo de la habitación porque te importa compartir las tareas.",
  "repeticion": "Es decir, el otro día tu pareja se escabulló toda la mañana y te tocó pintar."
 },
 {
  "item": 62,
  "contexto": "Era el cumpleaños de tu padre. Le recordaste a tu pareja que lo llamara. A tu padre le hacía mucha ilusión.",
  "formulacion_original": "El otro día, ignoró por completo el cumpleaños de tu padre.",
  "formulacion": "El otro día, mi pareja ignoró por completo el cumpleaños de mi padre.",
  "objetiva": "Es decir, el otro día tu pareja no felicitó a tu padre por su cumpleaños.",
  "emocional": "Es decir, te dolió lo del cumpleaños porque te importa que tenga presente a tu padre.",
  "repeticion": "Es decir, el otro día tu pareja ignoró por completo el cumpleaños de tu padre."
 },
 {
  "item": 63,
  "contexto": "Le contaste a tu pareja que querías dejar tu trabajo. Aún no lo sabía nadie en tu empresa. Le pediste que no lo comentara.",
  "formulacion_original": "El otro día, lo soltó delante de una compañera tuya del trabajo.",
  "formulacion": "El otro día, mi pareja lo soltó delante de una compañera mía del trabajo.",
  "objetiva": "Es decir, el otro día tu pareja lo comentó delante de una compañera de tu trabajo.",
  "emocional": "Es decir, te sentó mal que lo contara porque es tu decisión cuándo dar esa noticia.",
  "repeticion": "Es decir, el otro día tu pareja lo soltó delante de una compañera tuya del trabajo."
 },
 {
  "item": 64,
  "contexto": "Tu pareja y tú tenéis una cuenta común para los gastos de casa. Cada mes ingresáis la misma cantidad. Este mes vencía el alquiler.",
  "formulacion_original": "El otro día, vació la cuenta común para comprarse un móvil.",
  "formulacion": "El otro día, mi pareja vació la cuenta común para comprarse un móvil.",
  "objetiva": "Es decir, el otro día tu pareja usó el dinero de la cuenta común para un móvil.",
  "emocional": "Es decir, te enfadó lo de la cuenta porque te importa respetar las prioridades acordadas.",
  "repeticion": "Es decir, el otro día tu pareja vació la cuenta común para comprarse un móvil."
 },
 {
  "item": 65,
  "contexto": "Tu pareja y tú os apuntasteis a un curso de cocina. Era vuestro plan de los jueves. Te hacía ilusión compartirlo.",
  "formulacion_original": "El otro día, abandonó el curso de cocina sin decirte nada.",
  "formulacion": "El otro día, mi pareja abandonó el curso de cocina sin decirme nada.",
  "objetiva": "Es decir, el otro día tu pareja dejó el curso de cocina sin comentarlo contigo.",
  "emocional": "Es decir, te decepcionó lo del curso porque te importa compartir planes en pareja.",
  "repeticion": "Es decir, el otro día tu pareja abandonó el curso de cocina sin decirte nada."
 },
 {
  "item": 66,
  "contexto": "Tenías una cita médica importante. Tu pareja se comprometió a llevarte en coche. Habías pedido el día libre.",
  "formulacion_original": "El otro día, se olvidó de la cita médica y no apareció.",
  "formulacion": "El otro día, mi pareja se olvidó de la cita médica y no apareció.",
  "objetiva": "Es decir, el otro día tu pareja no acudió a recogerte para la cita médica.",
  "emocional": "Es decir, te decepcionó que no viniera porque te importa su apoyo en esas citas.",
  "repeticion": "Es decir, el otro día tu pareja se olvidó de la cita médica y no apareció."
 },
 {
  "item": 67,
  "contexto": "Tu hermana vino a pasar unos días a casa. Lo habíais acordado hace semanas. Querías que estuviera a gusto.",
  "formulacion_original": "El otro día, le habló con desprecio a tu hermana durante la cena.",
  "formulacion": "El otro día, mi pareja le habló con desprecio a mi hermana durante la cena.",
  "objetiva": "Es decir, el otro día tu pareja habló con sequedad a tu hermana durante la cena.",
  "emocional": "Es decir, te ofendió cómo le habló porque te importa que tu hermana se sienta acogida.",
  "repeticion": "Es decir, el otro día tu pareja le habló con desprecio a tu hermana durante la cena."
 },
 {
  "item": 68,
  "contexto": "Te cuesta dormir si hay ruido por la noche. Al día siguiente tenías una reunión muy temprano. Le pediste a tu pareja que no hiciera ruido.",
  "formulacion_original": "El otro día, puso la tele a todo volumen hasta las tantas.",
  "formulacion": "El otro día, mi pareja puso la tele a todo volumen hasta las tantas.",
  "objetiva": "Es decir, el otro día tu pareja vio la televisión con el volumen alto hasta tarde.",
  "emocional": "Es decir, te molestó la tele porque te importa que tu pareja respete tu descanso.",
  "repeticion": "Es decir, el otro día tu pareja puso la tele a todo volumen hasta las tantas."
 },
 {
  "item": 69,
  "contexto": "Le regalaste a tu pareja unas entradas para el teatro. Las habías buscado durante semanas. Era una obra que quería ver.",
  "formulacion_original": "El otro día, revendió las entradas para irse al fútbol.",
  "formulacion": "El otro día, mi pareja revendió las entradas para irse al fútbol.",
  "objetiva": "Es decir, el otro día tu pareja vendió las entradas del teatro para ir al fútbol.",
  "emocional": "Es decir, te dolió lo de las entradas porque te importa que tu pareja valore tus regalos.",
  "repeticion": "Es decir, el otro día tu pareja revendió las entradas para irse al fútbol."
 },
 {
  "item": 70,
  "contexto": "Tu pareja prometió ayudar en la mudanza de tu hermano. Lo habíais planeado con antelación. Tu hermano contaba con su ayuda.",
  "formulacion_original": "El otro día, se borró de la mudanza en el último momento.",
  "formulacion": "El otro día, mi pareja se borró de la mudanza en el último momento.",
  "objetiva": "Es decir, el otro día tu pareja canceló su ayuda en la mudanza a última hora.",
  "emocional": "Es decir, te agobió que no fuera porque te importa poder contar con su ayuda.",
  "repeticion": "Es decir, el otro día tu pareja se borró de la mudanza en el último momento."
 },
 {
  "item": 71,
  "contexto": "Tu pareja y tú os repartís la compra semanal. Esta semana la pagaste tú entera. Quedasteis en que te devolvería su parte.",
  "formulacion_original": "El otro día, volvió a escurrir el bulto con el dinero de la compra.",
  "formulacion": "El otro día, mi pareja volvió a escurrir el bulto con el dinero de la compra.",
  "objetiva": "Es decir, el otro día tu pareja seguía sin pagarte la parte que le tocaba de la compra.",
  "emocional": "Es decir, te cansó lo de la compra porque te importa que los gastos estén equilibrados.",
  "repeticion": "Es decir, el otro día tu pareja volvió a escurrir el bulto con el dinero de la compra."
 },
 {
  "item": 72,
  "contexto": "Habías organizado una cena en casa con vuestros amigos. Cocinaste durante toda la tarde. Tu pareja iba a encargarse de la bebida.",
  "formulacion_original": "El otro día, llegó tardísimo a la cena y sin la bebida.",
  "formulacion": "El otro día, mi pareja llegó tardísimo a la cena y sin la bebida.",
  "objetiva": "Es decir, el otro día tu pareja llegó tarde a la cena sin traer la bebida.",
  "emocional": "Es decir, te molestó lo de la cena porque te importa su ayuda si hay invitados.",
  "repeticion": "Es decir, el otro día tu pareja llegó tardísimo a la cena y sin la bebida."
 },
 {
  "item": 73,
  "contexto": "Tus abuelos celebraban sus bodas de oro. Iba a estar toda la familia. Le pediste a tu pareja que te acompañara.",
  "formulacion_original": "El otro día, se largó a mitad de la comida sin más.",
  "formulacion": "El otro día, mi pareja se largó a mitad de la comida sin más.",
  "objetiva": "Es decir, el otro día tu pareja se marchó a mitad de la comida sin explicaciones.",
  "emocional": "Es decir, te avergonzó que se fuera porque esa comida era importante para ti.",
  "repeticion": "Es decir, el otro día tu pareja se largó a mitad de la comida sin más."
 },
 {
  "item": 74,
  "contexto": "Llevabas días pidiendo a tu pareja que tendiera la ropa. Siempre se le olvidaba. Necesitabas esa ropa para el lunes.",
  "formulacion_original": "El otro día, dejó la ropa pudriéndose en la lavadora.",
  "formulacion": "El otro día, mi pareja dejó la ropa pudriéndose en la lavadora.",
  "objetiva": "Es decir, el otro día tu pareja dejó la ropa en la lavadora sin tenderla.",
  "emocional": "Es decir, te fastidió porque necesitas que las cosas se hagan sin estar tú pendiente.",
  "repeticion": "Es decir, el otro día tu pareja dejó la ropa pudriéndose en la lavadora."
 },
 {
  "item": 75,
  "contexto": "Tu pareja te prometió un viaje por tu cumpleaños. Lo esperabas con mucha ilusión. Ya habías mirado destinos.",
  "formulacion_original": "El otro día, rompió su promesa y canceló el viaje sin más.",
  "formulacion": "El otro día, mi pareja rompió su promesa y canceló el viaje sin más.",
  "objetiva": "Es decir, el otro día tu pareja dijo que no haríais el viaje de tu cumpleaños.",
  "emocional": "Es decir, te decepcionó porque te hacía ilusión celebrarlo de viaje con tu pareja.",
  "repeticion": "Es decir, el otro día tu pareja rompió su promesa y canceló el viaje sin más."
 }
];
