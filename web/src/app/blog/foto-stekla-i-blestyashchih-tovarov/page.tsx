import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Фото стекла и блестящих товаров для WB и Ozon — Aiviso",
  description: "Как снимать стекло, металл и глянец для Wildberries и Ozon: свет, блики, фон, ошибки. Чек-лист из 15 пунктов и кейс с ростом CTR до 4,1%.",
  keywords: [
    "фото стекла для маркетплейса",
    "как фотографировать блестящие товары",
    "блики на фото товара",
    "съёмка стеклянной посуды",
    "фото металла для wildberries",
    "фото глянцевых товаров ozon",
    "софтбокс для предметной съёмки",
    "прозрачный товар на белом фоне",
  ],
  alternates: { canonical: "/blog/foto-stekla-i-blestyashchih-tovarov" },
  openGraph: {
    title: "Фото стекла и блестящих товаров для WB и Ozon",
    description: "Свет, блики, фон и чек-лист из 15 пунктов. Кейс: CTR с 1,8% до 4,1% после переделки кадров.",
    url: "/blog/foto-stekla-i-blestyashchih-tovarov",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Фото стекла и блестящих товаров для маркетплейса: как убрать блики и показать форму",
  description: "Гайд по съёмке стекла, металла и глянца для Wildberries и Ozon: схемы света, фон, типичные ошибки и чек-лист из 15 пунктов.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/foto-stekla-i-blestyashchih-tovarov",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Фото стекла и блестящих товаров", item: "https://aiviso.ru/blog/foto-stekla-i-blestyashchih-tovarov" },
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
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
};

