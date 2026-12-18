# Simulador Infornet: roteiro de teste e da aula

## 1. Antes da aula: publicar (uma vez só)

O site só existe depois de publicado na Vercel. O passo a passo completo está em `simulador/README.md`. Resumo:

1. **Código na branch certa.** O código está na branch `claude/gifted-meitner-4zwbb1`; a `main` ainda está vazia. Escolha uma opção:
   - juntar essa branch na `main` (pull request no GitHub), **ou**
   - na Vercel, em Settings → Environments → Production → Branch Tracking, trocar a branch de produção para `claude/gifted-meitner-4zwbb1`.
2. **Chave da API:** console.anthropic.com → API Keys → Create Key. Coloque um limite de gasto em Limits (sugestão: US$ 20).
3. **Projeto na Vercel:** Add New → Project → repositório INFORNET → Root Directory `simulador` → Framework Other.
4. **Variáveis (Environment Variables):**
   - `ANTHROPIC_API_KEY` = a chave do passo 2
   - `CODIGO_TURMA` = o código que os alunos vão digitar (ex.: `INFORNET2026`)
   - `SENHA_INSTRUTOR` = a senha da área do instrutor
5. **Deploy.** Anote o endereço que aparecer (ex.: `simulador-infornet.vercel.app`).
6. **Banco de dados:** Storage → Create Database → Upstash Redis (gratuito) → conectar ao projeto → Deployments → ⋯ → Redeploy.

Os dois links da aula:
- Alunos: `https://SEU-ENDERECO.vercel.app/`
- Instrutor: `https://SEU-ENDERECO.vercel.app/instrutor`

## 2. Teste completo (cerca de 40 minutos)

Faça como aluno e depois como instrutor. Use um nome que deixe claro que é teste, como "Teste Luísa". As mensagens prontas para fazer o papel de atendente estão em `docs/respostas-prontas-para-teste.md`.

**Como aluno, no computador**
- [ ] Abrir o link dos alunos. A logo e a página escura aparecem.
- [ ] Digitar o código errado: aparece "Código da turma incorreto".
- [ ] Digitar nome e código certos, nível Variado, e começar.
- [ ] Atender os 4 clientes. Em pelo menos um, responder bem; em outro, responder mal de propósito (ex.: oferecer 50% de desconto logo de cara) para ver se a nota cai.
- [ ] Conferir se o cliente responde em poucos segundos e fala como gente do interior.
- [ ] Conferir se o cronômetro anda e se, depois de 7 minutos com o mesmo cliente, aparece o aviso.
- [ ] Encerrar cada conversa e ver a avaliação preliminar (nota, critérios, dicas, frase sugerida).
- [ ] Enquanto uma avaliação carrega, clicar em "Atender o próximo cliente enquanto isso".
- [ ] Recarregar a página no meio de uma conversa: o treino continua de onde parou.
- [ ] No fim dos 4, conferir o resumo do treino (ponto forte, ponto para treinar, dicas e frase sugerida).
- [ ] No fim dos 4, preencher o feedback (nota de 1 a 5, o que aprendeu, uma dúvida de exemplo) e enviar.

**Como aluno, no celular**
- [ ] Abrir o mesmo link e conferir se dá para ler, digitar e enviar.

**Como instrutor**
- [ ] Abrir o link do instrutor e entrar com a senha.
- [ ] Ver o card do atendente de teste, com média e "Feedback enviado".
- [ ] Ver "Feedback da turma" com a nota, a dúvida em destaque e o que foi aprendido.
- [ ] Clicar no atendente: média por critério, por perfil, tempos e feedback dele.
- [ ] Abrir um atendimento, ler a conversa e registrar a avaliação final (nota e comentário).
- [ ] Baixar as planilhas (resultados e feedbacks) e abrir no Excel.
- [ ] Na página do atendente de teste, clicar em "Apagar todos os dados deste atendente" para limpar antes da aula.

**Custo**
- [ ] Em console.anthropic.com → Usage, ver quanto o teste gastou. A estimativa é de cerca de US$ 1 por pessoa.

## 3. Na aula (módulo 4, 35 minutos)

1. **Explicar (5 min):** os 4 tipos de cliente, que cada um chega com um temperamento diferente, a consulta rápida ao lado da conversa e que a nota da IA é preliminar.
2. **Passar o link e o código da turma** no chat da reunião. Pedir para todos usarem o **nome completo**, sempre igual.
3. **Treino (cerca de 25 min):** cada um atende os 4 clientes no nível Variado. Acompanhar a área do instrutor em outra aba; os resultados aparecem conforme eles terminam.
4. **Feedback (2 min):** no fim, o formulário aparece sozinho. Quem não terminar a tempo pode abrir "Precisa sair antes de terminar? Envie seu feedback do treino".
5. **Fechamento (5 min):** abrir "Dúvidas para responder na aula" na área do instrutor e responder as principais.

## 4. Depois da aula

- Abrir cada atendente na área do instrutor, ler as conversas e registrar a avaliação final.
- Baixar as planilhas de resultados e de feedbacks para o relatório.
- A segunda turma usa o mesmo link e o mesmo código (ou troque `CODIGO_TURMA` na Vercel e faça Redeploy).

## Se algo der errado na hora

| O que aparece | O que fazer |
|---|---|
| "Não foi possível abrir o simulador" | O site não respondeu: conferir a internet e recarregar. |
| "Código da turma incorreto" | Conferir o `CODIGO_TURMA` na Vercel (maiúsculas e minúsculas não importam). |
| "A chave da API do Claude é inválida" | Conferir `ANTHROPIC_API_KEY` na Vercel e fazer Redeploy. |
| "Muitas mensagens ao mesmo tempo" | Esperar um minuto e enviar de novo. |
| Área do instrutor avisa que o banco não está ligado | Fazer o passo 6 da publicação. Sem ele, os resultados somem. |
| Plano B sem internet estável no site | Usar o link de demonstração no claude.ai (sem área do instrutor; cada pessoa precisa estar logada no claude.ai). |
