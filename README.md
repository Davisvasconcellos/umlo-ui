# UMLO — Uma Mão Lava Outra

UMLO é uma plataforma de computação distribuída para processamento de IA,
onde usuários contribuem com recursos ociosos e recebem capacidade em troca.

Mas o objetivo vai além da tecnologia:

> Transformar capacidade computacional ociosa em impacto real.

---

# 🌍 PROPÓSITO

UMLO nasce com uma ideia simples:

Milhares de computadores ficam ociosos todos os dias.  
Ao mesmo tempo, projetos importantes deixam de avançar por falta de recursos.

UMLO conecta esses dois lados.

> Infraestrutura de IA para gerar impacto.

---

# 💡 O QUE ISSO SIGNIFICA NA PRÁTICA

- Usuários contribuem com CPU, GPU ou créditos de API
- A rede distribui tarefas automaticamente
- Projetos podem utilizar essa capacidade para:
  - pesquisa
  - educação
  - iniciativas sociais
  - open source

E quem contribui, também é ajudado quando precisar.

---

# 🔁 MODELO: UMA MÃO LAVA OUTRA

- Você contribui quando está ocioso  
- A rede te ajuda quando você precisa  
- Sem desperdício, sem centralização  

---

# 🎯 OBJETIVO DO PROJETO

Criar uma rede acessível e escalável de processamento de IA que:

- reduza o desperdício de recursos computacionais
- democratize o acesso à capacidade de IA
- permita que qualquer pessoa contribua com poucos cliques
- direcione parte da rede para projetos de impacto

---

# 🧠 VISÃO

UMLO não é apenas um cliente de IA.

É uma infraestrutura colaborativa onde:

- capacidade vira moeda
- contribuição vira acesso
- tecnologia gera impacto

---

# 🖥️ CLIENTE DESKTOP

O cliente desktop (Electron) é responsável por:

- gerenciar a contribuição do usuário
- executar tarefas localmente
- monitorar uso de recursos
- exibir métricas e impacto gerado

---

# 🔁 FORMAS DE CONTRIBUIÇÃO

## 1. Processamento local
- uso de CPU/GPU com LLMs locais

## 2. Créditos de API (opcional)
- uso de tokens que iriam expirar
- distribuição automática para evitar desperdício
- controle total do usuário

---

# ⚙️ MECÂNICA DE TOKENS

- usuários acumulam créditos ao contribuir
- créditos são usados para consumir a rede
- sistema evita desperdício:
  - distribuição inteligente antes da expiração
  - ajuste automático diário

---

# 🧩 UI (ESTA PASTA)

Interface estática otimizada para Electron.

## Tecnologias
- HTML5
- Tailwind CSS (CDN)
- Alpine.js (CDN)
- JavaScript puro

## Características
- leve (~56kb)
- sem build
- rápida
- fácil de integrar

---

# 📁 ESTRUTURA

umlo_static/
├── pages/
│   ├── login.html
│   ├── index.html
│   ├── config.html
│   └── stats.html
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── img/

---

# 🔌 ELECTRON

Carregamento direto:

```js
mainWindow.loadFile('pages/index.html')