export default function FotoSteklaIBlestyashchihTovarov() {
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
          <span style={{ color: "#1f2937" }}>Фото стекла и блестящих товаров</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Фото стекла и блестящих товаров: как убрать блики и показать форму
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>2 января 2027 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Стакан, чайник, украшение или крышка от термоса ловят каждую лампу и окно в комнате.
          На карточке это выглядит как белые пятна, кривое отражение фотографа и потерянный контур.
          Разберём, как снимать стекло, металл и глянец так, чтобы покупатель видел форму, а не блики.
        </p>

        <h2 style={styles.h2}>Почему блестящие товары снимать сложнее всего</h2>
        <p style={styles.p}>
          Матовый предмет рассеивает свет, и вы видите его цвет. Глянцевый предмет работает как зеркало:
          он показывает то, что вокруг. Окно, потолок, ваша куртка, штатив. Поэтому главная задача в съёмке
          блестящего товара — не «осветить» его, а <strong>управлять тем, что в нём отражается</strong>.
        </p>
        <p style={styles.p}>
          Один наш клиент продавал набор стеклянных стаканов на Wildberries. Снимал на телефон у окна, на белом
          листе ватмана. CTR карточки держался на 1,8% при среднем по категории около 3%. На главном фото стаканы
          сливались с фоном, по левому краю шла яркая полоса от окна, внутри отражалась люстра. После переделки
          по схеме ниже (два софтбокса, чёрные карточки по краям, светлый градиентный фон) CTR вырос до 4,1%
          за три недели. Камеру не меняли.
        </p>

        <h2 style={styles.h2}>Три типа поверхностей и что с ними делать</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Поверхность</th>
              <th style={styles.th}>Проблема</th>
              <th style={styles.th}>Решение</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Прозрачное стекло</td>
              <td style={styles.td}>Сливается с фоном, нет контура</td>
              <td style={styles.tdAccent}>Тёмные полосы по краям (чёрные карточки), светлый фон сзади</td>
            </tr>
            <tr>
              <td style={styles.td}>Полированный металл</td>
              <td style={styles.td}>Зеркальные пятна, отражение фотографа</td>
              <td style={styles.tdAccent}>Большой рассеянный источник, съёмка через «тоннель» из белой ткани</td>
            </tr>
            <tr>
              <td style={styles.td}>Глянцевый пластик и лак</td>
              <td style={styles.td}>Блик-«лампа» в центре кадра</td>
              <td style={styles.tdAccent}>Поляризационный фильтр или смещение света на 30–45°</td>
            </tr>
            <tr>
              <td style={styles.td}>Матовое стекло</td>
              <td style={styles.td}>Серый и плоский вид</td>
              <td style={styles.tdAccent}>Боковой свет, чтобы показать фактуру</td>
            </tr>
          </tbody>
        </table>

        <h3 style={styles.h3}>Прозрачное стекло: съёмка по тёмному полю</h3>
        <p style={styles.p}>
          Контур стекла виден только там, где оно преломляет тёмное. Поставьте по бокам от предмета две чёрные
          карточки (чёрный картон А3 или ткань на рамке), а сзади светлый фон с мягким источником. Получите тонкие
          тёмные линии по краям стакана, и форма читается сразу.
        </p>

        <h3 style={styles.h3}>Металл: большой мягкий свет и «тоннель»</h3>
        <p style={styles.p}>
          Чайник или кастрюля отражают всё. Рабочий приём: накройте предмет полукольцом из белой ткани или
          ватмана, оставив только отверстие для объектива. Свет направьте на эту «палатку», а не на предмет.
          Отражения станут ровными, без резких белых пятен. Кадр снимайте с 2–3 метров на длинном фокусе
          (портретный режим телефона 2x–3x), чтобы в металле не отражался сам фотограф.
        </p>

        <h3 style={styles.h3}>Глянец: угол важнее мощности света</h3>
        <p style={styles.p}>
          Угол падения равен углу отражения. Если блик лежит в центре, сдвиньте источник в сторону на 30–45°
          от оси камеры. Если есть поляризационный фильтр (клипса на телефон стоит 600–1 500 ₽), он убирает
          до 70% бликов на пластике и лаке. На металле и стекле работает хуже.
        </p>

        <h2 style={styles.h2}>Схема света: минимальный набор за 5 000–8 000 ₽</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Два софтбокса 50×70 см с постоянным светом 5500K: 3 000–4 500 ₽ за пару.</li>
          <li style={styles.li}>Светлый фон: лист матового пластика или ватмана, от 300 ₽.</li>
          <li style={styles.li}>Чёрный картон или ткань для «режущих» карточек: 200–500 ₽.</li>
          <li style={styles.li}>Штатив для телефона: 700–1 500 ₽.</li>
          <li style={styles.li}>Белая ткань или калька для «тоннеля»: 300 ₽.</li>
        </ul>
        <p style={styles.p}>
          Софтбоксы ставьте по бокам под углом примерно 45° к предмету и чуть выше уровня глаз. Третий источник
          (белый лист) положите сзади-снизу, если нужно подсветить дно прозрачной посуды.
        </p>

        <h2 style={styles.h2}>Фон и белый цвет</h2>
        <p style={styles.p}>
          Требования площадок к фону мы разбирали в статье{" "}
          <Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>про размеры и форматы фото</Link>.
          Для стекла белый фон часто делает только хуже: прозрачный предмет исчезает. Безопасное решение: светло-серый
          градиент (от #f3f4f6 внизу до белого вверху) и тёмный контур. Главное фото на WB и Ozon должно оставаться
          чистым, без лишних объектов и надписей.
        </p>
        <p style={styles.p}>
          Для второго и третьего кадра можно взять цветной или интерьерный фон: стекло на деревянном столе, металл
          рядом с едой. Такие кадры показывают, как вещь выглядит в жизни, и дают глубину.
        </p>

        <h2 style={styles.h2}>Ошибки, которые мы видим чаще всего</h2>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Вспышка телефона.</strong> Даёт белое пятно в центре на любой гладкой поверхности.</li>
          <li style={styles.li}><strong>Съёмка у окна без рассеивателя.</strong> Окно отражается в предмете как яркий прямоугольник.</li>
          <li style={styles.li}><strong>Отпечатки пальцев и пыль.</strong> На стекле и металле видны всегда. Протирайте микрофиброй в перчатках перед каждым кадром.</li>
          <li style={styles.li}><strong>Отражение фотографа.</strong> Тёмная фигура в боку чайника. Закройте её тканью или снимите с дальней дистанции.</li>
          <li style={styles.li}><strong>Пересвет светлых краёв.</strong> Стекло теряет контур. Снизьте экспозицию на 0,3–0,7 ступени.</li>
          <li style={styles.li}><strong>Цвет окружения в металле.</strong> Жёлтая стена даёт жёлтый оттенок на хроме. Вокруг стола держите нейтральный фон.</li>
        </ul>

        <h2 style={styles.h2}>Ретушь: что можно править, а что нельзя</h2>
        <p style={styles.p}>
          Можно: убрать пыль, царапины на фоне, лишнее отражение штатива, выровнять белый баланс, подтянуть контраст
          по краям. Нельзя: дорисовывать отсутствующий узор, менять цвет стекла, «полировать» потёртости, которые есть
          на реальном товаре. Покупатель получит вещь с царапиной и оформит возврат с причиной «не соответствует фото».
        </p>
        <p style={styles.p}>
          Если съёмка не дала чистого кадра, есть запасной путь: загрузить лучший исходник в{" "}
          <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> и сгенерировать чистый фон и дополнительные
          сцены. QC-агент сверяет результат с исходником, так что форма и детали остаются как у реального товара.
          Подробнее, как это работает, в статье{" "}
          <Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed" }}>AI vs фотограф</Link>.
        </p>

        <h2 style={styles.h2}>Какие кадры нужны в карточке</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>№</th>
              <th style={styles.th}>Кадр</th>
              <th style={styles.th}>Задача</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={styles.td}>1</td><td style={styles.td}>Общий план, чистый фон</td><td style={styles.td}>Главное фото, клик из выдачи</td></tr>
            <tr><td style={styles.td}>2</td><td style={styles.td}>Товар в использовании</td><td style={styles.td}>Показать масштаб и назначение</td></tr>
            <tr><td style={styles.td}>3</td><td style={styles.td}>Крупный план детали (ручка, край, гравировка)</td><td style={styles.td}>Качество материала</td></tr>
            <tr><td style={styles.td}>4</td><td style={styles.td}>Размеры на инфографике</td><td style={styles.td}>Меньше вопросов и возвратов</td></tr>
            <tr><td style={styles.td}>5</td><td style={styles.td}>Комплектация и упаковка</td><td style={styles.td}>Что придёт покупателю</td></tr>
            <tr><td style={styles.td}>6</td><td style={styles.td}>Сцена в интерьере</td><td style={styles.td}>Эмоция и контекст</td></tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Размеры итоговых файлов: 900×1200 для Wildberries и Ozon, формат 3:4. Снимайте в запас (на 30–40% шире
          товара), чтобы хватило полей под кадрирование и бейджи площадок.
        </p>

        <h2 style={styles.h2}>Чек-лист перед загрузкой</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Предмет протёрт, отпечатков и пыли нет при увеличении 200%.</li>
          <li style={styles.li}>Вспышка выключена, окно закрыто или закрыто рассеивателем.</li>
          <li style={styles.li}>Свет идёт от двух больших мягких источников, а не от лампы без рассеивателя.</li>
          <li style={styles.li}>Контур стекла читается тёмной линией по краю.</li>
          <li style={styles.li}>Блик не лежит в центре главной плоскости товара.</li>
          <li style={styles.li}>Фотограф и штатив не видны в отражениях.</li>
          <li style={styles.li}>Белые участки не пересвечены: на гистограмме нет пика у правого края.</li>
          <li style={styles.li}>Цвет металла нейтральный, без жёлтого или синего оттенка от стен.</li>
          <li style={styles.li}>Фон не сливается с прозрачным предметом.</li>
          <li style={styles.li}>На главном кадре нет лишних предметов и надписей.</li>
          <li style={styles.li}>Есть хотя бы один крупный план детали.</li>
          <li style={styles.li}>Есть кадр с масштабом (рука, знакомый предмет или габариты).</li>
          <li style={styles.li}>Ретушь убрала пыль, но не изменила форму и цвет.</li>
          <li style={styles.li}>Формат 3:4, 900×1200, JPEG, профиль sRGB.</li>
          <li style={styles.li}>Кадры проверены на экране телефона: на миниатюре 150 px предмет различим.</li>
        </ul>

        <h2 style={styles.h2}>Вывод</h2>
        <p style={styles.p}>
          Блестящий товар не требует дорогой техники. Ему нужны большие мягкие источники, тёмные карточки для контура
          и внимание к тому, что отражается в поверхности. Потратьте вечер на настройку схемы, снимите серию и проверьте
          кадры на миниатюре. Если результат стабильный, повторяйте схему для всего каталога: каждая следующая съёмка
          займёт в три раза меньше времени.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Есть хороший исходник, но нужны сцены и фон?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Открыть Aiviso</Link>
            {" "}и загрузить фото товара. На старте 13 кредитов бесплатно.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/kak-fotografirovat-tovar-doma" style={{ color: "#7c3aed" }}>Как фотографировать товар дома</Link></li>
          <li><Link href="/blog/kompozitsiya-foto-tovara" style={{ color: "#7c3aed" }}>Композиция фото товара</Link></li>
          <li><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Главная Aiviso</Link></li>
        </ul>
      </article>
    </>
  );
}
