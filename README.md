# Chat Demo

Um pequeno site de chat de demonstração (frontend) que usa `localStorage` para simular cadastro/login, lista de amigos e status online.

Funcionalidades:
- Registro e login (se tentar registrar um usuário já existente, a interface sugere fazer login)
- Barra de pesquisa que filtra amigos adicionados
- Lista de amigos com indicador de online/offline
- Adicionar e remover amigos (adiciona amizade mútua)
- Sincroniza estado entre abas via `storage` events

Como usar:
1. Abra `chat.html` no navegador (duplo-clique ou arraste para uma aba).
2. Registre um novo usuário ou use os usuários de exemplo: `alice`, `bob`, `carol` (senha: `123`).
3. Após login, use "Adicionar amigo" para buscar por nome e adicionar.
4. Abra outra aba com o mesmo arquivo para ver sincronização de estado (login/logout altera status online).

Observações:
- Esta é uma demo frontend apenas — não há backend real nem criptografia de senhas.
- Para produção, implemente um backend seguro, autenticação real e armazenamento protegido.
