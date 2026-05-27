# 📘 Diário de Bordo — Otimização de Performance Web

## 📖 Sobre o Projeto

O projeto **Diário de Bordo** é uma aplicação web simples desenvolvida com HTML, CSS e JavaScript puro, permitindo adicionar, visualizar e remover registros de atividades diárias.

O objetivo desta atividade foi aplicar técnicas de otimização de performance, acessibilidade e SEO utilizando ferramentas como Lighthouse e Chrome DevTools.

---

# 🎯 Objetivo da Atividade

Realizar uma análise de performance da aplicação, identificar gargalos e aplicar melhorias que aumentassem a qualidade da experiência do usuário e as métricas do Lighthouse.

---

# 🛠 Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript
* LocalStorage
* Service Worker
* Lighthouse
* Chrome DevTools

---

# 🔍 Análise Inicial

A análise inicial foi realizada utilizando o Lighthouse no Google Chrome com simulação de dispositivo mobile e rede 4G lenta.

## 📊 Resultados Iniciais

| Métrica               | Pontuação |
| --------------------- | --------- |
| Performance           | 95        |
| Acessibilidade        | 77        |
| Práticas Recomendadas | 100       |
| SEO                   | 90        |

---

# ⚠ Gargalos Identificados

Durante a auditoria inicial foram encontrados alguns problemas que afetavam acessibilidade e SEO:

* Campos de formulário sem labels associadas
* Ausência de landmark principal (`main`)
* Contraste de cores insuficiente
* Ausência de meta description
* Pequenas tarefas longas na thread principal

---

# 🚀 Melhorias Aplicadas

## ♿ Acessibilidade

* Adição de labels em todos os campos do formulário
* Inclusão da tag semântica `main`
* Adição de `aria-label` no botão de exclusão
* Melhoria do contraste de cores
* Ajuste de foco visual em inputs e botões

## 🔎 SEO

* Adição de meta description
* Melhor organização semântica do HTML

## ⚡ Performance

* Estrutura leve utilizando JavaScript puro
* Remoção de código desnecessário
* Utilização de Service Worker
* Aplicação de boas práticas de carregamento

---

# 📈 Resultados Após as Otimizações

| Métrica               | Antes | Depois |
| --------------------- | ----- | ------ |
| Performance           | 95    | 100    |
| Acessibilidade        | 77    | 90     |
| Práticas Recomendadas | 100   | 100    |
| SEO                   | 90    | 100    |

---

# 📷 Comparativo Lighthouse

## Antes

![Antes](docs/antes.png)

---

## Depois

![Depois](docs/depois.png)

---

# 💡 Melhorias com Maior Impacto

As melhorias que mais impactaram os resultados da aplicação foram:

* Correção da acessibilidade dos formulários
* Adição de elementos semânticos
* Ajuste de contraste visual
* Inclusão de meta description
* Melhor organização estrutural do HTML

---

# ✅ Conclusão

A atividade permitiu compreender como pequenas melhorias podem gerar grande impacto em performance, acessibilidade e SEO.

O uso do Lighthouse facilitou a identificação de gargalos e mostrou a importância de boas práticas no desenvolvimento front-end para criar aplicações mais rápidas, acessíveis e otimizadas.
