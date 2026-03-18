# UMLO Static UI

Esta é a versão estática da interface UMLO, reconstruída para ser leve e compatível com Electron.

## Tecnologias Utilizadas
- **HTML5** para estrutura semântica.
- **Tailwind CSS (via CDN)** para estilização moderna e responsiva.
- **Alpine.js (via CDN)** para lógica de interface e estados.
- **JavaScript Puro** para comportamentos globais.

## Estrutura de Arquivos
- `index.html`: Dashboard principal com controle de início/pausa.
- `login.html`: Tela de acesso via token.
- `config.html`: Configurações de hardware e automação.
- `stats.html`: Estatísticas detalhadas de performance e histórico.
- `app.js`: Lógica centralizada da aplicação baseada em Alpine.js.
- `styles.css`: Estilos customizados, variáveis de cores (Dark Mode) e animações.

## Como Visualizar
Basta abrir o arquivo `login.html` ou `index.html` diretamente em qualquer navegador moderno. Não é necessário servidor web ou processo de build.

## Integração com Electron
Esta versão foi projetada para ser carregada diretamente pelo Electron usando `mainWindow.loadFile('path/to/index.html')`.
