const bouquets = [
    { name: "Летнее вдохновение", type: "Нота", price: 1290, image: "summer.png" },
    { name: "Первое признание", type: "Нота", price: 1990, image: "confession.png", detailImages: ["confession-detail.png", "photo-84003f81a566edd5.png"] },
    { name: "Нежность рассвета", type: "Нота", price: 1590, image: "dawn.png" },
    { name: "Тихий вечер", type: "Нота", price: 1150, image: "evening.png" },
    { name: "Солнечный поцелуй", type: "Гармония", price: 2350, image: "sun.png" },
    { name: "Родные просторы", type: "Гармония", price: 2150, image: "fields.png", detailImages: ["fields-detail.png", "collection-2.png"] },
    { name: "Романтика в деталях", type: "Гармония", price: 4500, image: "romance.png" },
    { name: "В облаках", type: "Гармония", price: 3150, image: "clouds.png" },
    { name: "Вечная любовь", type: "Симфония", price: 7150, image: "love.png" },
    { name: "Сказка в саду", type: "Симфония", price: 6100, image: "garden.png" },
    { name: "Дыхание леса", type: "Симфония", price: 5500, image: "forest.png" },
    { name: "Закат в сердце", type: "Симфония", price: 5000, image: "sunset.png" }
];

const bouquetDetails = [
    {
        "Размер": "25–30 см × 20–24 см",
        "Настроение": "Радость, свобода, лёгкость",
        "Состав": "Белые ромашки; синие васильки; жёлтые полевые цветы; луговые травы; крафтовая упаковка; льняная лента.",
        "Идея": "Маленький кусочек летнего луга: белый, синий и солнечно-жёлтый напоминают о тёплых днях и бескрайних полях.",
        "История": "Вологодское лето — это прогулки по цветущим лугам, ветер в высокой траве и букеты полевых цветов по дороге домой. «Летнее вдохновение» возвращает к простому счастью: найти красивый цветок, поймать солнечный луч и никуда не торопиться."
    },
    {
        "Размер": "25–30 см × 18–22 см",
        "Настроение": "Влюблённость, смелость, искренность",
        "Состав": "5 красных роз; белая гипсофила; эвкалипт; молочная матовая упаковка; бордовая атласная лента.",
        "Идея": "Пять алых роз — пять слов, которые порой так сложно произнести. Компактная композиция для важного признания.",
        "История": "Волнение, учащённое сердцебиение и робкая улыбка — чувства, которые сопровождают первый шаг навстречу любви. «Первое признание» создан для тех, кто решился сказать о своих чувствах."
    },
    {
        "Размер": "25–30 см × 18–22 см",
        "Настроение": "Нежность, забота, трепет",
        "Состав": "3 розовые садовые розы; 3 белые ромашки; гипсофила; веточки эвкалипта; нежно-розовая матовая упаковка; розовая атласная лента.",
        "Идея": "Лёгкая воздушная композиция в пастельных оттенках — словно первые лучи солнца коснулись лепестков.",
        "История": "У каждого утра есть особенное мгновение, когда мир ещё тихий, воздух свежий, а впереди целый день возможностей. «Нежность рассвета» напоминает о маленьких проявлениях любви: нежном взгляде, искренней улыбке и заботе, которой не нужны слова."
    },
    {
        "Размер": "25–30 см × 20–23 см",
        "Настроение": "Спокойствие, уют, гармония",
        "Состав": "Лавандовая гортензия; сиреневые кустовые розы; белая эустома; декоративная зелень; лавандовая упаковка и атласная лента.",
        "Идея": "Нежная композиция в оттенках вечернего неба, создающая ощущение спокойствия и мягкого света.",
        "История": "Букет вдохновлён летними вечерами, когда солнце скрывается за горизонтом, а в окнах загорается тёплый свет. «Тихий вечер» — о времени рядом с близким человеком, неспешном разговоре или приятном молчании."
    },
    {
        "Размер": "35–40 см × 28–32 см",
        "Настроение": "Счастье, тепло, благодарность",
        "Состав": "3 подсолнуха; 5 жёлтых садовых роз; белые ромашки; эвкалипт; молочная упаковка; лента оттенка шампань.",
        "Идея": "Солнечная энергия в одном букете: подсолнухи и золотистые розы наполняют композицию теплом и оптимизмом.",
        "История": "Даже пасмурный день становится светлее, если рядом есть человек, способный подарить улыбку. «Солнечный поцелуй» создан для таких людей — тех, кто делает жизнь ярче."
    },
    {
        "Размер": "35–40 см × 30–35 см",
        "Настроение": "Свобода, ностальгия, родные места",
        "Состав": "Белые ромашки; синие васильки; розовый кипрей; папоротник; луговые травы; бежевая упаковка; оливковая лента.",
        "Идея": "Букет, в котором живёт душа северного лета: свободная форма, полевые цветы и естественные оттенки.",
        "История": "Запах свежей травы, цветущие поля, лесные тропинки и бескрайнее небо над родным краем. «Родные просторы» — признание в любви к своей земле, её природе и воспоминаниям."
    },
    {
        "Размер": "35–40 см × 28–33 см",
        "Настроение": "Любовь, восхищение, внимание",
        "Состав": "5 розовых садовых роз; 3 розовых пиона; персиковые кустовые розы; белая эустома; эвкалипт; пудрово-розовая упаковка и лента.",
        "Идея": "Многослойная композиция, где каждый цветок дополняет другой; нежные оттенки создают образ романтики.",
        "История": "Любовь живёт не только в больших событиях, но и в мелочах: любимом кофе, случайном сообщении, заботливом взгляде и цветах без повода. Букет посвящён тем, кто умеет замечать красоту повседневности."
    },
    {
        "Размер": "35–40 см × 30–34 см",
        "Настроение": "Мечтательность, вдохновение, нежность",
        "Состав": "Белая гортензия; голубой дельфиниум; белая эустома; мелкие белые цветы; серебристо-зелёная листва; голубая упаковка и лента.",
        "Идея": "Воздушный букет в оттенках голубого неба и белых облаков, наполненный лёгкостью и мечтательностью.",
        "История": "Иногда хочется остановиться, посмотреть на небо и позволить себе помечтать. «В облаках» создан для тех, кто не боится мечтать и находит вдохновение в простых вещах."
    },
    {
        "Размер": "50–55 см × 40–45 см",
        "Настроение": "Преданность, страсть, бесконечность",
        "Состав": "Около 25 крупных бордово-красных эквадорских роз; немного тёмно-зелёной листвы; бордовая и винная упаковка; широкая атласная лента.",
        "Идея": "Величественная композиция из глубоких красных роз — символ страсти, преданности и любви вне времени.",
        "История": "Есть чувства, которые не зависят от времени, расстояния или обстоятельств. «Вечная любовь» посвящён глубоким и настоящим отношениям — важным датам, обещаниям и признаниям, которые остаются в сердце."
    },
    {
        "Размер": "50–55 см × 40–45 см",
        "Настроение": "Восторг, мечта, восхищение",
        "Состав": "7 розовых пионов; 8 розовых садовых роз; персиковые ранункулюсы; белая эустома; декоративная зелень; пудрово-розовая упаковка и широкая лента.",
        "Идея": "Пышная композиция, словно со страниц романтической сказки: крупные пионы, нежные розы и персиковые оттенки.",
        "История": "В детстве каждый представлял идеальный сад — полный цветов, солнечного света и маленьких чудес. «Сказка в саду» воплощает эту мечту и станет подарком человеку, которому хочется подарить волшебство."
    },
    {
        "Размер": "50–55 см × 40–45 см",
        "Настроение": "Умиротворение, естественность, свобода",
        "Состав": "Белая гортензия; белая эустома; папоротник; лесная зелень; натуральные ветви; сезонные луговые травы; бежевая фактурная упаковка; оливковая льняная лента.",
        "Идея": "Объёмная природная композиция: белые цветы словно светлые поляны среди густой зелени, папоротника и ветвей.",
        "История": "Вологодские леса умеют хранить тишину: солнечные лучи пробиваются сквозь кроны, папоротники покрывают землю, воздух наполнен свежестью. «Дыхание леса» напоминает о силе природы и спокойствии."
    },
    {
        "Размер": "50–55 см × 40–45 см",
        "Настроение": "Восхищение, тепло, яркие воспоминания",
        "Состав": "7 персиково-оранжевых садовых роз; 5 оранжевых гербер; абрикосовые хризантемы; золотистые мелкие цветы; декоративные травы; терракотовая и бежевая упаковка; лента шампань.",
        "Идея": "Насыщенная композиция в цветах уходящего солнца: персиковые розы, герберы и золотистые оттенки.",
        "История": "У каждого есть воспоминания, которые согревают даже в холодные дни: поездка, летний вечер, встреча или объятие. «Закат в сердце» словно сохраняет тепло уходящего солнца, чтобы им можно было поделиться."
    }
];

