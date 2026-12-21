SPOTIFIEUR PARA IPHONE — VERSÃO EXPERIMENTAL

O que funciona:
- Instalação como app web (PWA) quando publicado em um endereço HTTPS.
- Adicionar arquivos de áudio do iPhone pelo seletor de arquivos.
- Biblioteca local salva no armazenamento do navegador (IndexedDB).
- Reprodução, pausa, avançar, voltar e busca.
- Importação simples de CSV de playlists do Spotify como lista de metadados.

Limitações importantes:
- Não é o aplicativo Android original convertido.
- Não faz login no Spotify, não transmite o catálogo Spotify e não baixa músicas protegidas.
- CSV importa nomes/artistas, não o áudio. Para tocar, adicione os arquivos de áudio que você possui.
- O armazenamento do Safari pode ser limpo pelo iOS; mantenha cópias dos arquivos originais.
- Reprodução em segundo plano e comportamento offline podem variar conforme iOS/Safari.

COMO INSTALAR NO IPHONE:
1. Publique o conteúdo desta pasta em um serviço de hospedagem HTTPS (por exemplo, GitHub Pages).
2. Abra o endereço publicado no Safari do iPhone.
3. Toque em Compartilhar > Adicionar à Tela de Início.
4. Abra pelo ícone criado.

Para desenvolvimento local, um servidor HTTPS é necessário para o service worker/PWA.
