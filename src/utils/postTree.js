import { unified } from "unified";
import markdown from "remark-parse";
import gfm from "remark-gfm";
import html from "remark-rehype";
import raw from "rehype-raw";

const processor = unified().use(markdown).use(gfm).use(html, { allowDangerousHtml: true }).use(raw);

export function postTree(body) {
    return processor.runSync(processor.parse(body));
}
