# Maison Lumière - Landing Page

Uma landing page de luxo e alta conversão desenvolvida para o salão de beleza de alto padrão **Maison Lumière**.

O projeto foca em transmitir sofisticação, autoridade e exclusividade através de um design minimalista, paleta de cores direcionada ao requinte (Branco, Grafite e Dourado) e interações fluídas.

## 🚀 Tecnologias Utilizadas

Este projeto foi construído com as seguintes tecnologias:

- **[Next.js](https://nextjs.org/)** (App Router)
- **[React](https://react.dev/)**
- **[Tailwind CSS](https://tailwindcss.com/)**
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Framer Motion](https://www.framer.com/motion/)** (Para animações e transições)
- **[Lucide-React](https://lucide.dev/)** (Para ícones)

## 🎨 Funcionalidades de Design & UI

- **Animações ao Fazer Scroll**: Efeitos refinados de fade-in e scale garantem que a página "ganhe vida" e demonstre cuidado ao longo do conteúdo.
- **Tipografia Premium**: Uso combinado das fontes *Playfair Display* e *Inter*.
- **Otimização de Imagens**: Uso rigoroso do `next/image` garantindo leveza e carregamento rápido de fotos super-realistas de 8k (Geradas via I.A).
- **Design Responsivo**: Adaptado milimetricamente para um visual elegante em dispositivos móveis (*Mobile First*) e telas grandes (Desktop).
- **Call-To-Actions (CTAs) em Foco**: Diversos botões direcionados para agendamento rápido via WhatsApp.

## 💻 Como Rodar o Projeto Localmente

1. Clone ou baixe o projeto.
2. Acesse a pasta raiz utilizando o terminal.
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Abra o navegador em [http://localhost:3000](http://localhost:3000) (ou na porta indicada no terminal caso a 3000 esteja em uso).

## 🚀 Build de Produção

Para otimizar o projeto antes do envio (Deploy):
```bash
npm run build
```

## 🛠 Próximos Passos (Para Deploy)

- Substituir os links temporários (`href="https://wa.me/1234567890"`) pelo número de contato verdadeiro do salão nos arquivos `Hero.tsx`, `WhatsAppButton.tsx`, `Navbar.tsx` e `CtaFinal.tsx`.
- Hospedar na [Vercel](https://vercel.com) (Plataforma padrão para o Next.js).
