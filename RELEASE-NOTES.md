# BeninDJ Hub 0.17.0 — prática simplificada e textos formatados

- IDE sempre visível, com um painel inferior que alterna entre execução e verificação. Entradas à esquerda e console à direita.
- Executar usa os valores visíveis dos parâmetros; entradas de texto dispensam aspas. Chamadas próprias em JavaScript ficam em uma opção avançada recolhida.
- Valores de entrada são preservados entre questões. O debugger usa as mesmas entradas da execução.
- Navegação secundária agrupada em Mais opções, sem o dropdown de modos de execução e sem seletores duplicados de atividades.
- Correções de altura que escondiam botões da IDE e correção de Pedir ajuda em aulas de projeto.
- Enunciados e descrições aceitam código entre crases, negrito, itálico e referências visuais a botões com `[[Executar]]`. Código inline usa Fira Code e o mesmo destaque Dracula Pro da IDE.
- Professor com atalhos de formatação e prévia nos campos descritivos.
- Montagens locais separadas permitem executar Aluno e Professor simultaneamente.
- Esteiras publicam os pacotes diretamente nas releases, sem acumular cópias no armazenamento de artefatos do Actions.

Atualizar preserva códigos, aulas, progresso e experimentos locais. Para ver a formatação nos textos, o Aluno também precisa estar na 0.17.0 ou superior. Esta publicação não libera novas aulas às turmas.

Windows: instalador e portable, com manifestos assinados para o updater. macOS: DMG e ZIP para Apple Silicon e Intel; atualização manual no Mac.

## Histórico: 0.16.0

- Professor: questões e projetos abrem em Praticar com o gabarito editável na IDE, junto do enunciado, console, testes e debugger. Experimentos ficam privados e podem ser restaurados pelo histórico.
- Fila de revisão das 410 atividades com filtros, estudo relacionado, edição de enunciados e contratos, anotações e pareceres privados. Mudanças no conteúdo sinalizam revisões desatualizadas.
- Enunciado e descrição exibida ao aluno permanecem sincronizados nas edições. A visão do aluno continua recebendo somente o código inicial.
- Editor com tema original Dracula Pro, análise de sintaxe JavaScript, Fira Code e ligaturas, preferências de leitura, posição e histórico de edição.
- Execução com entradas editáveis e recuperação de tentativas anteriores. Ajustes na navegação e na apresentação de progresso e revisões de aulas.
- Registro de tempo ativo de estudo e prática, pausa, controle de inatividade e exportação dos registros.
- Notificações podem ser fechadas e avisos temporários desaparecem automaticamente.
- No Windows instalado, o updater verifica e baixa atualizações ao abrir. A instalação continua sendo uma ação explícita para preservar o trabalho em andamento.

As alterações do Professor salvas no acervo continuam privadas até o envio às turmas. Atualizar o aplicativo preserva os códigos e os dados locais. A edição Aluno inclui somente a aula Hello World, sem o acervo pago ou gabaritos.

Windows: instalador e portable. macOS: DMG e ZIP para Apple Silicon e Intel, acrescentados pela esteira nativa após a publicação Windows.

## Histórico: 0.15.0

- Revisão aprofundada das 46 aulas e 410 atividades, com contexto, entradas, saídas, exemplos, pré-requisitos e progressão explícitos.
- Avaliação de técnicas JavaScript por análise sintática, combinada com testes de comportamento. Alterações nos critérios pedem nova verificação, preservando o código salvo.
- Melhor cobertura de referências, mutação, callbacks, erros, fluxo assíncrono, concorrência, SQL, transações, sessões e logs.
- O cliente HTTP do laboratório agora permite escolher consulta ou criação e usa o corpo JSON informado.
- Cenários podem manter sessões nomeadas para conferir isolamento, revogação e escopo por usuário.
- Exportação independente com parser de técnicas, driver de recursos e entrada original preservada. Bancos, mocks e configuração funcionam fora do Electron sem instalar pacotes adicionais.
- Edição Aluno continua incluindo apenas Hello World. Aulas pagas e gabaritos permanecem no acervo do Professor.

Atualize o aplicativo antes de receber as novas revisões. As correções chegam às turmas que já tinham cada aula liberada; esta atualização não libera aulas futuras.

Seus códigos são mantidos. Aulas abertas oferecem salvar e aplicar a revisão; os exercícios com critérios alterados precisam ser verificados novamente. Observação do debugger, explicações e transferência continuam identificadas como avaliação acompanhada pelo professor.

Disponível para Windows (instalador e portable) e macOS (Apple Silicon e Intel). Os pacotes macOS são acrescentados pela esteira nativa após a publicação Windows.
