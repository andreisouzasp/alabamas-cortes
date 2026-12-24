# 💈 Alabama's Cortes — Landing Page Oficial

Landing page responsiva e moderna desenvolvida para a barbearia **Alabama's Cortes**, localizada no Jardim Morada do Sol, em Indaiatuba - SP. O projeto combina estética editorial clássica e contemporânea em **preto profundo**, **branco/off-white** e **dourado metálico**, com foco em conversão direta para agendamento via WhatsApp.

🔗 **Demonstração ao Vivo:** [https://alabamascortes.vercel.app](https://alabamascortes.vercel.app)

---

## ✨ Funcionalidades

- **Header Fixo com Glassmorphism:** Navegação rápida entre seções, acesso ao Instagram oficial (`@alabamascortes`), menu mobile responsivo (drawer) e botão de agendamento rápido.
- **Tabela de Serviços & Agendamento em 1 Clique:** Exibição clara dos 6 serviços da barbearia com botões que abrem o WhatsApp já com a mensagem personalizada do serviço escolhido.
- **Calculadora Interativa ("Monte seu Combo"):** Permite marcar múltiplos serviços, visualizar a soma do valor total em tempo real e enviar o pedido completo diretamente para o WhatsApp.
- **Galeria Filtrável & Lightbox:** Portfólio real organizado nas abas **Todos (10)**, **Adulto (6)** e **Infantil (4)**, com visualização ampliada (modal) e navegação por botões ou teclado (`Esc`, `←`, `→`).
- **Localização Integrada:** Endereço completo com atalhos diretos para traçar rotas no **Google Maps** e no **Waze**.
- **Animações Suaves & Mobile-First:** Efeitos de entrada no scroll com `IntersectionObserver` e layout otimizado para smartphones sem overflow horizontal.

---

## 📋 Serviços & Valores Configurados

| Serviço | Valor |
| :--- | :---: |
| **Cabelo** | R$ 40 |
| **Barba** | R$ 35 |
| **Sobrancelha** | R$ 10 |
| **Pezinho** | R$ 15 |
| **Bigode** | R$ 5 |
| **Pigmentação** | R$ 20 |

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**
- **CSS3 Customizado** (`styles.css` com variáveis CSS, gradientes metálicos e transições)
- **Tailwind CSS** (via CDN)
- **JavaScript Vanilla (ES6+)** (`script.js` modularizado sem dependências externas)
- **Google Fonts:** *Cormorant Garamond* (títulos) e *Plus Jakarta Sans* (textos e preços com `tabular-nums`)
- **Hospedagem:** Vercel

---

## 📁 Estrutura de Pastas

```text
alabamas-cortes/
├── index.html          # Estrutura principal da landing page
├── styles.css          # Estilos personalizados, paleta e animações
├── script.js           # Lógica do menu mobile, combo, galeria e lightbox
├── README.md           # Documentação do projeto
└── assets/             # Mídias locais da barbearia
    ├── logo.png
    ├── adulto-1.jpg
    ├── adulto-2.jpg
    ├── adulto-3.jpg
    ├── adulto-4.jpg
    ├── adulto-5.jpg
    ├── adulto-6.jpg
    ├── infantil-1.jpg
    ├── infantil-2.jpg
    ├── infantil-3.jpg
    └── infantil-4.jpg
```

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone [https://github.com/andreisouzasp/alabamascortes.git](https://github.com/andreisouzasp/alabamascortes.git)
   ```
2. Acesse a pasta do projeto e abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão **Live Server** no VS Code).

---

## 📍 Informações da Barbearia

- **Site Oficial:** [alabamascortes.vercel.app](https://alabamascortes.vercel.app)
- **Endereço:** Rua Silvio Candello, 644 - Jardim Morada do Sol, Indaiatuba - SP, 13348-342
- **Instagram:** [@alabamascortes](https://instagram.com/alabamascortes)
- **WhatsApp:** [(19) 99219-8625](https://api.whatsapp.com/send?phone=5519992198625)

---

## 👨‍💻 Autor

Desenvolvido por **Andrei Souza** — [@andreisouzasp](https://github.com/andreisouzasp)