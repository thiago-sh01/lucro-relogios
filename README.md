# Lucro dos Relógios

Site para controlar a revenda de relógios: cadastro com foto, condição e itens que acompanham, registro de venda por canal (Mercado Livre Clássico/Premium, OLX, Clock Hub, venda direta) com a taxa descontada automaticamente, e painel com total investido, faturamento bruto e lucro.

- Hospedagem: GitHub Pages (arquivos estáticos).
- Dados, login e fotos: Supabase.

## Configuração
1. No Supabase, rode `supabase/setup.sql` no SQL Editor.
2. Crie seu usuário em Authentication → Users e desligue novos cadastros.
3. Preencha `config.js` com a Project URL e a chave anon/publishable.

## Taxas padrão (editáveis na aba Taxas)
- Mercado Livre (Joias e Relógios): Clássico 12,5%, Premium 17,5%; custo fixo abaixo de R$ 79.
- OLX: venda padrão grátis; Frete Grátis R$ 29,90; Frete Grátis + Parcelamento R$ 29,90 + 5%.
- Clock Hub: 15%.
