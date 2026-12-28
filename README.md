# WLRamos CRM

CRM inteligente e plataforma de prospecção comercial da **WLRamos.dev**.

## Visão do produto

O WLRamos CRM centraliza a operação comercial em uma única plataforma. A **WLRamos AI** é um módulo nativo do sistema, responsável por apoiar pesquisas, análises, geração de documentos e automações supervisionadas.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL, Auth e Row Level Security)
- OpenAI Responses API com tool/function calling no servidor

## Módulos planejados

- Dashboard comercial
- Empresas e clientes
- Prospecção por nicho e região
- Análise de presença digital
- Propostas comerciais personalizadas em PDF
- Central de conversas
- Funil de vendas
- Documentos
- WLRamos AI
- Configurações e auditoria

## Princípios de arquitetura

1. A aplicação web e a WLRamos AI fazem parte do mesmo produto.
2. Segredos e chaves de API ficam exclusivamente no servidor.
3. A IA acessa dados por ferramentas internas validadas no backend, nunca por acesso irrestrito ao banco.
4. O Supabase deve usar Row Level Security (RLS) nas tabelas expostas.
5. Ações externas — como enviar mensagens ou propostas — exigem aprovação explícita.
6. A IA não deve excluir registros.
7. Operações comerciais relevantes devem manter trilha de auditoria.
8. Integrações com plataformas externas respeitam as APIs, permissões e limites oficiais.

## Desenvolvimento local

Requisitos: Node.js LTS, npm e um projeto Supabase.

```bash
npm install
npm run dev
```

Configure as variáveis em `.env.local`. Consulte `.env.example` para os nomes esperados. Nunca inclua credenciais reais no Git.

## Status

**Fase inicial:** fundação do projeto e definição da arquitetura. Os módulos serão implementados incrementalmente, com validação funcional a cada etapa.
