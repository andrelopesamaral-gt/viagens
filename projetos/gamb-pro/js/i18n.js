/* gamb· pro — textos (pt-BR padrão, en, es). */
(function (root) {
  var PT = {
    inicio: 'início', apostas: 'apostas', analise: 'análise', grade: 'grade', mais: 'mais', planner: 'planner', caixa: 'caixa', config: 'config', planos: 'planos',
    banca: 'banca', saldoCasa: 'saldo por casa', hoje: 'hoje', emJogo: 'em jogo', planoHoje: 'plano de hoje', metas: 'metas', verMais: 'ver mais', verMenos: 'ver menos',
    ultimas: 'últimas apostas', exposicao: 'exposição', livre: 'livre', semAposta: 'nenhuma aposta ainda', registrar: 'registrar aposta', novaAposta: '+ aposta',
    pendentes: 'pendentes', liquidadas: 'liquidadas', todas: 'todas', buscar: 'buscar time, campeonato, mercado ou código', limpar: 'limpar', filtros: 'filtros',
    salvar: 'salvar', cancelar: 'cancelar', apagar: 'apagar', editar: 'editar', duplicar: 'duplicar', liquidar: 'liquidar', confirmar: 'confirmar', fechar: 'fechar', voltar: 'voltar', completar: 'completar detalhes', mais2: 'mais',
    casa: 'casa', esporte: 'esporte', competicao: 'competição', fase: 'fase', confronto: 'confronto', timeA: 'time / jogador A', timeB: 'time / jogador B', mercado: 'mercado', selecao: 'seleção', linha: 'linha', odd: 'odd', stake: 'stake', tipo: 'tipo', dataHora: 'data e hora da aposta', aoVivo: 'ao vivo', preJogo: 'pré-jogo', freebet: 'aposta com freebet', comentario: 'comentário', codigo: 'código', cripto: 'valor em cripto', moedaCripto: 'moeda', titulo: 'título',
    simples: 'simples', multipla: 'múltipla', criar: 'criar aposta', perna: 'perna', addPerna: '+ perna', oddTotal: 'odd total',
    st_pend: 'pendente', st_green: 'green', st_red: 'red', st_void: 'anulada', st_hg: 'meio green', st_hr: 'meio red', st_co: 'cashout', st_cop: 'cashout parcial', st_ref: 'reembolso', st_canc: 'cancelada',
    lucro: 'lucro', yield: 'yield', roi: 'ROI', acerto: 'acerto', acertoEsp: 'acerto esperado', diferenca: 'diferença', oddMedia: 'odd média', oddPond: 'odd ponderada', stakeMedia: 'stake média', nApostas: 'apostas', maiorGreen: 'maior green', maiorRed: 'maior red', drawdown: 'drawdown máximo', recuperacao: 'recuperação', seqW: 'maior sequência de greens', seqL: 'maior sequência de reds', seqAtual: 'sequência atual', volume: 'volume apostado',
    semanal: 'semanal', mensal: 'mensal', semestral: 'semestral', anual: 'anual', personalizado: 'personalizado', tudo: 'tudo', de: 'de', ate: 'até',
    porEsporte: 'esporte', porComp: 'competição', porMercado: 'mercado', porOdd: 'faixa de odd', porTipo: 'tipo', porEquipe: 'equipe', porCasa: 'casa',
    linhaBanca: 'evolução da banca', calendario: 'calendário', distribuicao: 'distribuição do volume', relatorio: 'relatório PDF',
    gradeTop: 'só competições top', amanha: 'amanhã', forma: 'forma', h2h: 'confronto direto', mercadoValor: 'mercado com valor', oddRef: 'odd ref.', impl: 'a odd paga', estim: 'pelos dados', confirmar2: 'a confirmar', atualizada: 'atualizada', fontes: 'fontes',
    semana: 'semana', modo: 'modo', operar: 'operar', leve: 'leve', folga: 'folga', foco: 'esportes em foco', limite: 'limite de entradas', nota: 'nota', seguiu: 'segui o plano?', sim: 'sim', emParte: 'em parte', nao: 'não', lembretes: 'lembretes', stopDia: 'stop diário', stopSemana: 'stop semanal',
    deposito: 'depósito', saque: 'saque', bonus: 'bônus da casa', fbRecebida: 'freebet recebida', ajuste: 'ajuste', depInicial: 'saldo inicial', movimento: '+ movimento', valor: 'valor', saldo: 'saldo',
    conta: 'conta', casas: 'casas', idioma: 'idioma', moeda: 'moeda', fuso: 'fuso', tema: 'tema', auto: 'automático', claro: 'claro', escuro: 'escuro', alertas: 'alertas', stakePad: 'stake padrão (% da banca)', notificacoes: 'notificações', agente: 'agente externo', plano: 'plano', exportar: 'exportar', termos: 'termos e jogo responsável',
    gratis: 'grátis', pro: 'pro', assinar: 'assinar', print: 'ler print', voz: 'ditar aposta', rascunhos: 'rascunhos para conferir', conferir: 'conferir', aviso: 'aviso',
    a_reds: 'reds seguidos', a_stake: 'stake acima do normal', a_exp: 'exposição alta', a_lim: 'limite do dia ou stop'
  };
  var EN = {
    inicio: 'home', apostas: 'bets', analise: 'analytics', grade: 'slate', mais: 'more', planner: 'planner', caixa: 'cashbook', config: 'settings', planos: 'plans',
    banca: 'bankroll', saldoCasa: 'balance by book', hoje: 'today', emJogo: 'in play', planoHoje: 'today’s plan', metas: 'goals', verMais: 'see more', verMenos: 'see less',
    ultimas: 'latest bets', exposicao: 'exposure', livre: 'free', semAposta: 'no bets yet', registrar: 'add a bet', novaAposta: '+ bet',
    pendentes: 'open', liquidadas: 'settled', todas: 'all', buscar: 'search team, competition, market or code', limpar: 'clear', filtros: 'filters',
    salvar: 'save', cancelar: 'cancel', apagar: 'delete', editar: 'edit', duplicar: 'duplicate', liquidar: 'settle', confirmar: 'confirm', fechar: 'close', voltar: 'back', completar: 'add details', mais2: 'more',
    casa: 'book', esporte: 'sport', competicao: 'competition', fase: 'stage', confronto: 'matchup', timeA: 'team / player A', timeB: 'team / player B', mercado: 'market', selecao: 'selection', linha: 'line', odd: 'odds', stake: 'stake', tipo: 'type', dataHora: 'bet date and time', aoVivo: 'live', preJogo: 'pre-match', freebet: 'free bet', comentario: 'note', codigo: 'code', cripto: 'crypto amount', moedaCripto: 'coin', titulo: 'title',
    simples: 'single', multipla: 'parlay', criar: 'bet builder', perna: 'leg', addPerna: '+ leg', oddTotal: 'total odds',
    st_pend: 'open', st_green: 'won', st_red: 'lost', st_void: 'void', st_hg: 'half won', st_hr: 'half lost', st_co: 'cash out', st_cop: 'partial cash out', st_ref: 'refund', st_canc: 'cancelled',
    lucro: 'profit', yield: 'yield', roi: 'ROI', acerto: 'hit rate', acertoEsp: 'expected hit rate', diferenca: 'difference', oddMedia: 'avg odds', oddPond: 'weighted odds', stakeMedia: 'avg stake', nApostas: 'bets', maiorGreen: 'biggest win', maiorRed: 'biggest loss', drawdown: 'max drawdown', recuperacao: 'recovery', seqW: 'longest win streak', seqL: 'longest losing streak', seqAtual: 'current streak', volume: 'turnover',
    semanal: 'weekly', mensal: 'monthly', semestral: 'half-year', anual: 'yearly', personalizado: 'custom', tudo: 'all', de: 'from', ate: 'to',
    porEsporte: 'sport', porComp: 'competition', porMercado: 'market', porOdd: 'odds range', porTipo: 'type', porEquipe: 'team', porCasa: 'book',
    linhaBanca: 'bankroll over time', calendario: 'calendar', distribuicao: 'turnover split', relatorio: 'PDF report',
    gradeTop: 'top competitions only', amanha: 'tomorrow', forma: 'form', h2h: 'head to head', mercadoValor: 'value market', oddRef: 'ref. odds', impl: 'odds imply', estim: 'data says', confirmar2: 'to be confirmed', atualizada: 'updated', fontes: 'sources',
    semana: 'week', modo: 'mode', operar: 'trade', leve: 'light', folga: 'off', foco: 'focus sports', limite: 'bet limit', nota: 'note', seguiu: 'did I follow the plan?', sim: 'yes', emParte: 'partly', nao: 'no', lembretes: 'reminders', stopDia: 'daily stop', stopSemana: 'weekly stop',
    deposito: 'deposit', saque: 'withdrawal', bonus: 'book bonus', fbRecebida: 'free bet received', ajuste: 'adjustment', depInicial: 'opening balance', movimento: '+ entry', valor: 'amount', saldo: 'balance',
    conta: 'account', casas: 'books', idioma: 'language', moeda: 'currency', fuso: 'time zone', tema: 'theme', auto: 'auto', claro: 'light', escuro: 'dark', alertas: 'alerts', stakePad: 'default stake (% of bankroll)', notificacoes: 'notifications', agente: 'external agent', plano: 'plan', exportar: 'export', termos: 'terms and responsible gambling',
    gratis: 'free', pro: 'pro', assinar: 'subscribe', print: 'read screenshot', voz: 'dictate bet', rascunhos: 'drafts to review', conferir: 'review', aviso: 'notice',
    a_reds: 'losing streak', a_stake: 'stake above normal', a_exp: 'high exposure', a_lim: 'daily limit or stop'
  };
  var ES = {
    inicio: 'inicio', apostas: 'apuestas', analise: 'análisis', grade: 'cartelera', mais: 'más', planner: 'planner', caixa: 'caja', config: 'ajustes', planos: 'planes',
    banca: 'banca', saldoCasa: 'saldo por casa', hoje: 'hoy', emJogo: 'en juego', planoHoje: 'plan de hoy', metas: 'metas', verMais: 'ver más', verMenos: 'ver menos',
    ultimas: 'últimas apuestas', exposicao: 'exposición', livre: 'libre', semAposta: 'aún no hay apuestas', registrar: 'registrar apuesta', novaAposta: '+ apuesta',
    pendentes: 'pendientes', liquidadas: 'liquidadas', todas: 'todas', buscar: 'buscar equipo, torneo, mercado o código', limpar: 'limpiar', filtros: 'filtros',
    salvar: 'guardar', cancelar: 'cancelar', apagar: 'borrar', editar: 'editar', duplicar: 'duplicar', liquidar: 'liquidar', confirmar: 'confirmar', fechar: 'cerrar', voltar: 'volver', completar: 'completar detalles', mais2: 'más',
    casa: 'casa', esporte: 'deporte', competicao: 'competición', fase: 'fase', confronto: 'partido', timeA: 'equipo / jugador A', timeB: 'equipo / jugador B', mercado: 'mercado', selecao: 'selección', linha: 'línea', odd: 'cuota', stake: 'stake', tipo: 'tipo', dataHora: 'fecha y hora de la apuesta', aoVivo: 'en vivo', preJogo: 'prepartido', freebet: 'apuesta gratis', comentario: 'nota', codigo: 'código', cripto: 'monto en cripto', moedaCripto: 'moneda', titulo: 'título',
    simples: 'simple', multipla: 'combinada', criar: 'crear apuesta', perna: 'selección', addPerna: '+ selección', oddTotal: 'cuota total',
    st_pend: 'pendiente', st_green: 'ganada', st_red: 'perdida', st_void: 'anulada', st_hg: 'medio ganada', st_hr: 'medio perdida', st_co: 'cashout', st_cop: 'cashout parcial', st_ref: 'reembolso', st_canc: 'cancelada',
    lucro: 'ganancia', yield: 'yield', roi: 'ROI', acerto: 'acierto', acertoEsp: 'acierto esperado', diferenca: 'diferencia', oddMedia: 'cuota media', oddPond: 'cuota ponderada', stakeMedia: 'stake medio', nApostas: 'apuestas', maiorGreen: 'mayor ganancia', maiorRed: 'mayor pérdida', drawdown: 'drawdown máximo', recuperacao: 'recuperación', seqW: 'mejor racha', seqL: 'peor racha', seqAtual: 'racha actual', volume: 'volumen',
    semanal: 'semanal', mensal: 'mensual', semestral: 'semestral', anual: 'anual', personalizado: 'personalizado', tudo: 'todo', de: 'desde', ate: 'hasta',
    porEsporte: 'deporte', porComp: 'competición', porMercado: 'mercado', porOdd: 'rango de cuota', porTipo: 'tipo', porEquipe: 'equipo', porCasa: 'casa',
    linhaBanca: 'evolución de la banca', calendario: 'calendario', distribuicao: 'distribución del volumen', relatorio: 'informe PDF',
    gradeTop: 'solo competiciones top', amanha: 'mañana', forma: 'forma', h2h: 'cara a cara', mercadoValor: 'mercado con valor', oddRef: 'cuota ref.', impl: 'la cuota paga', estim: 'según datos', confirmar2: 'por confirmar', atualizada: 'actualizada', fontes: 'fuentes',
    semana: 'semana', modo: 'modo', operar: 'operar', leve: 'ligero', folga: 'descanso', foco: 'deportes foco', limite: 'límite de apuestas', nota: 'nota', seguiu: '¿seguí el plan?', sim: 'sí', emParte: 'en parte', nao: 'no', lembretes: 'recordatorios', stopDia: 'stop diario', stopSemana: 'stop semanal',
    deposito: 'depósito', saque: 'retiro', bonus: 'bono de la casa', fbRecebida: 'apuesta gratis recibida', ajuste: 'ajuste', depInicial: 'saldo inicial', movimento: '+ movimiento', valor: 'monto', saldo: 'saldo',
    conta: 'cuenta', casas: 'casas', idioma: 'idioma', moeda: 'moneda', fuso: 'huso horario', tema: 'tema', auto: 'automático', claro: 'claro', escuro: 'oscuro', alertas: 'alertas', stakePad: 'stake estándar (% de la banca)', notificacoes: 'notificaciones', agente: 'agente externo', plano: 'plan', exportar: 'exportar', termos: 'términos y juego responsable',
    gratis: 'gratis', pro: 'pro', assinar: 'suscribirse', print: 'leer captura', voz: 'dictar apuesta', rascunhos: 'borradores para revisar', conferir: 'revisar', aviso: 'aviso',
    a_reds: 'rachas de pérdidas', a_stake: 'stake por encima de lo normal', a_exp: 'exposición alta', a_lim: 'límite del día o stop'
  };
  var D = { 'pt-BR': PT, en: EN, es: ES };
  root.GPI = {
    LANGS: [['pt-BR', 'Português (Brasil)'], ['en', 'English'], ['es', 'Español']],
    lang: 'pt-BR',
    t: function (k) { var d = D[root.GPI.lang] || PT; return d[k] != null ? d[k] : (PT[k] != null ? PT[k] : k); }
  };
})(window);
