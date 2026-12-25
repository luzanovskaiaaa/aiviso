import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Фото постельного белья и текстиля для WB и Ozon — Aiviso",
  description: "Как снять постельное бельё, полотенца и пледы для маркетплейса: свет, складки, цвет, кадры и ошибки. Чек-лист из 14 пунктов и расчёт бюджета.",
  alternates: { canonical: "/blog/kak-fotografirovat-tekstil-dlya-doma" },
  openGraph: {
    title: "Как фотографировать текстиль для дома: бельё, полотенца, пледы",
    description: "Свет, складки, точный цвет и порядок кадров. Разбор с цифрами и чек-листом для карточек на Wildberries и Ozon.",
    url: "/blog/kak-fotografirovat-tekstil-dlya-doma",
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "фото постельного белья для маркетплейса",
    "как фотографировать текстиль",
    "фото полотенец wildberries",
    "фото пледов ozon",
    "текстиль для дома карточка товара",
    "съёмка постельного белья",
    "цвет товара на фото",
    "возвраты текстиль",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как фотографировать текстиль для дома: постельное бельё, полотенца, пледы",
  description: "Свет, складки, точный цвет и порядок кадров для карточек текстиля на Wildberries и Ozon.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/kak-fotografirovat-tekstil-dlya-doma",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Фото текстиля для дома", item: "https://aiviso.ru/blog/kak-fotografirovat-tekstil-dlya-doma" },
  ],
};

