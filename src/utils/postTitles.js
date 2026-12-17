import { toText } from "hast-util-to-text";
import { getFormattedDate } from "./dateFormating.js";
import { postTree } from "./postTree.js";

// Short navigation labels, never written back to the author's Markdown.
const labels = new Map([
    [112873, "Everything is OK"],
    [110276, "С другой стороны — бекон"],
    [1076482, "Четыре реплики с КИБ"],
    [1124171, "Сезоны Филипа Дика"],
    [2020375, "Про Митчелла"],
    [2027587, "Удельная масса городского шума"],
    [2141455, "Но в Митчелле куда больше от Кэрролла"],
    [2228833, "Wired Leads"],
    [2278837, "Шесть реплик про мобильный ЖЖ"],
    [2379816, "Перед «ПКМ»"],
    [2513756, "«Сказания Земноморья» между Японией и Европой"],
    [2628493, "Мета-персонажи в Heroes"],
    [3915597, "«Тогда у нас будет ещё больше ничего!»"],
    [4207942, "Вместе с эмоциями пропадают впечатления"],
    [4532299, "Привычка к литературе"],
    [4622904, "«А у вас ещё и стиральная машина там?!»"],
    [4857974, "Квинтэссенция блокбастера"],
    [5636433, "«Клиновый сироп» и другие опечатки"],
    [5869099, "Жизнь напоказ как тренинг устойчивости"],
    [5904802, "С тебя — задача, с них — мотив"],
    [5993858, "Чехол подождёт пару дней"],
    [6020071, "То купюры слишком крупные, то жемчуг мелкий"],
    [6055584, "Митчелл и Атлас"],
    [6180730, "«А вот кому мыльницу за 1200 баксов?»"],
    [6307218, "Список дел на бумаге более ласков"],
    [6320776, "Повторяй, чтобы не забыть, куда едешь"],
    [6346781, "Как за пятнадцать минут расхотеть «Секрет фирмы»"],
    [6359001, "Свистящая вспышка и ручной фокус"],
    [6370761, "Где кнопка «Радоваться!»?"],
    [6818934, "Голод по словам"],
    [6849696, "Гейман снова убил красивую женщину"],
    [7000761, "Двадцать три килограмма обоев"],
    [7667428, "Как отфильтровать пыль и шум"],
    [8711713, "Маркетинг и корпоративный нигилизм"],
    [8833495, "Задача без правил, кроме do yr best"],
    [9254653, "Музыка для завещания"],
    [9646879, "Пятнадцать закладок в «Задверье»"],
    [9654386, "Работа с текстом развращает"],
    [9972637, "Мявкая пустота"],
    [10250593, "Борьба сил разума с силой красоты"],
    [11090082, "Ещё тысяча вёдер, и всё оживили"],
    [12134707, "Когда отстреливать пустые теги"],
    [13907329, "Mind в жёлтом конверте"],
    [14848283, "Потерялся в трафике над Атлантикой"],
    [17842839, "Роща с вечным маньяком"],
    [16143255, "Бе-е"],
    [16143352, "Банка не открывалась"],
    [25282378, "Крайне рыжее"],
    [27552975, "«Афиша ТВ» вышла в эфир"],
    [29705735, "Всё это довольно 502"],
    [46522052, "Pictures for Sad Children № 165"],
    [72794923, "Чёлка"],
    [138654106, "С маникюром"],
    [160333947, "Арки и арки"],
    [173150213, "Посмотрите киску"],
    [258155617, "Если любимые фильмы не разговаривают друг с другом"],
    [9336405919, "People are okay"],
    [20896223181, "Вжух"],
    [29543249709, "Mom, click here for internet"],
    [41515276233, "Швейная мастерская"],
    [59091759405, "Граница тени"],
    [62042588154, "Неплохое платье, прекрасная Кристина"],
    [62715717690, "Мягкое сверху"],
    [69567005897, "Воздушные ванны"],
    [86594809919, "Kiss me a paragraph"],
    [103356423092, "С видом на храм"],
    [103451122961, "Простые человеческие радости"],
    [160942104989, "Noor — Charbel Bouez"],
]);
const forms = { photo: "Фото", photogallery: "Галерея", quote: "Цитата", chat: "Диалог" };
const sentences = new Intl.Segmenter("ru", { granularity: "sentence" });
const cache = new WeakMap();

export function getPostUrl(post) {
    return `/post/${post.id}/`;
}

function excerpt(text) {
    let clean = text.replace(/\s+/gu, " ").trim()
        .replace(/(?:\s*[¶☭🐠★∞✶✷✸✹✺✽✿☮❼⌘])+\s*$/u, "")
        .replace(/\s*\(\s*via\s*\)$/i, "").trim();
    const url = clean.match(/^https?:\/\/\S+/i)?.[0];
    if (url && URL.canParse(url)) {
        const context = clean.slice(url.length).replace(/^[\s—–-]+/, "");
        if (!context || /^via\b/i.test(context)) return new URL(url).hostname;
        clean = context;
    }
    if (!/[\p{L}\p{N}]/u.test(clean) || /^(?:via|автор)\s*[:\s]/i.test(clean)) return "";
    // A lone initial or an interjection is rarely enough to identify a post.
    let first = "";
    for (const { segment } of sentences.segment(clean)) {
        first += segment;
        if (first.trim().length >= 6) break;
    }
    first = first.trim();
    const chars = Array.from(first);
    if (chars.length <= 90) return first;
    const prefix = chars.slice(0, 89).join("");
    return (prefix.replace(/\s+\S*$/, "") || prefix) + "…";
}

function sources(tree, linkurl) {
    const ids = new Set();
    function add(url) {
        const match = url?.match(/^https?:\/\/(?:(?:mobile|www)\.)?(?:twitter|x)\.com\/(?:\w+\/)*status(?:es)?\/(\d+)(?:[/?#]|$)/i);
        if (match) ids.add(match[1]);
    }
    function visit(node) {
        if (node.tagName === "a") add(node.properties.href);
        node.children?.forEach(visit);
    }
    add(linkurl);
    visit(tree);
    return ids;
}

export function getPostTitles(post) {
    if (cache.has(post)) return cache.get(post);
    const { data, body } = post;
    const tree = postTree(body ?? "");
    const ids = sources(tree, data.linkurl);
    const reference = ids.size === 1 ? [...ids][0] : String(data.id);
    const original = data.title?.trim() ?? "";
    const heading = ids.has(original) ? "" : original;
    const date = getFormattedDate(data.date);
    const quote = data.form === "quote" && tree.children.find(node => node.tagName === "blockquote");
    const series = data.form === "regular" && ids.size > 1;
    const fallback = `${forms[data.form] ?? "Заметка"} · ${date}`;
    const label = heading || labels.get(data.id) ||
        (series && `Серия твитов · ${date}`) ||
        excerpt(data.photo_caption || toText(quote || tree)) || fallback;
    const titles = { heading, label, reference, compact: `${label} ⋅ ${reference}` };
    cache.set(post, titles);
    return titles;
}
