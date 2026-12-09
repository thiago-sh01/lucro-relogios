// Modo demonstração do Lucro dos Relógios.
// Dados fictícios, guardados só na memória do navegador: nada vai para o Supabase,
// ninguém precisa de login e a IA de fotos (que gasta créditos) fica desligada.
// Ao sair ou recarregar a página, tudo volta ao original.
(function () {
  const USER = { id: 'demo', email: 'demonstracao' };
  const foto = n => 'demo/relogio-' + n + '.svg';

  const RELOGIOS = [
    { id: 'demo-1', criado: '2026-08-20T12:00:00Z', modelo: 'Seiko 5 Automático 6309 (1981)', custo: 730, cond: 'Vintage',
      dataCompra: '2026-08-20', itens: ['pulseira', 'revisado', 'funcionando', 'marcas'],
      extras: [{ tipo: 'Revisão', valor: 120 }], obs: 'Comprado em leilão. Mostrador original, marcha conferida.', fotoPath: foto(1),
      venda: { preco: 1290, canal: 'ml', tipo: 'classico', taxa: 161.25, taxaPct: 12.5, taxaFixa: 0, taxaManual: false,
        frete: 45, liquido: 1083.75, lucro: 233.75, data: '2026-09-18' } },
    { id: 'demo-2', criado: '2026-09-02T12:00:00Z', modelo: 'Orient Bambino 1ª geração', custo: 420, cond: 'Usado',
      dataCompra: '2026-09-02', itens: ['revisado', 'funcionando'],
      extras: [{ tipo: 'Pulseira', valor: 60 }], obs: 'Pulseira de couro nova.', fotoPath: foto(2),
      venda: { preco: 790, canal: 'outro', tipo: null, taxa: 0, taxaPct: 0, taxaFixa: 0, taxaManual: false,
        frete: 32, liquido: 758, lucro: 278, data: '2026-10-05' } },
    { id: 'demo-3', criado: '2026-09-10T12:00:00Z', modelo: 'Mido Ocean Star Datoday', custo: 1150, cond: 'Vintage',
      dataCompra: '2026-09-10', itens: ['pulseira', 'revisado', 'funcionando', 'polido'],
      extras: [{ tipo: 'Revisão', valor: 180 }, { tipo: 'Polimento', valor: 90 }], obs: 'Calendário dia/data funcionando.', fotoPath: foto(3),
      venda: { preco: 2390, canal: 'clockhub', tipo: null, taxa: 358.5, taxaPct: 15, taxaFixa: 0, taxaManual: false,
        frete: 0, liquido: 2031.5, lucro: 611.5, data: '2026-10-27' } },
    { id: 'demo-4', criado: '2026-10-08T12:00:00Z', modelo: 'Seiko 7009 Automatic', custo: 280, cond: 'Vintage',
      dataCompra: '2026-10-08', itens: ['funcionando', 'marcas'], extras: [], obs: '', fotoPath: foto(4),
      venda: { preco: 520, canal: 'olx', tipo: 'frete', taxa: 29.9, taxaPct: 0, taxaFixa: 29.9, taxaManual: false,
        frete: 0, liquido: 490.1, lucro: 210.1, data: '2026-11-14' } },
    { id: 'demo-5', criado: '2026-10-21T12:00:00Z', modelo: 'Orient Crystal 21 Jewels', custo: 210, cond: 'Vintage',
      dataCompra: '2026-10-21', itens: ['revisado', 'funcionando'],
      extras: [{ tipo: 'Revisão', valor: 80 }], obs: '', fotoPath: foto(5),
      venda: { preco: 590, canal: 'ml', tipo: 'premium', taxa: 103.25, taxaPct: 17.5, taxaFixa: 0, taxaManual: false,
        frete: 25, liquido: 461.75, lucro: 171.75, data: '2026-12-03' } },
    { id: 'demo-6', criado: '2026-11-05T12:00:00Z', modelo: 'Mido Multifort Automático', custo: 980, cond: 'Vintage',
      dataCompra: '2026-11-05', itens: ['pulseira', 'revisado', 'funcionando'],
      extras: [{ tipo: 'Revisão', valor: 150 }], obs: 'Aguardando fotos para anunciar.', fotoPath: foto(6) },
    { id: 'demo-7', criado: '2026-11-19T12:00:00Z', modelo: 'Seiko Bell-Matic 4006', custo: 650, cond: 'Vintage',
      dataCompra: '2026-11-19', itens: ['funcionando', 'trocada'],
      extras: [{ tipo: 'Frete de compra', valor: 40 }], obs: 'Coroa não original (informar no anúncio).', fotoPath: foto(7) },
    { id: 'demo-8', criado: '2026-12-01T12:00:00Z', modelo: 'Citizen Automatic 21 Jewels', custo: 240, cond: 'Usado',
      dataCompra: '2026-12-01', itens: ['funcionando', 'marcas'], extras: [], obs: '', fotoPath: foto(8) },
  ];

  const CONFIG = {
    mlClassico: 12.5, mlPremium: 17.5, mlLimite: 79, mlFixo1: 6.25, mlFixo2: 6.5, mlFixo3: 6.75,
    olx: 0, olxFrete: 29.9, olxParc: 5, clockhub: 15, clockhubFixo: 0, outro: 0, margem: 25,
    ultimoBackup: '2026-12-08',
    despesas: [
      { id: 'demo-d1', data: '2026-09-10', cat: 'Ferramentas', desc: 'Kit para abrir caixa de relógio', valor: 149 },
      { id: 'demo-d2', data: '2026-10-02', cat: 'Embalagens', desc: 'Caixinhas e plástico bolha', valor: 85 },
      { id: 'demo-d3', data: '2026-11-08', cat: 'Anúncios', desc: 'Impulsionamento no Instagram', valor: 60 },
    ],
  };

  // Imita só a parte do cliente do Supabase que o site usa, tudo em memória.
  window.criarDemo = function () {
    const copia = v => JSON.parse(JSON.stringify(v));
    let relogios = RELOGIOS.map(r => { const d = copia(r); const id = d.id; delete d.id; return { id, data: d }; });
    let config = { data: copia(CONFIG) };
    const blobs = {};
    const ok = data => Promise.resolve({ data, error: null });
    const tabela = t => ({
      select() {
        const p = ok(t === 'relogios' ? relogios.map(r => copia(r)) : [copia(config)]);
        p.maybeSingle = () => ok(copia(config));
        return p;
      },
      upsert(row) {
        if (t === 'relogios') {
          const r = { id: row.id, data: copia(row.data) }, k = relogios.findIndex(x => x.id === row.id);
          k < 0 ? relogios.push(r) : (relogios[k] = r);
        } else config = { data: copia(row.data) };
        return ok(null);
      },
      delete() { return { eq(_col, id) { relogios = relogios.filter(x => x.id !== id); return ok(null); } }; },
    });
    return {
      demo: true,
      from: tabela,
      storage: { from: () => ({
        upload(path, blob) { blobs[path] = URL.createObjectURL(blob); return ok({ path }); },
        createSignedUrls(paths) {
          return ok(paths.map(p => ({ path: p, signedUrl: blobs[p] || (String(p).startsWith('demo/') ? new URL(p, document.baseURI).href : null) })));
        },
      }) },
      auth: {
        getSession: () => ok({ session: { access_token: 'demo', user: USER } }),
        signOut() { location.reload(); return ok(null); },
      },
    };
  };
  window.DEMO_USER = USER;
})();
