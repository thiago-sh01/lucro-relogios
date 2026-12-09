# Lucro dos Relógios

Site para controlar a revenda de relógios: cadastro com foto, condição e itens que acompanham, registro de venda por canal (Mercado Livre Clássico/Premium, OLX, Clock Hub, venda direta) com a taxa descontada automaticamente, e painel com total investido, faturamento bruto e lucro.

- Hospedagem: GitHub Pages (arquivos estáticos).
- Dados, login e fotos: Supabase.

## Demonstração
Abra **https://thiago-sh01.github.io/lucro-relogios/** e clique em **Ver demonstração (sem login)**.
A demonstração usa dados fictícios guardados só no navegador: nada é salvo no Supabase e a melhoria de fotos com IA fica desligada. Ao sair, tudo volta ao original.

## Tecnologias
- Front-end: HTML, CSS e JavaScript puro, sem framework (`index.html`).
- Supabase: login (Auth), banco PostgreSQL com Row Level Security (cada usuário só acessa os próprios dados), Storage privado para as fotos e uma Edge Function em TypeScript (`supabase/functions/melhorar-foto`) que chama a API do Photoroom sem expor a chave no site.
- Modo demonstração: `demo.js` imita o cliente do Supabase em memória.

## Configuração
1. No Supabase, rode `supabase/setup.sql` no SQL Editor.
2. Crie seu usuário em Authentication → Users e desligue novos cadastros.
3. Preencha `config.js` com a Project URL e a chave anon/publishable.

## Taxas padrão (editáveis na aba Taxas)
- Mercado Livre (Joias e Relógios): Clássico 12,5%, Premium 17,5%; custo fixo abaixo de R$ 79.
- OLX: venda padrão grátis; Frete Grátis R$ 29,90; Frete Grátis + Parcelamento R$ 29,90 + 5%.
- Clock Hub: 15%.
