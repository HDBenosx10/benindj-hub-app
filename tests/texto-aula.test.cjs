const { test } = require("node:test");
const assert = require("node:assert/strict");

test("Texto da aula combina Markdown inline, referências a botões e o highlighter do editor", async () => {
  const { formatarAula } = await import("../editor/texto-aula.js");
  const { colorirJS } = await import("../editor/sintaxe.js");
  const codigo = 'console.log("Olá")';
  const html = formatarAula(
    "Use `" +
      codigo +
      "` com **aspas**. Experimente em [[Executar]] e confira com [[Verificar]].",
  );
  assert.ok(
    html.includes(
      '<code class="codigo-aula-inline">' + colorirJS(codigo) + "</code>",
    ),
  );
  assert.match(html, /<strong>aspas<\/strong>/);
  assert.match(html, /class="referencia-botao"/);
  assert.ok(html.includes("botão </span>Executar"));
  assert.equal((html.match(/class="referencia-botao"/g) ?? []).length, 2);
  assert.ok(!html.includes("<button"));
});
test("Código preserva símbolos; escapes, crases internas e ênfases seguem Markdown", async () => {
  const { formatarAula } = await import("../editor/texto-aula.js");
  assert.equal(
    formatarAula("**texto com *ênfase***"),
    "<strong>texto com <em>ênfase</em></strong>",
  );
  assert.equal(
    formatarAula("\\*literal\\* nome_da_variavel"),
    "*literal* nome_da_variavel",
  );
  assert.ok(
    formatarAula("``texto com `crase` e **asteriscos**``").includes(
      "codigo-aula-inline",
    ),
  );
  assert.ok(!formatarAula("`**literal** [[Executar]]`").includes("<strong>"));
  assert.ok(
    !formatarAula("`**literal** [[Executar]]`").includes("referencia-botao"),
  );
  assert.equal(
    formatarAula("[[aberto sem fechamento"),
    "[[aberto sem fechamento",
  );
});
test("HTML, imagens e links não viram conteúdo executável em texto importado", async () => {
  const { formatarAula } = await import("../editor/texto-aula.js");
  for (const s of [
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(1)>",
    "[[<img src=x>]]",
    "[abrir](javascript:alert(1))",
    "![imagem](https://exemplo.com/x.png)",
    "`<img src=x>`",
  ]) {
    const html = formatarAula(s);
    assert.doesNotMatch(html, /<(?:script|img|iframe|a)(?:\s|>)/i);
    assert.ok(!html.includes("onclick="));
  }
});
