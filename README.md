# Growth Map | Grupo Propenza — Landing Page Oficial

Landing page de alta conversão para captação do **Growth Map** (estudo de mercado e tráfego vendido por R$ 1.500 para empresas que faturam a partir de R$ 80 mil/mês).

Desenvolvida com a identidade visual oficial do **Grupo Propenza** (`#131227`, dourado gradiente `#d7af6f` / `#f1e8d4`, tipografia Gilroy/Poppins, sem bordas arredondadas exceto badges de cápsula circular).

---

## 🚀 Estrutura de Arquivos e Variantes A/B

A página principal conta com switcher em tempo real e 4 arquivos dedicados para testes de mídia e anúncios:

- `index.html`: Página principal com suporte dinâmico a variantes via query parameter (`?v=A`, `?v=B`, `?v=C`, `?v=D`) e modal via hash `#candidatura`.
- `versao-a.html`: **Versão A (Dor do retorno)** — *"Você investe em marketing todo mês. Sabe dizer exatamente o que volta?"*
- `versao-b.html`: **Versão B (Dor da decisão)** — *"Quanto investir em marketing e em quais canais? Pare de decidir no achismo."*
- `versao-c.html`: **Versão C (Validar o trabalho atual)** — *"Seu marketing está sendo bem feito? Descubra com uma análise independente."*
- `versao-d.html`: **Versão D (Planejamento 2027)** — *"Entenda de uma vez o que fazer com o seu marketing para vender no digital em 2027."* (com adaptação do entregável 07 para *Plano de marketing e captação para 2027*).

---

## 🏛️ As 12 Dobras

1. **Hero**: 4 variantes com switcher, badges cápsula e carrossel infinito de clientes oficiais.
2. **O primeiro passo**: Antes de executar, é preciso saber onde você está (3 cards de momentos de contratação).
3. **O que o estudo analisa**: Dados internos (operação) vs Dados externos (mercado/SEO/concorrência) + chips de perguntas respondidas.
4. **Para quem é**: Qualificação de faturamento (a partir de R$ 80 mil/mês) vs desqualificação (ideias/avulso).
5. **Como funciona**: Linha do tempo de 8 etapas (Candidatura até Depois da apresentação).
6. **O que você recebe**: 8 entregáveis com reveal progressivo no scroll + caixa de dossiê PDF e reunião gravada.
7. **Prova e clientes**: Galeria com lightbox em tela cheia dos relatórios com dados confidenciais tarjados + carrossel monocromático de alta legibilidade.
8. **A especialista**: Apresentação de Aiesa Propenza com citação oficial e dados de autoridade.
9. **Quem é o Grupo Propenza**: As 4 unidades verticais (*StayHosting*, *EloSaaS*, *BaseB2B*, *NexoCommerce*) + faixa de outros nichos.
10. **Investimento**: Card de ancoragem de R$ 1.500, itens inclusos e ausência estrita de promessas de reembolso.
11. **Perguntas frequentes**: Acordeão completo com as 6 dúvidas estratégicas respondidas textualmente.
12. **CTA final e rodapé**: Fechamento com dados institucionais, link para propenza.com.br, WhatsApp e CNPJ 48.089.280/0001-82.

---

## 📝 Formulário em Pop-up (Modal)

- Todos os botões da página acionam o mesmo modal.
- Abertura direta via hash `#candidatura`.
- Campos obrigatórios com validação em tempo real e tracking de UTMs e variantes.
- Tela de confirmação integrada pós-envio com roteamento conforme a faixa de faturamento.
