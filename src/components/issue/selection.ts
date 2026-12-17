import getPublishedPosts from "@/utils/getPublishedPosts";
import { getPostUrl } from "@/utils/postTitles.js";
import { slugify } from "@/utils/slugify.js";
import { getFormattedDate } from "@/utils/dateFormating.js";

export async function selectIssue() {
    const posts = await getPublishedPosts();
    const byId = new Map(posts.map((p) => [p.id, p]));
    const counts = new Map<string, number>();
    for (const post of posts)
        for (const t of post.data.tags ?? [])
            counts.set(String(t), (counts.get(String(t)) ?? 0) + 1);
    function tag(name: string) {
        const count = counts.get(name);
        if (!count) throw Error("Missing tag " + name);
        return { name, count, href: `/tagged/${slugify(name)}/` };
    }
    function entry(id: string, title?: string) {
        const p = byId.get(id);
        if (!p) throw Error("Missing post " + id);
        return {
            href: getPostUrl(p),
            title: title ?? p.data.title,
            date: getFormattedDate(p.data.date),
            year: p.data.date.getUTCFullYear(),
            data: p.data,
        };
    }
    function story(id: string, title?: string) {
        const p = entry(id, title);
        if (!p.title) throw Error("Missing title " + id);
        return {
            ...p,
            title: p.title,
            topic:
                p.data.tags?.find(
                    (t) => t !== "formspring.me" && t !== "избранное",
                ) ?? p.data.tags?.[0],
        };
    }
    function pic(
        id: string,
        title: string,
        topic: string,
        position = "center",
    ) {
        const p = story(id, title);
        if (!p.data.photo) throw Error("Missing photo " + id);
        return { ...p, src: p.data.photo.src, topic, position };
    }
    function quote(id: string, text: string, source: string) {
        return { ...entry(id), text, source };
    }
    const punch = quote(
        "18885388",
        "— Аварийная служба Мосвудуканала, здравствуйте.",
        "urbansheep",
    );
    const cover = pic(
        "18446334",
        "Outpost · Marcin Jakubowski",
        "Иллюстрации",
        "50% 46%",
    );
    const lead = quote(
        "992709",
        "Every moment of a science fiction story must represent the triumph of writing over worldbuilding.",
        "Из блога Уильяма Гибсона",
    );
    const looks = [
        pic("3807573773", "Котик или зайка?", "Кошки", "50% 32%"),
        pic("735531390", "Дома на склоне в Порту", "Города и люди"),
        pic("24551628384", "Буквы по клеточкам", "Буквы"),
    ];
    const reads = [
        story("145791403746"),
        story(
            "0134ff38-gibson-interview",
            "Разговор с Уильямом Гибсоном в Дублине, 1996 (EN)",
        ),
        story("330454503"),
        story("57159921185", "Что взять с собой на охоту за работой"),
        story(
            "416040048",
            "Почему появление айпада — это «хорошо, но грустно»?",
        ),
    ];
    const queue = quote(
        "126901124",
        "Здесь нужно пояснить, что у меня, как у любого эмоционально неуравновешенного персонажа, есть периоды активности и периоды непробиваемой мерзлоты.",
        "Как Tumblr превратил блогинг в стратегическую игру",
    );
    const games = quote(
        "21713480059",
        "Everyone has a queue in their head and a queue on their hard drive…",
        "Ambrogi о распродажах игр",
    );
    const note = pic(
        "32657750282",
        "Metadata is a love note to the future",
        "Буквы",
    );
    const galleries = [
        {
            tag: tag("города и люди"),
            items: [
                pic("745137185", "Зима в Чикаго", "Города и люди"),
                pic("845245158", "Суфийский храм в Мультане", "Города и люди"),
                pic("109660997", "Гаванские облака", "Города и люди"),
                pic("29706322", "Куб-компаньон на улице", "Города и люди"),
            ],
        },
        {
            tag: tag("кошки"),
            items: [
                pic("173095198", "Кошка из ванны", "Кошки", "50% 77%"),
                pic("172144665", "По ту сторону зеркала", "Кошки"),
                pic("183876381", "Лето", "Кошки"),
                pic("172896985", "Зоологические факты", "Кошки"),
            ],
        },
    ];
    const quotes = [
        quote(
            "9848880218",
            "A tag is the soul of the Internet.",
            "Derrick de Kerckhove",
        ),
        quote(
            "861527",
            "Хочешь служить — нажми звёздочку. Не хочешь? Нажми решётку.",
            "Из цитатника",
        ),
        quote(
            "4457934",
            "У нас нет простоев, у нас есть резервы",
            "Про работу",
        ),
    ];
    const drawings = [
        pic("676719435", "Общественный транспорт", "Иллюстрации"),
        pic(
            "169612675",
            "Если бы фильтры Photoshop были супергероями",
            "Иллюстрации",
        ),
        pic("156367738", "Бессловесное общение", "Иллюстрации"),
        pic("406671796", "Пролетариат бессмертен", "Иллюстрации"),
    ];
    const self = quote(
        "422905974",
        "Мне всё это ужасно интересно, потому что сверху-то все довольно одинаковые, а внутренняя эволюция у всех разная.",
        "Из черновика «Топологии овцы»",
    );
    const questions = [
        story("372216892", "Почему персонаж urbansheep был женского пола?"),
        story("366870859", "Какие у тебя друзья? За что ты их любишь?"),
        story(
            "3403904475",
            "Что вы делаете в те дни, когда человечество безнадёжно?",
        ),
        story("20245722299", "Чем вы себя приводите в чувство?"),
    ];
    const books = [
        pic(
            "397089812",
            "Однострочная история о покорителях космоса",
            "Иллюстрации",
            "50% 23%",
        ),
        pic("22393108", "Книжная полка по цветам", "Про книги"),
        pic("197271930", "Общественный книжный шкаф в Германии", "Про книги"),
        pic("410887928", "Прогулка по библиотеке", "Про книги"),
    ];
    const writing = [
        story("367086140", "Пять ноябрей NaNoWriMo. Где же пять романов?"),
        story(
            "9659907717",
            "Сто лучших книг фантастики и фэнтези по опросу NPR",
        ),
        story("33882100835"),
    ];
    const columns = [
        {
            name: "Родной язык",
            image: pic("101047495", "Как выглядит русская пропись", "Буквы"),
            items: [
                story("19826460483", "Какие слова-паразиты тебя раздражают?"),
                story("418546500", "Как ты относишься к мату?"),
                story("1172718956", "Где научились свободному английскому?"),
            ],
        },
        {
            name: "Говорящие компьютеры",
            image: pic("42345091392", "4th’s King", "Архитектура"),
            items: [
                story("33839096096", "DayOne. Куда разговаривать с собой"),
                story("403370091", "Что отправляется в Evernote?"),
                story("4047593768", "Переезжать ли из Френдфида в Фейсбук?"),
            ],
        },
        {
            name: "Роскошь человеческого общения",
            image: pic("328706026", "Вечерняя картинка", "Иллюстрации"),
            items: [
                story("11029046960", "Как расстаться с близким человеком?"),
                story("16538135125", "Когда обидел друга"),
                story("378961813", "Человек живёт много или мало?"),
            ],
        },
    ];
    const tags = [
        [
            "Смотреть",
            "картинки",
            "буквы",
            "иллюстрации",
            "города и люди",
            "архитектура",
            "кошки",
            "живой уголок",
            "чб",
            "инстаграм",
        ],
        [
            "Читать",
            "тексты для чтения",
            "цитаты",
            "про книги",
            "рассказывание историй",
            "современная культура",
            "про кино",
            "вся жизнь игра",
            "ссылки",
            "списки",
        ],
        [
            "Общаться",
            "твиты",
            "formspring.me",
            "роскошь человеческого общения",
            "диалоги",
            "про себя",
            "родной язык",
            "о хорошем",
            "правила жизни социопата",
            "мизантропия",
        ],
        [
            "Удивляться",
            "удивительные факты",
            "будущее прекрасно",
            "говорящие компьютеры",
            "безжалостный постмодернизм",
            "инфорганизация",
            "графики и диаграммы",
            "вкусы в цифрах",
            "мантры",
            "избранное",
        ],
    ].map(([title, ...names]) => ({ title, links: names.map(tag) }));
    return {
        punch,
        cover,
        lead,
        looks,
        reads,
        queue,
        games,
        note,
        galleries,
        quotes,
        drawings,
        self,
        questions,
        books,
        writing,
        columns,
        tags,
        tag,
    };
}
export type Issue = Awaited<ReturnType<typeof selectIssue>>;
