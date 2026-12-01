import MarkdownIt from "markdown-it";
import { colorirJS } from "./sintaxe.js";

// Formatação dentro dos parágrafos. HTML, imagens e links não são executados.
const markdown = new MarkdownIt({
  html: false,
  linkify: false,
  typographer: false,
});
markdown.disable(["link", "image", "autolink", "html_inline"]);
markdown.renderer.rules.code_inline = (tokens, indice) =>
  `<code class="codigo-aula-inline">${colorirJS(tokens[indice].content)}</code>`;

// Extensão editorial: [[Executar]] é uma referência visual, não um novo botão.
markdown.inline.ruler.before(
  "text",
  "referencia_botao",
  (estado, silencioso) => {
    if (!estado.src.startsWith("[[", estado.pos)) return false;
    const fim = estado.src.indexOf("]]", estado.pos + 2);
    if (fim < 0 || fim >= estado.posMax) return false;
    const nome = estado.src.slice(estado.pos + 2, fim).trim();
    if (!nome || nome.length > 80 || /[\n\r\[\]]/.test(nome)) return false;
    if (!silencioso) estado.push("referencia_botao", "span", 0).content = nome;
    estado.pos = fim + 2;
    return true;
  },
);
markdown.renderer.rules.referencia_botao = (tokens, indice) =>
  `<span class="referencia-botao"><span class="referencia-botao-leitor">botão </span>${markdown.utils.escapeHtml(tokens[indice].content)}</span>`;

export function formatarAula(texto) {
  return markdown.renderInline(String(texto ?? ""));
}
