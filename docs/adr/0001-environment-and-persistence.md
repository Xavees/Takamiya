# ADR 0001 — Configuração e persistência da fundação

Estado: fundação técnica concluída e validada; Foundation CI #5 aprovado conforme confirmação do responsável. PAUSE — Environment Ready preservada.

## Contexto e decisões preservadas

Node 24/npm 11, NestJS 11 Standalone sem HTTP, TypeScript strict/ES2023/NodeNext,
monólito modular e Clean Architecture pragmática. A comunicação entre módulos
continuará direta, sem Event Bus, brokers ou microserviços. PostgreSQL permanece
na major 18. Oxlint, Prettier e Vitest permanecem as ferramentas de qualidade.

## Decisões desta etapa técnica

- Zod valida somente NODE_ENV e parâmetros da conexão PostgreSQL; não se adicionam
  variáveis Discord/Steam sem uso. O carregamento local usa --env-file-if-exists do
  Node, sem dependência direta de dotenv ou @nestjs/config.
- Nomes dos bancos são fixos por ambiente: takamiya_dev, takamiya_test e takamiya.
  A configuração rejeita combinações de ambiente, banco e role divergentes.
- Uma role de execução e uma role dona do schema app para migrations em cada
  ambiente. A aplicação não usa a conta administrativa da imagem PostgreSQL.
- TypeORM tem synchronize, dropSchema, migrationsRun e installExtensions falsos.
  Sem entidades e sem migrations de negócio nesta tarefa.
- Pool padrão de duas conexões, limitado entre uma e cinco; testes utilizam uma.
  Uma tentativa de conexão, com timeout padrão de cinco segundos, sem retries
  demorados que escondam configuração inválida.
- CLI trabalha com JavaScript compilado, produzindo migrations TypeScript em src.
  Não se adicionam ts-node ou outro transpiler para esse fluxo.
- Logs de falhas não incluem erro original ou entradas Zod. O wrapper de
  migrations captura a saída do driver e não imprime SQL ou conexão em falhas.
- Testes com banco verificam configuração e identidade real no servidor; os
  testes implementados usam apenas leituras, sem limpeza destrutiva de tabelas.
- A05, incluindo digests de imagens, permanece adiado para a primeira release.

## Consequências e limitações

Instalação, lockfile, check e validações operacionais da fundação foram concluídos; a execução do Foundation CI #5 foi aprovada conforme confirmação do responsável. Entidades e migrations de negócio ainda não foram implementadas. O script de inicialização não é aplicado a volumes previamente
inicializados. Mudanças administrativas nesses volumes exigem autorização
específica, revisão e backup; esta tarefa não as executa.

Credenciais administrativas e de migrations não são fornecidas ao serviço de
aplicação em produção. No desenvolvimento, .env faz parte do workspace confiável,
e o usuário que lê esse arquivo tem acesso aos segredos locais nele colocados.
