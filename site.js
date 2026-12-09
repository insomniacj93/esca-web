// Esca landing page: language (pt/es/en), reveal on scroll, hero tilt, live download card.
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var REPO = 'insomniacj93/esca-web';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- texts
  var T = {
    pt: {
      'plans.p8': 'Medalha do anzol dourado junto ao teu nome, nos grupos e no perfil', 'grp.l4': 'Quem é Pro tem a medalha do anzol dourado junto ao nome',
      'plans.thanks': 'Ao escolheres o Pro, contribuis diretamente para manter a Esca ativa e em evolução. Obrigado por valorizares este projeto.',
      'plans.freeSub': 'Tudo o que precisas para planear o dia de hoje.', 'plans.proSub': 'Para planear a semana e tirar o máximo partido de cada saída.', 'plans.f5': 'Tempo atual e condições: pressão, vento, nuvens e temperatura da água', 'plans.f6': 'Um local favorito, com aviso matinal no próprio dia', 'plans.f7': 'Até 5 pontos de pesca guardados, com fotografia', 'plans.f8': 'Diário de saídas e partilha da previsão de hoje e das capturas nas redes sociais', 'plans.f9': 'Participação num grupo, com chat de texto', 'plans.f10': 'Widgets no ecrã principal', 'plans.f11': 'S.O.S. completo', 'plans.p0': 'Tudo o que o Grátis inclui, e ainda:', 'plans.p5': 'Criar grupos e participar em vários, com fotografias, pontos e localização no chat', 'plans.p6': 'Avisos para os próximos dias', 'plans.p7': 'Modo offline: a previsão dos teus locais disponível mesmo sem rede', 'plans.freePrice': 'Sem prazo e sem cartão.', 'plans.month': 'por mês', 'plans.year': 'ou 39,99 € por ano, com 7 dias de experiência gratuita.', 'plans.beta': 'Durante a fase de testes não são cobrados quaisquer pagamentos.',
      'nav.groups': 'Grupos', 'nav.species': 'Espécies', 'nav.sos': 'S.O.S.', 'feat.hours.t': 'As melhores horas do dia', 'feat.hours.p': 'A curva de atividade hora a hora, com o nascer e o pôr do sol e as janelas a não perder.', 'grp.eyebrow': 'Grupos e chat', 'grp.title': 'Os teus amigos da pesca, no mesmo sítio.', 'grp.lead': 'Cria grupos com os teus companheiros de pesca. Combinem saídas, partilhem os resultados do dia e troquem informação num chat pensado para pescadores.', 'grp.l1': 'Partilha as tuas saídas, com o maior exemplar, o peso e o tamanho', 'grp.l2': 'Fotografias, pontos de pesca e localização no chat', 'grp.l3': 'Alertas S.O.S. enviados de imediato a todo o grupo', 'sos.eyebrow': 'S.O.S. · grátis para todos', 'sos.title': 'Um botão que pode salvar uma vida.', 'sos.lead': 'Quem pesca está muitas vezes sozinho, em margens isoladas, de madrugada ou ao cair da noite. Uma queda, uma indisposição ou um acidente no barco podem acontecer a qualquer pessoa. Nesse momento, o que conta é que alguém saiba onde estás.', 'sos.l1': 'A tua posição GPS exata, atualizada em tempo real, mesmo com a app fechada', 'sos.l2': 'SMS para até três contactos de emergência, com um link para seguirem a tua localização', 'sos.l3': 'Alerta imediato no chat dos teus grupos', 'sos.l4': 'Ligação ao 112 com as coordenadas à vista, prontas a ditar', 'sos.note': 'Incluído em todos os planos. A segurança não é uma funcionalidade Pro.', 'alt.today': 'Ecrã Hoje da Esca: 91% de atividade na Albufeira do Caia, com o achigã em destaque', 'alt.hours': 'Gráfico das melhores horas do dia', 'alt.bait': 'Isca sugerida para hoje', 'alt.chat': 'Chat de um grupo de pesca com a partilha de uma saída', 'alt.sos': 'Ecrã do S.O.S. com a posição GPS e o envio de SMS',
      'faq.q6': 'Que zonas cobre?', 'faq.a6': 'Nesta fase, a raia de Elvas e Badajoz: o Caia, o Guadiana, o Alqueva e as barragens e rios em redor, dos dois lados da fronteira. A cobertura será alargada progressivamente ao resto de Portugal e Espanha.',
      'meta.title': 'Esca · Previsão de pesca em Elvas, Alentejo e Badajoz', 'meta.desc': 'App de previsão de pesca para o Caia, o Guadiana, o Alqueva e as barragens da raia de Elvas e Badajoz: a melhor hora, a atividade de cada espécie e a isca certa.',
      'nav.features': 'Funcionalidades', 'nav.install': 'Instalar', 'nav.faq': 'Perguntas',
      'cta.download': 'Descarregar', 'cta.android': 'Descarregar para Android', 'cta.how': 'Conhecer a app',
      'hero.eyebrow': 'Acesso antecipado · Android', 'hero.title': 'Sabe quando vale a pena <em>ir à pesca.</em>',
      'hero.lead': 'A atividade de cada espécie, hora a hora, nos locais onde pescas. Escolhe o dia, a hora e a isca com base em dados, antes de saíres de casa.',
      'hero.chip': 'Melhor janela da tarde · 94%',
      'scale.title': 'Uma percentagem que resume o dia de pesca.',
      'scale.note': 'Temperatura do ar e da água, pressão atmosférica, vento, nuvens, chuva e luz. A Esca pondera cada fator para cada espécie e traduz o resultado numa percentagem de atividade, de Mau a Excecional. Não é uma garantia de capturas, mas indica com clareza quando e onde as probabilidades estão a teu favor.',
      'lv.mau': 'Mau', 'lv.fraco': 'Fraco', 'lv.razoavel': 'Razoável', 'lv.bom': 'Bom', 'lv.muitobom': 'Muito bom', 'lv.excecional': 'Excecional',
      'feat.title': 'Tudo o que precisas de saber antes de sair de casa.',
      'feat.week.t': '14 dias, hora a hora', 'feat.week.p': 'Encontra o melhor dia da quinzena e as janelas mais ativas da manhã e da tarde.',
      'feat.bait.t': 'A isca indicada para cada dia', 'feat.bait.p': 'Sugerida em função da espécie, da temperatura da água e do tempo previsto.',
      'feat.widget.t': 'Widgets no ecrã principal', 'feat.widget.p': 'A atividade do dia e da semana no teu local favorito, sempre visível, sem precisares de abrir a app.',
      'feat.diary.t': 'Um diário que torna a previsão mais precisa', 'feat.diary.p': 'Cada saída registada, com ou sem capturas, ajuda a afinar o modelo. Guarda o maior exemplar, junta uma fotografia e partilha o dia com o teu grupo.',
      'how.title': 'Previsões assentes em dados, não em palpites.', 'how.lead': 'A Esca cruza a previsão meteorológica com as preferências de cada espécie e aprende com as saídas registadas pelos pescadores.',
      'how.f1.t': 'Temperatura da água', 'how.f1.p': 'Estimada a partir da temperatura do ar dos dias anteriores. É o fator com mais peso.',
      'how.f2.t': 'Pressão e frentes', 'how.f2.p': 'Conta mais a tendência do que o valor absoluto: uma descida de pressão tende a estimular a atividade do peixe.',
      'how.f3.t': 'Luz e hora do dia', 'how.f3.p': 'O amanhecer e o fim de tarde têm um peso diferente para cada espécie.',
      'how.f4.t': 'Vento, nuvens e chuva', 'how.f4.p': 'Incluindo a turvação da água após a chuva, que altera onde e como o peixe se alimenta.',
      'how.f5.t': 'Pressão de pesca', 'how.f5.p': 'Fins de semana e feriados, com maior afluência às margens, também são tidos em conta.',
      'plans.title': 'Começa grátis. Passa ao Pro quando quiseres.', 'plans.free': 'Grátis', 'plans.pro': 'Pro',
      'plans.f1': 'Previsão de hoje para o local e para cada espécie', 'plans.f2': 'Escolha da espécie, com a classificação de atividade de cada uma', 'plans.f3': 'Melhor janela de pesca da manhã', 'plans.f4': 'Isca com maior probabilidade de sucesso para cada espécie',
      'plans.p1': 'Previsão a 14 dias, hora a hora', 'plans.p2': 'Janelas da manhã e da tarde, com a atividade de cada hora', 'plans.p3': 'Todas as iscas sugeridas, com cor e técnica de pesca', 'plans.p4': 'Locais favoritos e pontos de pesca ilimitados',
      'inst.title': 'Começa a usar a Esca.',
      'inst.s1.t': 'Descarrega', 'inst.s1.p': 'o ficheiro de instalação (.apk) no teu telemóvel Android.',
      'inst.s2.t': 'Permite a instalação', 'inst.s2.p': 'quando o Android o solicitar. É um passo normal nas apps instaladas fora da Play Store.',
      'inst.s3.t': 'Cria a conta', 'inst.s3.p': 'apenas com o email, sem palavras-passe.',
      'inst.s4.t': 'Aguarda a aprovação', 'inst.s4.p': 'e recebes 7 dias de Pro, sem qualquer compromisso.',
      'dl.soon': 'A primeira versão de testes estará disponível em breve.', 'dl.soonBtn': 'Disponível em breve', 'dl.btn': 'Descarregar a app',
      'dl.meta': 'Versão {v} · {mb} MB', 'dl.qr': 'Estás no computador? Lê o código com a câmara do telemóvel.', 'dl.iphone': 'Disponível para Android. A versão para iOS será lançada numa fase posterior.',
      'faq.title': 'Perguntas frequentes',
      'faq.q1': 'É seguro instalar um ficheiro .apk?', 'faq.a1': 'Sim, desde que o descarregues a partir deste site. O Android pede sempre confirmação para apps instaladas fora da Play Store; basta autorizar a Esca. Após a publicação na Play Store, as atualizações passam a ser feitas por lá.',
      'faq.q2': 'Porque é preciso aprovação?', 'faq.a2': 'A Esca está em testes com um grupo restrito de pescadores. Aprovamos cada conta individualmente para acompanhar de perto quem testa e corrigir rapidamente o que for preciso.',
      'faq.q3': 'A previsão garante peixe?', 'faq.a3': 'Não. É um índice de probabilidade de 0 a 100, calculado a partir do tempo previsto e das preferências de cada espécie, que se torna mais preciso com cada saída registada.',
      'faq.q4': 'Que dados guardam sobre mim?', 'faq.a4': 'Apenas o necessário para a app funcionar. Não vendemos dados nem mostramos publicidade. Os pormenores estão na política de privacidade, e podes apagar a conta quando quiseres.',
      'faq.q5': 'Funciona sem rede?', 'faq.a5': 'O S.O.S. recorre a SMS quando não há dados móveis. No Pro, a previsão dos teus locais fica guardada no telemóvel, para a consultares na margem mesmo sem rede.',
      'brand.desc': 'Previsão de pesca', 'legal.privacy': 'Privacidade', 'legal.terms': 'Termos', 'legal.delete': 'Apagar conta', 'legal.contact': 'Contacto',
      'foot.credits': 'Ilustrações dos peixes: direitos de imagem EDIA. © 2026 Esca, Elvas.', 'alt.widget': 'Widget pequeno da Esca', 'alt.week': 'Gráfico dos próximos 14 dias na app', 'alt.widgetM': 'Widget médio da Esca com a semana'
    },
    es: {
      'plans.p8': 'Medalla del anzuelo dorado junto a tu nombre, en los grupos y en el perfil', 'grp.l4': 'Los usuarios Pro llevan la medalla del anzuelo dorado junto al nombre',
      'plans.thanks': 'Al elegir Pro, contribuyes directamente a mantener Esca activa y en evolución. Gracias por valorar este proyecto.',
      'plans.freeSub': 'Todo lo que necesitas para planificar el día de hoy.', 'plans.proSub': 'Para planificar la semana y sacar el máximo partido a cada salida.', 'plans.f5': 'Tiempo actual y condiciones: presión, viento, nubes y temperatura del agua', 'plans.f6': 'Un lugar favorito, con aviso por la mañana del mismo día', 'plans.f7': 'Hasta 5 puntos de pesca guardados, con fotografía', 'plans.f8': 'Diario de salidas y opción de compartir el pronóstico de hoy y las capturas en redes sociales', 'plans.f9': 'Participación en un grupo, con chat de texto', 'plans.f10': 'Widgets en la pantalla de inicio', 'plans.f11': 'S.O.S. completo', 'plans.p0': 'Todo lo que incluye Gratis, y además:', 'plans.p5': 'Crear grupos y participar en varios, con fotografías, puntos y ubicación en el chat', 'plans.p6': 'Avisos para los próximos días', 'plans.p7': 'Modo sin conexión: el pronóstico de tus lugares disponible incluso sin cobertura', 'plans.freePrice': 'Sin plazo y sin tarjeta.', 'plans.month': 'al mes', 'plans.year': 'o 39,99 € al año, con 7 días de prueba gratuita.', 'plans.beta': 'Durante la fase de pruebas no se cobra ningún pago.',
      'nav.groups': 'Grupos', 'nav.species': 'Especies', 'nav.sos': 'S.O.S.', 'feat.hours.t': 'Las mejores horas del día', 'feat.hours.p': 'La curva de actividad hora a hora, con la salida y la puesta del sol y las ventanas que no te puedes perder.', 'grp.eyebrow': 'Grupos y chat', 'grp.title': 'Tus amigos de pesca, en el mismo sitio.', 'grp.lead': 'Crea grupos con tus compañeros de pesca. Organizad salidas, compartid los resultados del día e intercambiad información en un chat pensado para pescadores.', 'grp.l1': 'Comparte tus salidas, con el mayor ejemplar, el peso y la talla', 'grp.l2': 'Fotografías, puntos de pesca y ubicación en el chat', 'grp.l3': 'Alertas S.O.S. enviadas al instante a todo el grupo', 'sos.eyebrow': 'S.O.S. · gratis para todos', 'sos.title': 'Un botón que puede salvar una vida.', 'sos.lead': 'Quien pesca está muchas veces solo, en orillas aisladas, de madrugada o al anochecer. Una caída, un mareo o un accidente en la barca le pueden pasar a cualquiera. En ese momento, lo que importa es que alguien sepa dónde estás.', 'sos.l1': 'Tu posición GPS exacta, actualizada en tiempo real, incluso con la app cerrada', 'sos.l2': 'SMS a hasta tres contactos de emergencia, con un enlace para seguir tu ubicación', 'sos.l3': 'Alerta inmediata en el chat de tus grupos', 'sos.l4': 'Llamada al 112 con las coordenadas a la vista, listas para dictar', 'sos.note': 'Incluido en todos los planes. La seguridad no es una función Pro.', 'alt.today': 'Pantalla Hoy de Esca: 91 % de actividad en el embalse de Caia, con el black bass destacado', 'alt.hours': 'Gráfico de las mejores horas del día', 'alt.bait': 'Cebo sugerido para hoy', 'alt.chat': 'Chat de un grupo de pesca con una salida compartida', 'alt.sos': 'Pantalla del S.O.S. con la posición GPS y el envío de SMS',
      'faq.q6': '¿Qué zonas cubre?', 'faq.a6': 'En esta fase, la raya de Badajoz y Elvas: el Caya, el Guadiana, Alqueva y los embalses y ríos de alrededor, a ambos lados de la frontera. La cobertura se ampliará progresivamente al resto de España y Portugal.',
      'meta.title': 'Esca · Pronóstico de pesca en Badajoz, Extremadura y Elvas', 'meta.desc': 'App de pronóstico de pesca para el Caya, el Guadiana, Alqueva y los embalses de la raya de Badajoz y Elvas: la mejor hora, la actividad de cada especie y el cebo adecuado.',
      'nav.features': 'Funciones', 'nav.install': 'Instalar', 'nav.faq': 'Preguntas',
      'cta.download': 'Descargar', 'cta.android': 'Descargar para Android', 'cta.how': 'Conocer la app',
      'hero.eyebrow': 'Acceso anticipado · Android', 'hero.title': 'Sabe cuándo merece la pena <em>ir a pescar.</em>',
      'hero.lead': 'La actividad de cada especie, hora a hora, en los lugares donde pescas. Elige el día, la hora y el cebo a partir de datos, antes de salir de casa.',
      'hero.chip': 'Mejor ventana de la tarde · 94%',
      'scale.title': 'Un porcentaje que resume el día de pesca.',
      'scale.note': 'Temperatura del aire y del agua, presión atmosférica, viento, nubes, lluvia y luz. Esca pondera cada factor para cada especie y lo traduce en un porcentaje de actividad, de Malo a Excepcional. No garantiza capturas, pero indica con claridad cuándo y dónde las probabilidades están de tu parte.',
      'lv.mau': 'Malo', 'lv.fraco': 'Flojo', 'lv.razoavel': 'Regular', 'lv.bom': 'Bueno', 'lv.muitobom': 'Muy bueno', 'lv.excecional': 'Excepcional',
      'feat.title': 'Todo lo que necesitas saber antes de salir de casa.',
      'feat.week.t': '14 días, hora a hora', 'feat.week.p': 'Encuentra el mejor día de la quincena y las ventanas más activas de la mañana y de la tarde.',
      'feat.bait.t': 'El cebo indicado para cada día', 'feat.bait.p': 'Sugerido según la especie, la temperatura del agua y el tiempo previsto.',
      'feat.widget.t': 'Widgets en la pantalla de inicio', 'feat.widget.p': 'La actividad del día y de la semana en tu lugar favorito, siempre visible, sin necesidad de abrir la app.',
      'feat.diary.t': 'Un diario que hace el pronóstico más preciso', 'feat.diary.p': 'Cada salida registrada, con o sin capturas, ayuda a afinar el modelo. Guarda el mayor ejemplar, añade una fotografía y comparte el día con tu grupo.',
      'how.title': 'Pronósticos basados en datos, no en corazonadas.', 'how.lead': 'Esca cruza el pronóstico meteorológico con las preferencias de cada especie y aprende de las salidas que registran los pescadores.',
      'how.f1.t': 'Temperatura del agua', 'how.f1.p': 'Estimada a partir de la temperatura del aire de los días anteriores. Es el factor con más peso.',
      'how.f2.t': 'Presión y frentes', 'how.f2.p': 'Importa más la tendencia que el valor absoluto: una bajada de presión suele estimular la actividad del pez.',
      'how.f3.t': 'Luz y hora del día', 'how.f3.p': 'El amanecer y el final de la tarde pesan de forma distinta en cada especie.',
      'how.f4.t': 'Viento, nubes y lluvia', 'how.f4.p': 'Incluida la turbidez del agua tras la lluvia, que cambia dónde y cómo se alimenta el pez.',
      'how.f5.t': 'Presión de pesca', 'how.f5.p': 'Los fines de semana y festivos, con más afluencia en las orillas, también se tienen en cuenta.',
      'plans.title': 'Empieza gratis. Pasa a Pro cuando quieras.', 'plans.free': 'Gratis', 'plans.pro': 'Pro',
      'plans.f1': 'Pronóstico de hoy para el lugar y para cada especie', 'plans.f2': 'Elección de la especie, con la clasificación de actividad de cada una', 'plans.f3': 'Mejor ventana de pesca de la mañana', 'plans.f4': 'Cebo con mayor probabilidad de éxito para cada especie',
      'plans.p1': 'Pronóstico a 14 días, hora a hora', 'plans.p2': 'Ventanas de mañana y tarde, con la actividad de cada hora', 'plans.p3': 'Todos los cebos sugeridos, con color y técnica de pesca', 'plans.p4': 'Lugares favoritos y puntos de pesca ilimitados',
      'inst.title': 'Empieza a usar Esca.',
      'inst.s1.t': 'Descarga', 'inst.s1.p': 'el archivo de instalación (.apk) en tu móvil Android.',
      'inst.s2.t': 'Permite la instalación', 'inst.s2.p': 'cuando Android lo solicite. Es un paso normal en las apps instaladas fuera de Play Store.',
      'inst.s3.t': 'Crea la cuenta', 'inst.s3.p': 'solo con el email, sin contraseñas.',
      'inst.s4.t': 'Espera la aprobación', 'inst.s4.p': 'y recibes 7 días de Pro, sin ningún compromiso.',
      'dl.soon': 'La primera versión de pruebas estará disponible próximamente.', 'dl.soonBtn': 'Disponible pronto', 'dl.btn': 'Descargar la app',
      'dl.meta': 'Versión {v} · {mb} MB', 'dl.qr': '¿Estás en el ordenador? Escanea el código con la cámara del móvil.', 'dl.iphone': 'Disponible para Android. La versión para iOS llegará en una fase posterior.',
      'faq.title': 'Preguntas frecuentes',
      'faq.q1': '¿Es seguro instalar un archivo .apk?', 'faq.a1': 'Sí, siempre que lo descargues desde esta web. Android pide confirmación para las apps instaladas fuera de Play Store; basta con autorizar Esca. Tras la publicación en Play Store, las actualizaciones se harán desde allí.',
      'faq.q2': '¿Por qué hace falta aprobación?', 'faq.a2': 'Esca está en pruebas con un grupo reducido de pescadores. Aprobamos cada cuenta de forma individual para seguir de cerca a quien prueba y corregir con rapidez lo que haga falta.',
      'faq.q3': '¿El pronóstico garantiza peces?', 'faq.a3': 'No. Es un índice de probabilidad de 0 a 100, calculado a partir del tiempo previsto y de las preferencias de cada especie, que gana precisión con cada salida registrada.',
      'faq.q4': '¿Qué datos guardáis de mí?', 'faq.a4': 'Solo lo necesario para que la app funcione. No vendemos datos ni mostramos publicidad. Los detalles están en la política de privacidad, y puedes borrar la cuenta cuando quieras.',
      'faq.q5': '¿Funciona sin cobertura?', 'faq.a5': 'El S.O.S. usa SMS cuando no hay datos móviles. En Pro, el pronóstico de tus lugares se guarda en el móvil para consultarlo en la orilla incluso sin cobertura.',
      'brand.desc': 'Pronóstico de pesca', 'legal.privacy': 'Privacidad', 'legal.terms': 'Términos', 'legal.delete': 'Borrar cuenta', 'legal.contact': 'Contacto',
      'foot.credits': 'Ilustraciones de los peces: derechos de imagen EDIA. © 2026 Esca, Elvas.', 'alt.widget': 'Widget pequeño de Esca', 'alt.week': 'Gráfico de los próximos 14 días en la app', 'alt.widgetM': 'Widget mediano de Esca con la semana'
    },
    en: {
      'plans.p8': 'The golden hook medal next to your name, in groups and on your profile', 'grp.l4': 'Pro members carry the golden hook medal next to their name',
      'plans.thanks': 'By choosing Pro, you directly help keep Esca running and improving. Thank you for supporting this project.',
      'plans.freeSub': 'Everything you need to plan today.', 'plans.proSub': 'To plan the week and make the most of every trip.', 'plans.f5': 'Current weather and conditions: pressure, wind, cloud and water temperature', 'plans.f6': 'One favourite spot, with a same-day morning alert', 'plans.f7': 'Up to 5 saved fishing spots, with a photo', 'plans.f8': 'Trip diary, and sharing of today’s forecast and your catches on social media', 'plans.f9': 'Membership of one group, with text chat', 'plans.f10': 'Home screen widgets', 'plans.f11': 'Full S.O.S.', 'plans.p0': 'Everything in Free, plus:', 'plans.p5': 'Create groups and join several, with photos, spots and location in the chat', 'plans.p6': 'Alerts for the coming days', 'plans.p7': 'Offline mode: the forecast for your spots available even with no signal', 'plans.freePrice': 'No time limit, no card.', 'plans.month': 'per month', 'plans.year': 'or €39.99 per year, with a 7-day free trial.', 'plans.beta': 'No payments are charged during the testing phase.',
      'nav.groups': 'Groups', 'nav.species': 'Species', 'nav.sos': 'S.O.S.', 'feat.hours.t': 'The best hours of the day', 'feat.hours.p': 'The activity curve hour by hour, with sunrise, sunset and the windows not to miss.', 'grp.eyebrow': 'Groups and chat', 'grp.title': 'Your fishing friends, all in one place.', 'grp.lead': 'Create groups with your fishing companions. Plan trips, share the day’s results and exchange information in a chat designed for anglers.', 'grp.l1': 'Share your trips, with the biggest fish, its weight and length', 'grp.l2': 'Photos, fishing spots and location in the chat', 'grp.l3': 'S.O.S. alerts sent instantly to the whole group', 'sos.eyebrow': 'S.O.S. · free for everyone', 'sos.title': 'A button that can save a life.', 'sos.lead': 'Anglers are often alone, on remote banks, before dawn or as night falls. A fall, feeling unwell or an accident on the boat can happen to anyone. In that moment, what matters is that someone knows where you are.', 'sos.l1': 'Your exact GPS position, updated live, even with the app closed', 'sos.l2': 'SMS to up to three emergency contacts, with a link to follow your location', 'sos.l3': 'An instant alert in your groups’ chat', 'sos.l4': 'A call to 112 with your coordinates on screen, ready to read out', 'sos.note': 'Included in every plan. Safety is not a Pro feature.', 'alt.today': 'Esca Today screen: 91% activity at the Caia reservoir, with largemouth bass as the top pick', 'alt.hours': 'Chart of the best hours of the day', 'alt.bait': 'Suggested bait for today', 'alt.chat': 'A fishing group chat with a shared trip', 'alt.sos': 'S.O.S. screen with the GPS position and SMS sending',
      'faq.q6': 'Which areas does it cover?', 'faq.a6': 'At this stage, the border area around Elvas and Badajoz: the Caia, the Guadiana, Alqueva and the reservoirs and rivers nearby, on both sides of the border. Coverage will gradually extend to the rest of Portugal and Spain.',
      'meta.title': 'Esca · Fishing forecast for Elvas, Alentejo and Badajoz', 'meta.desc': 'Fishing forecast app for the Caia, the Guadiana, Alqueva and the reservoirs around Elvas and Badajoz: the best hour, activity for each species and the right bait.',
      'nav.features': 'Features', 'nav.install': 'Install', 'nav.faq': 'Questions',
      'cta.download': 'Download', 'cta.android': 'Download for Android', 'cta.how': 'Explore the app',
      'hero.eyebrow': 'Closed beta · Android', 'hero.title': 'Know when it is worth <em>going fishing.</em>',
      'hero.lead': 'Activity for each species, hour by hour, at the places you fish. Choose the day, the hour and the bait based on data, before you leave home.',
      'hero.chip': 'Best afternoon window · 94%',
      'scale.title': 'One percentage that sums up the fishing day.',
      'scale.note': 'Air and water temperature, atmospheric pressure, wind, cloud, rain and light. Esca weighs each factor for each species and turns the result into an activity percentage, from Bad to Exceptional. It does not guarantee a catch, but it shows clearly when and where the odds are in your favour.',
      'lv.mau': 'Bad', 'lv.fraco': 'Poor', 'lv.razoavel': 'Fair', 'lv.bom': 'Good', 'lv.muitobom': 'Very good', 'lv.excecional': 'Exceptional',
      'feat.title': 'Everything you need to know before you leave home.',
      'feat.week.t': '14 days, hour by hour', 'feat.week.p': 'Find the best day of the fortnight and the most active morning and afternoon windows.',
      'feat.bait.t': 'The right bait for each day', 'feat.bait.p': 'Suggested for the species, the water temperature and the weather ahead.',
      'feat.widget.t': 'Home screen widgets', 'feat.widget.p': 'The day’s and the week’s activity at your favourite spot, always in view, without opening the app.',
      'feat.diary.t': 'A diary that makes the forecast sharper', 'feat.diary.p': 'Every logged trip, with or without a catch, helps refine the model. Record the biggest fish, add a photo and share the day with your group.',
      'how.title': 'Forecasts built on data, not guesswork.', 'how.lead': 'Esca matches the weather forecast with what each species prefers, and learns from the trips anglers log.',
      'how.f1.t': 'Water temperature', 'how.f1.p': 'Estimated from the air temperature over the previous days. It carries the most weight.',
      'how.f2.t': 'Pressure and fronts', 'how.f2.p': 'The trend matters more than the absolute value: falling pressure tends to stimulate fish activity.',
      'how.f3.t': 'Light and time of day', 'how.f3.p': 'Dawn and late afternoon carry a different weight for each species.',
      'how.f4.t': 'Wind, cloud and rain', 'how.f4.p': 'Including water clarity after rain, which changes where and how fish feed.',
      'how.f5.t': 'Fishing pressure', 'how.f5.p': 'Weekends and holidays, when the banks are busier, are also taken into account.',
      'plans.title': 'Start free. Move to Pro whenever you like.', 'plans.free': 'Free', 'plans.pro': 'Pro',
      'plans.f1': 'Today’s forecast for the spot and for each species', 'plans.f2': 'Species selection, with the activity rating for each one', 'plans.f3': 'Best morning fishing window', 'plans.f4': 'The bait most likely to succeed for each species',
      'plans.p1': '14-day forecast, hour by hour', 'plans.p2': 'Morning and afternoon windows, with the activity of every hour', 'plans.p3': 'Every suggested bait, with colour and fishing technique', 'plans.p4': 'Unlimited favourite spots and fishing spots',
      'inst.title': 'Start using Esca.',
      'inst.s1.t': 'Download', 'inst.s1.p': 'the installation file (.apk) on your Android phone.',
      'inst.s2.t': 'Allow the install', 'inst.s2.p': 'when Android asks. This is a normal step for apps installed outside the Play Store.',
      'inst.s3.t': 'Create your account', 'inst.s3.p': 'with just your email, no passwords.',
      'inst.s4.t': 'Wait for approval', 'inst.s4.p': 'and receive 7 days of Pro, with no commitment.',
      'dl.soon': 'The first test version will be available shortly.', 'dl.soonBtn': 'Available soon', 'dl.btn': 'Download the app',
      'dl.meta': 'Version {v} · {mb} MB', 'dl.qr': 'On a computer? Scan the code with your phone camera.', 'dl.iphone': 'Available for Android. The iOS version will follow at a later stage.',
      'faq.title': 'Frequently asked questions',
      'faq.q1': 'Is it safe to install an .apk file?', 'faq.a1': 'Yes, as long as you download it from this site. Android always asks for confirmation for apps installed outside the Play Store; simply allow Esca. Once the app is published on the Play Store, updates will come from there.',
      'faq.q2': 'Why is approval needed?', 'faq.a2': 'Esca is being tested by a small group of anglers. We approve each account individually so we can follow the testers closely and fix anything quickly.',
      'faq.q3': 'Does the forecast guarantee fish?', 'faq.a3': 'No. It is a probability index from 0 to 100, based on the weather forecast and what each species prefers, and it becomes more accurate with every trip logged.',
      'faq.q4': 'What data do you keep about me?', 'faq.a4': 'Only what the app needs to work. We do not sell data or show ads. The details are in the privacy policy, and you can delete your account whenever you like.',
      'faq.q5': 'Does it work with no signal?', 'faq.a5': 'S.O.S. falls back to SMS when there is no mobile data. On Pro, the forecast for your spots is stored on your phone, so you can check it on the bank with no signal.',
      'brand.desc': 'Fishing forecast', 'legal.privacy': 'Privacy', 'legal.terms': 'Terms', 'legal.delete': 'Delete account', 'legal.contact': 'Contact',
      'foot.credits': 'Fish illustrations: image rights EDIA. © 2026 Esca, Elvas.', 'alt.widget': 'Small Esca widget', 'alt.week': 'Next 14 days chart in the app', 'alt.widgetM': 'Medium Esca widget with the week'
    }
  };

  var lang = (new URLSearchParams(location.search).get('lang') || localStorage.getItem('esca.lang') || navigator.language || 'pt').slice(0, 2);
  if (!T[lang]) lang = 'pt';
  var tr = function (k) { return T[lang][k] || T.pt[k] || k; };
  var release = null;

  function apply() {
    document.documentElement.lang = lang;
    document.title = tr('meta.title');
    document.querySelector('meta[name="description"]').content = tr('meta.desc');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = tr(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = tr(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.alt = tr(el.dataset.i18nAlt); });
    document.querySelectorAll('.langs button').forEach(function (b) { b.classList.toggle('on', b.dataset.l === lang); b.setAttribute('aria-pressed', b.dataset.l === lang); });
    ['lp', 'lt', 'ld'].forEach(function (id) { var a = document.getElementById(id); a.href = a.getAttribute('href').split('?')[0] + '?lang=' + lang; });
    fillDownload();
  }
  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.l; localStorage.setItem('esca.lang', lang); apply(); });
  });

  // ---------------------------------------------------------------- download card
  // The .apk is published as a GitHub release of the public site repo: the newest release with an .apk asset wins.
  function fillDownload() {
    var btn = document.getElementById('dl-btn'), label = document.getElementById('dl-label'), meta = document.getElementById('dl-meta');
    if (!release) { meta.textContent = tr('dl.soon'); label.textContent = tr('dl.soonBtn'); return; }
    btn.href = release.url; btn.classList.remove('is-off'); btn.removeAttribute('aria-disabled'); btn.setAttribute('download', '');
    label.textContent = tr('dl.btn');
    meta.textContent = tr('dl.meta').replace('{v}', release.version).replace('{mb}', release.mb);
    document.querySelectorAll('a[href="#instalar"].btn-main').forEach(function (a) { if (a !== btn) a.href = '#instalar'; });
  }
  fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.assets) return;
      var apk = j.assets.filter(function (a) { return /\.apk$/i.test(a.name); })[0];
      if (!apk) return;
      release = { url: apk.browser_download_url, version: (j.tag_name || '').replace(/^v/, ''), mb: (apk.size / 1048576).toFixed(0) };
      fillDownload();
    })
    .catch(function () { /* stays on «available soon» */ });

  // QR to this page's install section, for visitors on a computer
  window.addEventListener('load', function () {
    if (!window.qrcode || matchMedia('(max-width: 560px)').matches) return;
    var q = qrcode(0, 'M'); q.addData('https://esca.elvasupport.com/#instalar'); q.make();
    document.getElementById('qr-code').innerHTML = q.createSvgTag({ cellSize: 3, margin: 0, scalable: true });
    document.getElementById('qr').hidden = false;
  });

  // ---------------------------------------------------------------- reveal on scroll
  var groups = new Map();
  document.querySelectorAll('.reveal').forEach(function (el) {
    var p = el.parentElement, n = groups.get(p) || 0; el.style.setProperty('--i', n); groups.set(p, n + 1);
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal, #bar').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal, #bar').forEach(function (el) { el.classList.add('in'); });
  }

  // ---------------------------------------------------------------- hero tilt (pointer, batched in one frame)
  var art = document.getElementById('tilt'), tilt = art && art.querySelector('.tilt'), frame = 0, px = 0, py = 0;
  if (tilt && !reduce && matchMedia('(pointer: fine)').matches) {
    document.querySelector('.hero').addEventListener('pointermove', function (e) {
      px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5;
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        tilt.style.setProperty('--rx', (px * 8 - 5).toFixed(2));
        tilt.style.setProperty('--ry', (-py * 6 + 2).toFixed(2));
      });
    });
    document.querySelector('.hero').addEventListener('pointerleave', function () { tilt.style.removeProperty('--rx'); tilt.style.removeProperty('--ry'); });
  }


  apply();
})();