const bouquetProfiles = [
    { feelings: [2, 1], occasions: [1, 2] },
    { feelings: [0], occasions: [0] },
    { feelings: [0, 3], occasions: [0, 2] },
    { feelings: [3, 1], occasions: [2] },
    { feelings: [2, 1], occasions: [1, 2] },
    { feelings: [3, 1], occasions: [1, 2] },
    { feelings: [0, 1], occasions: [0] },
    { feelings: [0, 3], occasions: [0, 2] },
    { feelings: [0, 1], occasions: [0, 1] },
    { feelings: [2, 1], occasions: [1] },
    { feelings: [3, 1], occasions: [2] },
    { feelings: [0, 2], occasions: [0, 1] }
];

const province = [4, 5, 0, 10];

const workshops = [
    {
        title: "Новогодний венок: сыграем мелодию праздника",
        description: "Мастер-класс в «Симфонии цветения». За полтора часа соберёте венок на дверь или стол...",
        text: "На этом мастер-классе мы соберём венок с нуля: зелёная основа, хвоя, шишки, сухоцветы и акценты - от корицы до сушёных долек апельсина.",
        duration: "Длительность: 1,5 часа.",
        price: "3 000 ₽ за человека",
        date: "13 декабря 15:00"
    },
    {
        title: "Цветочная репетиция: собираем букеты на девичнике",
        description: "Мастер-класс для компании подруг в «Симфонии цветения». Соберёте свой букет...",
        text: "Мы расскажем, как сочетать цветы по настроению, как ставить акценты и «заканчивать» композицию — лентой, зеленью и упаковкой.",
        duration: "Длительность: 1,5-2 часа.",
        price: "от 2 500 ₽ за человека",
        date: ""
    },
    {
        title: "Цветочный тимбилдинг: команда в одной тональности",
        description: "Мастер-класс для компаний в «Симфонии цветения». Полтора часа живой работы руками...",
        text: "Соберите цветочные композиции вместе с флористом.",
        duration: "Длительность: 1,5 часа.",
        price: "от 2 500 ₽ за человека",
        date: ""
    }
];

