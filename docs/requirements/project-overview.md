# Visão geral do projeto — Takamiya

## 1. Introdução

O Takamiya é um bot para Discord voltado ao monitoramento de jogos, preços, promoções, lançamentos e conteúdos adicionais, oferecendo notificações personalizadas de acordo com os interesses de cada usuário.

O projeto busca centralizar informações provenientes de diferentes plataformas de distribuição digital de jogos, reduzindo a necessidade de consultas manuais e permitindo que os jogadores acompanhem oportunidades relevantes diretamente pelo Discord.

## 2. Objetivo geral

Desenvolver uma solução automatizada, modular e de baixo custo para monitoramento de jogos e distribuição de notificações personalizadas.

## 3. Objetivos específicos

- Monitorar preços e promoções de jogos.
- Permitir a criação de listas de desejos individuais.
- Enviar notificações personalizadas pelo Discord.
- Permitir a definição de preços-alvo.
- Manter um histórico das alterações de preços observadas.
- Integrar bibliotecas de jogos dos usuários, respeitando as limitações e políticas das plataformas.
- Monitorar conteúdos adicionais (DLCs).
- Auxiliar na descoberta de jogos gratuitos, demonstrações e lançamentos.
- Evitar notificações repetitivas e consultas externas desnecessárias.
- Buscar a manutenção de uma infraestrutura com custo mensal zero.

## 4. Público-alvo

Jogadores que utilizam o Discord e desejam acompanhar preços, promoções e novidades relacionadas aos seus jogos favoritos.

Inicialmente, o sistema será desenvolvido para uma comunidade de pequeno porte, considerando aproximadamente 50 membros e cinco usuários ativos.

## 5. Plataformas

A Steam será a primeira plataforma integrada ao sistema.

A integração com Epic Games está prevista para versões posteriores. PlayStation Network e Xbox serão avaliados futuramente, conforme a viabilidade técnica e a disponibilidade das respectivas integrações.

## 6. Diretrizes arquiteturais

O Takamiya adotará um monólito modular com Clean Architecture pragmática, utilizando TypeScript, NestJS Standalone, PostgreSQL, TypeORM e Discord.js.

A arquitetura priorizará:

- Separação de responsabilidades.
- Baixo acoplamento.
- Comunicação direta entre módulos.
- Testabilidade.
- Segurança.
- Simplicidade operacional.
- Manutenibilidade.
- Eficiência no consumo de recursos.

Não está prevista a utilização inicial de microserviços, Redis, RabbitMQ ou barramentos internos de eventos.

## 7. Produto mínimo viável

O MVP será entregue na versão v0.3.0 e contemplará a integração inicial com Discord e Steam, gerenciamento de usuários e servidores, catálogo de jogos, monitoramento de preços, listas de desejos e notificações de promoções.

As integrações de contas, bibliotecas, DLCs e descoberta de jogos serão implementadas em versões posteriores.

## 8. Estado do projeto

A configuração técnica está concluída e validada localmente e pelo GitHub Actions; Foundation CI #5 aprovado conforme confirmação do responsável. O planejamento está documentado; PD01–PD07 foram resolvidas e aprovadas. Totais: 92 RF, 84 RNF, 150 RN, 18 ADRs e 12 diagramas. As [adequações técnicas futuras](../database/database-model.md#adequações-físicas-futuras--não-implementadas) não estão implementadas.

Entidades TypeORM e migrations de negócio ainda não foram implementadas. As tabelas serão implementadas progressivamente nos respectivos módulos; o SQL versionado é referência de modelagem. A próxima etapa é 01.13 — Discord Developer Portal, somente mediante autorização explícita. Mantido o marco 01.12.2 — PAUSE: Environment Ready.