const styles = {
  h2: { fontSize: 24, fontWeight: 700, margin: "40px 0 12px", lineHeight: 1.3 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 600, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
};

export default function KakFotografirovatTekstilDlyaDoma() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 80px", fontFamily: "system-ui, -apple-system, sans-serif", color: "#1f2937", lineHeight: 1.75, fontSize: 16 }}>
        <nav aria-label="Хлебные крошки" style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Главная</Link>
          {" → "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Блог</Link>
          {" → "}
          <span style={{ color: "#1f2937" }}>Фото текстиля для дома</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Как фотографировать текстиль для дома: постельное бельё, полотенца, пледы
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 25 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Текстиль покупают руками и глазами одновременно, а на маркетплейсе остаются только глаза.
          Поэтому три вещи решают всё: видна ли фактура, совпадает ли цвет с реальным и понятно ли,
          что именно лежит в комплекте. Разберём, как снять это без студии и с минимумом возвратов.
        </p>

        <h2 style={styles.h2}>Почему текстиль возвращают чаще остальных</h2>
        <p style={styles.p}>
          В категории «Дом и текстиль» главная причина возвратов — «не соответствует фото».
          По нашим наблюдениям на каталогах клиентов, у постельного белья и пледов доля возвратов по этой причине
          доходит до 6–9%, при том что у среднего товара она около 3–4%. Три типичных источника:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Цвет.</strong> Серо-голубой на фото превращается в серо-зелёный в реальности.</li>
          <li style={styles.li}><strong>Фактура.</strong> Сатин выглядит как шёлк, а приходит хлопок с матовой поверхностью.</li>
          <li style={styles.li}><strong>Размер и комплектность.</strong> Покупатель ждал двуспальный комплект с двумя наволочками 70×70, а получил одну.</li>
        </ul>
        <p style={styles.p}>
          Каждый из этих пунктов закрывается отдельным кадром. Если их нет в карточке, вопросы уходят в чат
          поддержки или превращаются в возврат.
        </p>

        <h2 style={styles.h2}>Свет: как показать фактуру и не испортить цвет</h2>
        <h3 style={styles.h3}>Боковой мягкий свет</h3>
        <p style={styles.p}>
          Окно сбоку и белый лист пенокартона с противоположной стороны — этого достаточно. Свет под углом
          около 45° выделяет плетение сатина, махру полотенца и ворс пледа. Прямой фронтальный свет
          «сплющивает» ткань, а фактура пропадает.
        </p>
        <h3 style={styles.h3}>Один источник света одной температуры</h3>
        <p style={styles.p}>
          Смесь тёплой лампы и дневного света даёт цветные оттенки на белом и светлом. Выключите верхний свет,
          снимайте днём у окна или под двумя лампами на 5000–5500 К. Это самая частая причина того, что
          белое бельё выглядит жёлтым.
        </p>
        <h3 style={styles.h3}>Баланс белого по серой карте</h3>
        <p style={styles.p}>
          Серая карта стоит 300–500 ₽. Один кадр с ней в начале серии позволяет выставить баланс белого
          и затем применить его ко всем снимкам. Для телефона достаточно зафиксировать экспозицию и баланс
          долгим нажатием и не менять их на всей серии.
        </p>

        <h2 style={styles.h2}>Подготовка: гладкость решает половину результата</h2>
        <p style={styles.p}>
          Складки на фото воспринимаются как плохое качество ткани. Отпаривайте каждую вещь, а не гладьте
          «на глаз»: отпариватель за 2 500–4 000 ₽ окупается на первой партии. Для сатина и перкаля
          отпаривайте за 10 минут до съёмки, пока ткань не успела смяться снова.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Выложите комплект на кровать, заправьте простыню под матрас, а не просто накиньте.</li>
          <li style={styles.li}>Подушки взбейте и положите под одинаковым углом, наволочки без заломов на уголках.</li>
          <li style={styles.li}>Полотенца сложите по правилу «рулет» или «стопка», края ровно по линии.</li>
          <li style={styles.li}>Плед оставьте одной мягкой волной, а не жёстким прямоугольником.</li>
        </ul>

        <h2 style={styles.h2}>Набор кадров для карточки</h2>
        <p style={styles.p}>
          Для текстиля хорошо работает схема из 9 кадров. Первый кадр идёт в листинг, остальные отвечают на вопросы покупателя по порядку.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>№</th>
              <th style={styles.th}>Кадр</th>
              <th style={styles.th}>Какой вопрос закрывает</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={styles.td}>1</td><td style={styles.td}>Комплект целиком на чистом фоне или кровати</td><td style={styles.td}>Что я получу</td></tr>
            <tr><td style={styles.td}>2</td><td style={styles.td}>Крупный план ткани с боковым светом</td><td style={styles.td}>Какая фактура</td></tr>
            <tr><td style={styles.td}>3</td><td style={styles.td}>Раскладка: простыня, пододеяльник, наволочки с размерами</td><td style={styles.td}>Что входит и какие размеры</td></tr>
            <tr><td style={styles.td}>4</td><td style={styles.td}>Интерьер: спальня или гостиная</td><td style={styles.td}>Как это выглядит дома</td></tr>
            <tr><td style={styles.td}>5</td><td style={styles.td}>Швы, молния, пуговицы, ярлык</td><td style={styles.td}>Качество пошива</td></tr>
            <tr><td style={styles.td}>6</td><td style={styles.td}>Цвет рядом с другими цветами линейки</td><td style={styles.td}>Какие варианты есть</td></tr>
            <tr><td style={styles.td}>7</td><td style={styles.td}>Состав и уход (инфографика)</td><td style={styles.td}>Стирка, усадка, плотность</td></tr>
            <tr><td style={styles.td}>8</td><td style={styles.td}>Упаковка</td><td style={styles.td}>Подходит ли в подарок</td></tr>
            <tr><td style={styles.td}>9</td><td style={styles.td}>Таблица размеров на кровать 1,5 / 2 / евро</td><td style={styles.td}>Подойдёт ли на мою кровать</td></tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Подробнее про порядок и число кадров — в материале{" "}
          <Link href="/blog/skolko-foto-v-kartochke" style={{ color: "#7c3aed", textDecoration: "underline" }}>«Сколько фото в карточке на WB и Ozon»</Link>.
          Размеры файлов и аспект 3:4 описаны в статье{" "}
          <Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed", textDecoration: "underline" }}>про размеры фото для маркетплейсов</Link>.
        </p>

        <h2 style={styles.h2}>Точный цвет: как не получить возврат из-за оттенка</h2>
        <p style={styles.p}>
          Экраны у покупателей разные, поэтому полностью убрать расхождения нельзя. Снизить их можно:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Не повышайте насыщенность в редакторе. Прибавка «для красоты» +15% ведёт к жалобам на цвет.</li>
          <li style={styles.li}>Давайте название цвета, близкое к реальному: «пыльная роза», «графит», «шалфей», а не «серый» и «зелёный».</li>
          <li style={styles.li}>Один кадр делайте с белым листом в кадре. Покупатель сравнит оттенок с тем, что у него дома.</li>
          <li style={styles.li}>Проверьте результат на двух телефонах разных марок до загрузки.</li>
        </ul>
        <p style={styles.p}>
          Пример из практики: селлер сатинового белья в оттенке «шалфей» получал 11% возвратов с формулировкой «цвет не как на фото».
          После переснятых кадров без повышения насыщенности и добавления образца ткани на белой бумаге возвраты по этой причине упали до 5%
          за два месяца. Про влияние кадров на возвраты есть отдельный разбор —{" "}
          <Link href="/blog/vozvrat-tovarov-foto" style={{ color: "#7c3aed", textDecoration: "underline" }}>фото и возвраты</Link>.
        </p>

        <h2 style={styles.h2}>Три формата съёмки: что выбрать</h2>
        <h3 style={styles.h3}>Предметная съёмка на белом</h3>
        <p style={styles.p}>
          Подходит для полотенец, наволочек, комплектов постельного белья. Быстро: 10–15 минут на артикул.
          Из этого кадра потом делаются все остальные.
        </p>
        <h3 style={styles.h3}>Съёмка на кровати или диване</h3>
        <p style={styles.p}>
          Показывает масштаб и то, как бельё смотрится в комнате. Нужна нейтральная стена и однотонное покрывало
          под низ, иначе рисунок конкурирует с принтом товара.
        </p>
        <h3 style={styles.h3}>Интерьерная сцена</h3>
        <p style={styles.p}>
          Спальня с растением, лампой и деревянной тумбой работает для плед и покрывал. Такие кадры
          дорого снимать вживую, поэтому их выгодно генерировать из чистой предметки:
          так сохраняются реальный рисунок и цвет изделия, меняется только окружение. Подробнее —{" "}
          <Link href="/blog/lifestyle-foto-dlya-marketpleis" style={{ color: "#7c3aed", textDecoration: "underline" }}>про lifestyle-фото</Link>.
        </p>

        <h2 style={styles.h2}>Особенности по видам текстиля</h2>
        <h3 style={styles.h3}>Постельное бельё</h3>
        <p style={styles.p}>
          Главная задача — показать, что именно в комплекте. Покупатели часто путают «евро» и «2-спальный»,
          поэтому на раскладке подпишите размер каждого предмета: простыня 220×240, пододеяльник 200×220,
          наволочки 70×70 — две штуки. Для принтов снимите один крупный кадр рисунка целиком, без обрезки раппорта.
          Если рисунок асимметричный, покажите, как он выглядит на заправленной кровати: это снимает вопрос
          «а как будет смотреться на самом деле».
        </p>
        <h3 style={styles.h3}>Полотенца и халаты</h3>
        <p style={styles.p}>
          Плотность махры (400, 500 или 600 г/м²) покупатель на глаз не определит. Покажите её через
          макро-кадр петель и поставьте цифру на инфографику. Для банного полотенца добавьте кадр со сложенной
          стопкой рядом с обычным предметом для масштаба, например с флаконом шампуня 400 мл. В категории
          полотенец такой кадр заметно сокращает вопросы «а оно большое?».
        </p>
        <h3 style={styles.h3}>Пледы и покрывала</h3>
        <p style={styles.p}>
          Здесь работает «ощущение». Снимите руку, которая проводит по ворсу, или складку, в которой видна
          мягкость. Отдельно покажите изнанку: селлеры часто забывают её, а покупатель по изнанке судит
          о плотности. И обязательно укажите размер в сантиметрах прямо на главной инфографике: 150×200 и
          200×220 выглядят на фото одинаково.
        </p>

        <h2 style={styles.h2}>Типичные ошибки в карточках текстиля</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Все кадры сняты на одной кровати с одним фоном. Покупатель листает и видит одно и то же.</li>
          <li style={styles.li}>Первое фото — модель в интерьере, а сам комплект едва виден. Для листинга нужен чёткий предмет.</li>
          <li style={styles.li}>Фото взяты у поставщика и совпадают у десятков конкурентов. Алгоритм площадки такие карточки не выделяет.</li>
          <li style={styles.li}>На инфографике мелкий текст. На телефоне он нечитаем, а 80% заказов идёт с телефона.</li>
          <li style={styles.li}>Нет кадра с упаковкой, хотя 30–40% покупок текстиля идёт в подарок, особенно в ноябре и декабре.</li>
        </ul>

        <h2 style={styles.h2}>Как обновить старую карточку и не потерять позиции</h2>
        <p style={styles.p}>
          Если карточка уже продаёт, менять все кадры за один день рискованно. Начните с кадров 2, 3 и 9:
          крупный план, раскладка и таблица размеров. Первое фото оставьте на неделю, затем замените его
          и сравните CTR. Подробный порядок действий описан в статье{" "}
          <Link href="/blog/obnovit-foto-kartochki-bez-poteri-pozitsiy" style={{ color: "#7c3aed", textDecoration: "underline" }}>как обновить фото карточки без потери позиций</Link>.
          Как оценивать результат смены кадров, расскажет материал про{" "}
          <Link href="/blog/ab-test-kartochki-marketpleys" style={{ color: "#7c3aed", textDecoration: "underline" }}>A/B-тест карточки</Link>.
        </p>

        <h2 style={styles.h2}>Сколько это стоит</h2>
        <p style={styles.p}>
          Допустим, у вас 30 артикулов текстиля, по 9 кадров на карточку, всего 270 кадров.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Студия с интерьерной съёмкой:</strong> 2 500–4 000 ₽ за артикул, итого 75 000–120 000 ₽.</li>
          <li style={styles.li}><strong>Своя съёмка предметки + AI-сцены:</strong> 1 800 ₽ на карту и фон, дальше по 15–30 ₽ за сгенерированный кадр. Около 6 000–9 000 ₽ на весь каталог.</li>
        </ul>
        <p style={styles.p}>
          Разница в 10–15 раз, при условии что исходная предметка снята аккуратно и цвет в ней точный.
          Сравнение подходов — в статье{" "}
          <Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed", textDecoration: "underline" }}>AI vs фотограф</Link>.
        </p>

        <h2 style={styles.h2}>Чек-лист перед загрузкой карточки</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Ткань отпарена, нет заломов и пятен.</li>
          <li style={styles.li}>Свет одной температуры, боковой, без смешанных ламп.</li>
          <li style={styles.li}>Баланс белого выставлен по серой карте.</li>
          <li style={styles.li}>Насыщенность не поднималась в редакторе.</li>
          <li style={styles.li}>Первый кадр показывает весь комплект, фон белый или светлый.</li>
          <li style={styles.li}>Есть крупный план фактуры.</li>
          <li style={styles.li}>Есть раскладка с размерами каждого предмета.</li>
          <li style={styles.li}>Размеры на кровать 1,5 / 2 / евро указаны в таблице.</li>
          <li style={styles.li}>Состав и плотность ткани (например, 120 г/м²) вынесены на инфографику.</li>
          <li style={styles.li}>Название цвета соответствует реальному.</li>
          <li style={styles.li}>Кадр с упаковкой показан для товаров под подарок.</li>
          <li style={styles.li}>Формат 3:4, размер 900 × 1200 для WB и Ozon.</li>
          <li style={styles.li}>Результат проверен на двух разных экранах.</li>
          <li style={styles.li}>Текст на картинках читается на экране телефона.</li>
        </ul>

        <h2 style={styles.h2}>Вывод</h2>
        <p style={styles.p}>
          Текстиль продаётся фактурой и цветом. Постройте карточку так, чтобы ответы на главные вопросы
          покупателя были в кадрах, а не в чате. Снимите аккуратную предметку, зафиксируйте цвет,
          а сцены и интерьеры делайте из неё. Остальные материалы по съёмке собраны в{" "}
          <Link href="/blog" style={{ color: "#7c3aed", textDecoration: "underline" }}>блоге Aiviso</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Хотите проверить на своём текстиле?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}— загрузите фото комплекта или полотенца и получите готовые кадры в формате 3:4 для WB и Ozon.
            Подробности о сервисе — на <Link href="/" style={{ color: "#7c3aed", textDecoration: "underline" }}>главной странице</Link>.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/kak-fotografirovat-odezhdu" style={{ color: "#7c3aed" }}>Как фотографировать одежду для маркетплейсов</Link></li>
          <li><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки</Link></li>
          <li><Link href="/blog/foto-dlya-wildberries" style={{ color: "#7c3aed" }}>Фото для Wildberries</Link></li>
        </ul>
      </article>
    </>
  );
}