const eventDetails = [
    {
        "lead": "Мастер-класс в «Симфонии цветения». За полтора часа соберёте венок на дверь или стол и унесёте с собой главный аромат этого декабря.",
        "paras": [
            "Новый год начинается не с календаря, а с запаха хвои в прихожей. На этом мастер-классе мы соберём венок с нуля: зелёная основа, хвоя, шишки, сухоцветы и акценты — от корицы до сушёных долек апельсина.",
            "Флорист покажет, как выстроить композицию так, чтобы венок смотрелся цельным с любой стороны, и как «настроить» его под ваш интерьер: сдержанный графитово-оливковый или тёплый, с золотом и пудровой розой.",
            "Опыт не нужен. Секреты, горячий чай и готовый венок - гарантированы."
        ],
        "price": [
            "3 000 ₽ за участника"
        ]
    },
    {
        "lead": "Мастер-класс для компании подруг в «Симфонии цветения». Соберёте свой букет, узнаете пару флористических секретов и унесёте композицию с собой.",
        "paras": [
            "Девичник - это день, когда всё должно быть красивым: разговоры, фото и, конечно, цветы. На мастер-классе каждая гостья соберёт собственный букет под руководством флориста мастерской.",
            "Мы расскажем, как сочетать цветы по настроению, как ставить акценты и «заканчивать» композицию -лентой, зеленью и упаковкой. Так же, как мы собираем букеты для заказчиков: не просто цветы в руку, а маленькое произведение.",
            "Никакого опыта не нужно. Секреты, фото и свой букет - гарантированы."
        ],
        "price": [
            "2 500 ₽ за участника (до 10 человек)",
            "2 000 ₽ за участника (от 10 человек)"
        ]
    },
    {
        "lead": "Мастер-класс для компаний в «Симфонии цветения». Полтора часа живой работы руками — и у каждого сотрудника свой букет, а у команды общая история.",
        "paras": [
            "Корпоратив за столом все видели. Мы предлагаем другой формат: команда собирает букеты — руками, а не в чате. Под руководством флориста каждый участник проходит путь от стебля до готовой композиции, а руководитель команды в финале собирает общий букет от всей компании.",
            "Никакого опыта не нужно. Здесь нет KPI и таблиц — только цветы, ленты и разговоры, которые в офисе не случаются. Такой формат отлично работает и как часть большого корпоратива, и как самостоятельный праздник: день рождения компании, встреча после проекта, награждение команды."
        ],
        "price": [
            "2 500 ₽ за участника (до 10 человек)",
            "2 000 ₽ за участника (от 10 человек)"
        ]
    }
];

const questions = [
    {
        title: "Какое чувство хочется передать?",
        options: ["Нежность", "Благодарность", "Радость", "Спокойствие"]
    },
    {
        title: "Для какого повода букет?",
        options: ["Свидание", "День рождения", "Без особого повода"]
    },
    {
        title: "На какой бюджет ориентироваться?",
        options: ["До 1 999 ₽", "От 2 000 ₽ до 4 999 ₽", "От 5 000 ₽"]
    }
];

const cart = {};
let category = "";
let recommendations = null;
let added = 0;
let width = 0;
let step = 0;
let answers = [];
let opener;
let slider;
let startX;
let startScroll;
let distance = 0;
let suppressClick = false;

function money(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

function burgerImage() {
    if (width === 320) {
        return "./images/icon-7e4a62847186e074.png";
    }

    return "./images/icon-df67112c4be626fb.png";
}

function setMenu(open) {
    const menu = $("#menu").stop(true, true);
    const image = open && width === 320 ? "./images/icon-6866e4b636ee63ae.png" : burgerImage();

    $("#burger").attr("aria-expanded", open).find("img").attr("src", image);

    if (open) {
        menu.slideDown(200);
    } else {
        menu.slideUp(200);
    }
}

function resizePage() {
    const current = $(window).width();
    let layout = 1920;

    if (current <= 480) {
        layout = 320;
    } else if (current <= 768) {
        layout = 768;
    }

    if (layout === width) {
        return;
    }

    width = layout;
    $("html").css("scroll-padding-top", width === 320 ? "125px" : "145px");

    $("body").toggleClass("mobile", width === 320)
        .toggleClass("tablet", width === 768);

    $("#menu").stop(true, true).removeAttr("style");
    const menuOpen = width === 768;
    if (width <= 768) {
        $("#menu").toggle(menuOpen);
    }
    $("#burger").attr("aria-expanded", menuOpen).find("img").attr("src", burgerImage());

    let basketImage = "./images/icon-f6cd60bca2c9c18f.png";

    if (width === 320) {
        basketImage = "./images/icon-30e6592b0d380171.png";
    } else if (width === 768) {
        basketImage = "./images/icon-7abb0ca610338139.png";
    }

    $(".basket img").attr("src", basketImage);
    showProducts();
}

function showProducts() {
    const products = $("#products").empty();
    const columns = width === 320 ? 2 : width === 768 ? 4 : 6;
    const initial = 4;
    let list;
    let row;

    if (recommendations !== null) {
        list = recommendations;
    } else if (category === "Провинция") {
        list = province.map(function (index) {
            return bouquets[index];
        });
    } else {
        list = bouquets.filter(function (bouquet) {
            return !category || bouquet.type === category;
        });
    }

    list.slice(0, initial + added).forEach(function (bouquet, index) {
        if (index % columns === 0) {
            row = $("<div>", { class: "products slider", tabindex: 0 }).appendTo(products);
        }

        const card = $("<article>", { class: "card" }).appendTo(row);

        $("<img>", { src: "./images/" + bouquet.image, alt: bouquet.name }).appendTo(card);
        $("<span>", { class: "tag", text: bouquet.type }).appendTo(card);

        const info = $("<div>", { class: "info" }).appendTo(card);

        $("<h3>", { text: bouquet.name }).appendTo(info);
        $("<button>", {
            type: "button",
            class: "bouquet-open",
            value: bouquets.indexOf(bouquet),
            "aria-label": "Подробнее: " + bouquet.name
        }).appendTo(card);
        $("<p>", { class: "price", text: money(bouquet.price) }).appendTo(info);

        const button = $("<button>", {
            type: "button",
            class: "link add",
            value: bouquets.indexOf(bouquet)
        }).appendTo(info);

        $("<span>", { text: "Добавить в корзину" }).appendTo(button);
        $("<span>", { class: "add-icon", "aria-hidden": "true", text: "+" }).appendTo(button);
    });

    $("#more").prop("hidden", list.length <= initial + added);
}

function showWorkshops() {
    workshops.forEach(function (event, index) {
        const card = $("<article>", { class: "card" }).appendTo("#workshops");

        const cover = $("<button>", { class: "event-open", type: "button", value: index, "aria-label": event.title }).appendTo(card);
        $("<img>", {
            src: "./images/workshop-" + (index + 1) + ".png",
            alt: ""
        }).appendTo(cover);

        $("<span>", { class: "tag", text: "Мастер-класс" }).appendTo(card);
        const info = $("<div>", { class: "info" }).appendTo(card);

        $("<h3>", { text: event.title }).appendTo(info);
        $("<p>", { class: "event-lead", text: event.description }).appendTo(info);
        $("<p>", { class: "event-duration", text: event.duration }).appendTo(info);
        $("<p>", { class: "event-price", text: event.price }).appendTo(info);

        if (event.date) {
            $("<p>", { class: "event-date", text: event.date }).appendTo(info);
        }

        $("<button>", {
            class: "button workshop",
            type: "button",
            value: index,
            text: "Записаться"
        }).appendTo(info);
    });
}

function filterProducts(value, scroll) {
    recommendations = null;
    category = value;
    added = 0;

    $(".filter").each(function () {
        $(this).toggleClass("active", this.value === value);
    });

    showProducts();

    if (scroll) {
        $("#catalog")[0].scrollIntoView();
    }
}

function showPanel(panel, title) {
    $(".panel").prop("hidden", true);
    $("#modal-label").text(title);
    $(panel).removeClass("checked");
    $(panel).prop("hidden", false);
    $("#modal").attr("class", "modal " + panel.slice(1)).scrollTop(0);
    $("#close").css("transform", "").removeClass("scrolled");
}

function openModal(panel, title) {
    if (!$("#overlay").hasClass("open")) {
        opener = document.activeElement;
    }
    showPanel(panel, title);

    $("body").addClass("lock");
    $("#overlay").stop(true, true).hide().prop("hidden", false).fadeIn(200).addClass("open");
    $("#close").trigger("focus");
}

function closeModal(restoreFocus) {
    $("#overlay").removeClass("open").stop(true, true).fadeOut(200, function () {
        $(this).prop("hidden", true);
        $("body").removeClass("lock");

        if (restoreFocus && opener && document.contains(opener)) {
            opener.focus();
        }
    });
}

function showQuestion() {
    const question = questions[step];

    $("#question").text(question.title);
    $("#step").text("ШАГ " + (step + 1) + " из 3");
    $("#progress").attr("max", 100).val([35.5, 79, 100][step]);

    $("#modal").toggleClass("quiz-short", step > 0)
        .toggleClass("quiz-second", step === 1)
        .toggleClass("quiz-last", step === 2);

    $("#next").text(step === 2 ? "Показать букеты" : "Далее");
    $("#options").stop(true, true).empty();

    question.options.forEach(function (option, index) {
        const label = $("<label>").toggleClass("selected", answers[step] === index).appendTo("#options");

        $("<input>", {
            type: "radio",
            name: "answer",
            value: index,
            required: true,
            checked: answers[step] === index
        }).appendTo(label);

        $("<span>", { text: option }).appendTo(label);
    });

    $("#options").hide().fadeIn(160);
}

function updateCount() {
    let count = 0;

    Object.keys(cart).forEach(function (id) {
        count += cart[id];
    });

    $("#count").text(count).prop("hidden", count === 0);
}

function showCart() {
    const items = $("#order-items").empty();
    const ids = Object.keys(cart);
    const delivery = $("#method").val() === "delivery";
    const fee = delivery ? 299 : 0;
    const panel = ids.length ? "#order-form" : "#empty";
    let subtotal = 0;

    if ($(panel).prop("hidden")) {
        showPanel(panel, "Корзина");
    }

    $("#address").prop("hidden", !delivery);
    $("#address input").prop("required", delivery).prop("disabled", !delivery);

    ids.forEach(function (id) {
        const bouquet = bouquets[id];
        const item = $("<div>", { class: "item" }).appendTo(items);

        subtotal += bouquet.price * cart[id];

        $("<img>", {
            src: "./images/" + bouquet.image,
            alt: bouquet.name
        }).appendTo(item);

        $("<h3>", { text: bouquet.name }).appendTo(item);

        const price = $("<p>", {
            class: "item-price",
            text: "Цена за штуку:"
        }).appendTo(item);

        $("<span>", { text: money(bouquet.price) }).appendTo(price);

        const quantity = $("<div>", { class: "item-quantity" }).appendTo(item);

        $("<button>", {
            type: "button",
            class: "minus",
            value: id,
            text: "−",
            "aria-label": "Уменьшить количество"
        }).appendTo(quantity);

        $("<span>", { text: cart[id] + " шт" }).appendTo(quantity);

        $("<button>", {
            type: "button",
            class: "plus",
            value: id,
            text: "+",
            "aria-label": "Увеличить количество"
        }).appendTo(quantity);

        const remove = $("<button>", {
            type: "button",
            class: "icon remove",
            value: id,
            "aria-label": "Удалить букет"
        }).appendTo(quantity);

        $("<img>", { src: "./images/icon-trash.png", alt: "" }).appendTo(remove);
    });

    $("#subtotal").text(money(subtotal));
    $("#fee").text(money(fee));
    $("#total").text(money(subtotal + fee));
    updateCount();
}

resizePage();
showWorkshops();

for (let number = 1; number <= 20; number += 1) {
    $("<option>", { value: number, text: number }).appendTo("#event-form select[name='people']");
}

$("<option>", { value: "Больше 20", text: "Больше 20" }).appendTo("#event-form select[name='people']");

const inlineForm = $("#event-form").clone().attr("id", "inline-event").removeClass("panel").prop("hidden", false);
inlineForm.find("#event-title").removeAttr("id").text(workshops[0].title);
inlineForm.find("#event-text").removeAttr("id").text(workshops[0].text);
$("<p>", { class: "label", text: "Записаться на мастер-класс" }).appendTo("#inline-booking");
const inlineClose = $("<button>", { id: "inline-close", class: "icon", type: "button", "aria-label": "Закрыть форму" }).appendTo("#inline-booking");
$("<img>", { src: "./images/icon-6866e4b636ee63ae.png", alt: "" }).appendTo(inlineClose);
inlineForm.appendTo("#inline-booking");

const now = new Date();
const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");
const today = year + "-" + month + "-" + day;

$("input[type='date']").attr("min", today);

$(window).on("resize", resizePage);

$("#burger").on("click", function () {
    setMenu($(this).attr("aria-expanded") !== "true");
});

$("#menu a").on("click", function () {
    if (width <= 768) {
        setMenu(false);
    }
});

$("#basket").on("click", function () {
    openModal(Object.keys(cart).length ? "#order-form" : "#empty", "Корзина");
    showCart();
});

$(document).on("dragstart", ".slider img", function (event) {
    event.preventDefault();
});

$(document).on("mousedown", ".slider", function (event) {
    if (event.which !== 1 || $(event.target).closest("a, button:not(.bouquet-open):not(.event-open)").length) {
        return;
    }

    slider = this;
    startX = event.pageX;
    startScroll = this.scrollLeft;
    distance = 0;
});

$(document).on("mousemove", function (event) {
    if (!slider) {
        return;
    }

    distance = event.pageX - startX;

    if (Math.abs(distance) > 5) {
        slider.style.scrollSnapType = "none";
        slider.scrollLeft = startScroll - distance;
        event.preventDefault();
    }
});

$(document).on("mouseup", function () {
    if (slider) {
        slider.style.scrollSnapType = "";

        if (Math.abs(distance) > 5) {
            suppressClick = true;

            setTimeout(function () {
                suppressClick = false;
            }, 0);
        }

        slider = null;
    }
});

$(document).on("click", ".slider a, .slider button", function (event) {
    if (suppressClick) {
        event.preventDefault();
        event.stopImmediatePropagation();
    }
});

$(".format-link").on("click", function () {
    filterProducts(this.value, true);
});

$("#province").on("click", function () {
    filterProducts("Провинция", true);
});

$("#quiz").on("click", function () {
    step = 0;
    answers = [];
    openModal("#quiz-form", "Ваш личный цветочный камертон");
    showQuestion();
});

$("#options").on("change", "input", function () {
    $("#options label").removeClass("selected");
    $(this).parent().addClass("selected");
});

$("#back").on("click", function () {
    if (step === 0) {
        closeModal(true);
        return;
    }

    const answer = $("#options input:checked").val();

    if (answer !== undefined) {
        answers[step] = Number(answer);
    }

    step -= 1;
    showQuestion();
});

$("#quiz-form").on("submit", function (event) {
    event.preventDefault();

    if (!this.checkValidity()) {
        $("#options input").first().trigger("focus");
        return;
    }

    answers[step] = Number($("#options input:checked").val());

    if (step < 2) {
        step += 1;
        showQuestion();
        return;
    }

    const budgets = [[0, 1999], [2000, 4999], [5000, Infinity]];
    const [min, max] = budgets[answers[2]];

    recommendations = bouquets.filter(function (bouquet, index) {
        const profile = bouquetProfiles[index];
        return bouquet.price >= min && bouquet.price <= max
            && profile.feelings.includes(answers[0])
            && profile.occasions.includes(answers[1]);
    });

    added = 0;
    $(".filter").removeClass("active");
    showProducts();
    closeModal(false);

    $("#overlay").promise().done(function () {
        $("#catalog")[0].scrollIntoView();
    });
});

$(".filters .filter").on("click", function () {
    filterProducts(this.value, false);
});

$("#more").on("click", function () {
    added += 2;
    showProducts();
});

$("#products").on("click", ".bouquet-open", function () {
    if (suppressClick) {
        return;
    }

    const id = Number(this.value);
    const bouquet = bouquets[id];
    const fields = bouquetDetails[id];
    const types = { "Нота": "Маленький букет", "Гармония": "Средний букет", "Симфония": "Большой букет" };
    const images = $("#bouquet-detail .detail-photos").empty();
    const description = $("#detail-description").empty();
    const photos = bouquet.detailImages || [bouquet.image];

    photos.forEach(function (photo, index) {
        $("<img>", { src: "./images/" + photo, alt: index === 0 ? bouquet.name : "" }).appendTo(images);
    });

    $("#detail-title").text(bouquet.name);
    $("#detail-price").text(money(bouquet.price));
    $("#detail-add").val(id);
    $("<p>", { class: "detail-size", text: types[bouquet.type] }).appendTo(description);

    Object.keys(fields).forEach(function (name) {
        const row = $("<p>").appendTo(description);
        $("<strong>", { text: name + ": " }).appendTo(row);
        row.append(document.createTextNode(fields[name]));
    });

    openModal("#bouquet-detail", bouquet.type);
    images.scrollLeft(0);
});

$("#detail-add").on("click", function () {
    const id = this.value;

    cart[id] = (cart[id] || 0) + 1;
    updateCount();
    showCart();
    $("#close").trigger("focus");
});

$("#products").on("click", ".add", function () {
    const id = this.value;

    cart[id] = (cart[id] || 0) + 1;
    updateCount();

});

$("#request").on("click", function () {
    openModal("#request-form", "Заявка флористу");
});

$(document).on("click", ".event-open", function () {
    const index = Number(this.value);
    const event = workshops[index];
    const detail = eventDetails[index];
    const photos = $("#event-photos").empty();
    const description = $("#event-description").empty();
    const price = $("#event-detail-price").empty();

    [1, 3, 2].forEach(function (number) {
        $("<img>", {
            src: "./images/event-" + (index + 1) + "-" + number + ".png",
            alt: event.title + " — фото " + (photos.children().length + 1)
        }).appendTo(photos);
    });
    detail.paras.forEach(function (paragraph) {
        $("<p>", { text: paragraph }).appendTo(description);
    });
    detail.price.forEach(function (line) {
        $("<p>", { text: line }).appendTo(price);
    });
    $("#event-detail-title").text(event.title);
    $("#event-detail-lead").text(detail.lead);
    $("#event-detail-duration").text("Длительность: 1,5 часа.");
    $("#event-detail-date").text(event.date).prop("hidden", !event.date);
    $("#event-book").val(index).text(index ? "Оставить заявку" : "Записаться");
    openModal("#event-detail", "Мастер-класс");
    $("#modal").addClass(["event-wreath", "event-party", "event-team"][index]);
    photos.scrollLeft(0);
});

$(document).on("click", ".workshop", function () {
    const index = Number(this.value);

    if (index !== 0) {
        $("#personal-workshop").prop("selectedIndex", index === 3 ? 0 : index + 1);
        openModal("#personal-form", "Создадим красоту вместе");
        return;
    }

    const event = workshops[index];

    if ($("#event-title").text() !== event.title) {
        $("#event-form")[0].reset();
        $("#event-form input[type='tel']")[0].setCustomValidity("");
    }

    $("#event-title").text(event.title);
    $("#event-text").text(event.text);

    const title = width === 320 ? "Записаться на мастер-класс" : "Создадим красоту вместе";

    openModal("#event-form", title);
});

$(".call").on("click", function () {
    window.location.href = "tel:+79217156098";
});

$(".mail").on("click", function () {
    window.location.href = "mailto:simfoniya_sveteniya@gmail.com";
});

$(".to-top").on("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

$("#order-items").on("click", "button", function () {
    const id = this.value;

    if ($(this).hasClass("plus")) {
        cart[id] += 1;
    }

    if ($(this).hasClass("minus")) {
        cart[id] -= 1;
    }

    if ($(this).hasClass("remove") || cart[id] === 0) {
        delete cart[id];
    }

    showCart();
});

$("#method").on("change", showCart);

$("input[type='tel']").on("input", function () {
    const digits = this.value.replace(/\D/g, "");
    const valid = digits.length === 10 || digits.length === 11;

    this.setCustomValidity(!this.value || valid ? "" : "Введите номер из 10 или 11 цифр.");
});

$("#request-form, #event-form, #personal-form, #order-form, #inline-event").on("submit", function (event) {
    event.preventDefault();

    $(this).addClass("checked");
    if (!this.checkValidity()) {
        $(this).find(":invalid").first().trigger("focus");
        return;
    }

    $(this).removeClass("checked");

    const titles = {
        "request-form": "Заявка флористу",
        "event-form": "Запись на мастер-класс",
        "inline-event": "Запись на мастер-класс",
        "personal-form": "Заявка на личный мастер-класс",
        "order-form": "Заказ букета"
    };
    const fields = {
        name: "Имя", phone: "Телефон", email: "Электронная почта",
        date: "Дата", people: "Участники", workshop: "Мастер-класс",
        time: "Удобное время", method: "Получение", address: "Адрес", comment: "Комментарий"
    };
    const body = [];

    $(this).serializeArray().forEach(function (field) {
        if (fields[field.name] && field.value) {
            let value = field.value;
            if (field.name === "method") {
                value = value === "delivery" ? "Доставка" : "Самовывоз";
            }
            body.push(fields[field.name] + ": " + value);
        }
    });

    if (this.id === "event-form" || this.id === "inline-event") {
        body.unshift($(this).children("h2").text());
    }

    if (this.id === "order-form") {
        Object.keys(cart).forEach(function (id) {
            body.push(bouquets[id].name + " × " + cart[id]);
        });
        body.push("Итого: " + $("#total").text());
    }

    const title = titles[this.id];
    const href = "mailto:simfoniya_sveteniya@gmail.com?subject="
        + encodeURIComponent(title) + "&body=" + encodeURIComponent(body.join("\n"));

    window.location.href = href;
});

$("#modal").on("scroll", function () {
    const offset = this.scrollTop;
    $("#close").css("transform", "translateY(" + offset + "px)").toggleClass("scrolled", offset > 0);
});

$("#inline-close").on("click", function () {
    $("#inline-booking").prop("hidden", true);
});

$("#close").on("click", function () {
    closeModal(true);
});

$("#empty a").on("click", function () {
    closeModal(false);
});

$("#overlay").on("click", function (event) {
    if (event.target === this) {
        closeModal(true);
    }
});

$(document).on("keydown", function (event) {
    if (event.key === "Escape") {
        if (!$("#overlay").prop("hidden")) {
            closeModal(true);
        } else if ($("#burger").attr("aria-expanded") === "true") {
            setMenu(false);
            $("#burger").trigger("focus");
        }
    }

    if (event.key === "Tab" && !$("#overlay").prop("hidden")) {
        const controls = $("#modal")
            .find("button, a, input, select, textarea")
            .filter(":visible:enabled");

        const first = controls[0];
        const last = controls[controls.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});