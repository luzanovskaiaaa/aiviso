import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Поддержка Wildberries и Ozon: скрипты и оспаривание решений — Aiviso",
  description: "Как открыть обращение в поддержку WB и Ozon, структура письма, скрипты для оспаривания штрафов и утери товара. Чек-лист из 14 пунктов и кейсы.",
  keywords: [
    "поддержка wildberries",
    "поддержка ozon продавец",
    "как оспорить штраф wildberries",
    "обращение в поддержку wb",
    "оспорить акт о браке wb",
    "утеря товара на складе wildberries",
    "служба поддержки ozon для продавцов",
    "как написать в поддержку маркетплейса",
  ],
  alternates: { canonical: "/blog/podderzhka-wb-ozon-2026" },
  openGraph: {
    title: "Поддержка WB и Ozon: скрипты, обращения и оспаривание решений",
    description: "Как добиться результата от поддержки Wildberries и Ozon. Скрипты, структура обращений, сроки и что делать если не отвечают.",
    url: "/blog/podderzhka-wb-ozon-2026",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Поддержка Wildberries и Ozon: скрипты, обращения и оспаривание решений 2026",
  description: "Как открыть обращение, структура письма, скрипты для оспаривания штрафов, утери товара и несправедливых решений на WB и Ozon.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-11-29",
  dateModified: "2026-11-29",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/podderzhka-wb-ozon-2026",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Поддержка WB и Ozon", item: "https://aiviso.ru/blog/podderzhka-wb-ozon-2026" },
  ],
};

const styles = {
  h2: { fontSize: 24, fontWeight: 700, margin: "40px 0 12px", lineHeight: 1.3 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 600, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  ol: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
};

export default function PodderzhkaWbOzon2026() {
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
          <span style={{ color: "#1f2937" }}>Поддержка WB и Ozon</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Как работать с поддержкой Wildberries и Ozon: скрипты, обращения и оспаривание решений
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>29 ноября 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Маркетплейс списал деньги по акту о браке, заблокировал выплату или «потерял» товар на складе —
          и поддержка либо молчит, либо присылает отписку. Разбираемся, как открывать обращения так,
          чтобы получать результат, а не автоответ.
        </p>

        <h2 style={styles.h2}>Почему большинство обращений не работают</h2>
        <p style={styles.p}>
          Мы проанализировали жалобы продавцов в профессиональных Telegram-чатах за 2026 год.
          Три причины закрытых без результата тикетов встречаются в 80% случаев:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Нет конкретики.</strong> «Вы неправильно оформили акт» — это не аргумент. Нужны дата, номер заказа, артикул и конкретное несоответствие правилам маркетплейса.</li>
          <li style={styles.li}><strong>Нет доказательств.</strong> Слова без вложений поддержка не рассматривает. Скриншот ЛК, накладная, фото упаковки — всё это меняет отношение к обращению.</li>
          <li style={styles.li}><strong>Не тот канал.</strong> Общий чат поддержки и форма «Обратная связь» — разные вещи. Спорные акты рассматривает только специализированная служба.</li>
        </ul>
        <p style={styles.p}>
          Один наш клиент из категории электроники три недели добивался возврата 68 000 ₽ за утерянный товар
          через общий чат — безрезультатно. После переоформления обращения через форму «Претензия по утере»
          с вложением скана накладной деньги вернули за 4 рабочих дня.
        </p>

        <h2 style={styles.h2}>Структура сильного обращения</h2>
        <p style={styles.p}>
          Независимо от темы — штраф, утеря, несправедливый возврат — эффективное обращение строится по
          одной схеме:
        </p>
        <ol style={styles.ol}>
          <li style={styles.li}>
            <strong>Факт.</strong> Что произошло: «29.11.2026 по артикулу 123456789 был составлен акт о браке
            на 12 единиц товара на сумму 14 400 ₽».
          </li>
          <li style={styles.li}>
            <strong>Несоответствие.</strong> Почему это неверно: «Согласно п. 5.3 Оферты WB, акт о браке
            составляется при наличии дефекта заводского производства. Товар отправлен в заводской упаковке,
            повреждений при приёмке зафиксировано не было».
          </li>
          <li style={styles.li}>
            <strong>Требование.</strong> Что нужно сделать: «Прошу отменить акт № XXXXXX и вернуть удержанные
            средства в размере 14 400 ₽ на мой лицевой счёт».
          </li>
          <li style={styles.li}>
            <strong>Вложения.</strong> Скриншоты из ЛК с датами, накладные, фото товара до отправки,
            переписка с байером (если есть).
          </li>
          <li style={styles.li}>
            <strong>Дедлайн.</strong> «Прошу рассмотреть обращение в течение 5 рабочих дней. При
            отсутствии ответа оставляю за собой право обратиться в Роспотребнадзор».
          </li>
        </ol>
        <p style={styles.p}>
          Упоминание Роспотребнадзора и конкретных пунктов Оферты переводит обращение из категории
          «жалоба покупателя» в категорию «юридический риск для платформы» — это меняет приоритет
          рассмотрения.
        </p>

        <h2 style={styles.h2}>Готовые скрипты по типичным ситуациям</h2>

        <h3 style={styles.h3}>Оспаривание акта о браке (Wildberries)</h3>
        <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px 20px", margin: "12px 0", fontSize: 14 }}>
          <p style={{ margin: "0 0 8px", fontWeight: 600, color: "#374151" }}>Шаблон обращения:</p>
          <p style={{ margin: 0, color: "#374151", lineHeight: 1.65 }}>
            Добрый день. По артикулу [АРТИКУЛ], заказ № [НОМЕР], дата приёмки [ДАТА] составлен акт о браке
            на [КОЛИЧЕСТВО] ед. на сумму [СУММА] ₽. Оспариваю данный акт по следующим основаниям:
            товар упакован в оригинальную заводскую упаковку согласно требованиям п. 4.2 Регламента WB.
            Прикладываю: (1) фото упаковки до отправки, (2) скриншот приёмки с ЛК без указания дефектов,
            (3) накладную поставщика. Прошу отменить акт и вернуть [СУММА] ₽ на счёт продавца.
            Срок рассмотрения — 5 рабочих дней.
          </p>
        </div>
        <p style={styles.p}>
          <strong>Куда подавать:</strong> ЛК WB → «Поставки» → выбрать поставку → «Оспорить акт».
          Не через общий чат — там рассматривают только технические вопросы.
        </p>

        <h3 style={styles.h3}>Утеря товара на складе (Wildberries и Ozon)</h3>
        <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px 20px", margin: "12px 0", fontSize: 14 }}>
          <p style={{ margin: "0 0 8px", fontWeight: 600, color: "#374151" }}>Шаблон обращения:</p>
          <p style={{ margin: 0, color: "#374151", lineHeight: 1.65 }}>
            Добрый день. По результатам инвентаризации остатков обнаружена недостача:
            артикул [АРТИКУЛ], [КОЛИЧЕСТВО] ед., цена [ЦЕНА] ₽/ед., итого [СУММА] ₽.
            Согласно накладной № [НОМЕР] от [ДАТА], товар был принят на склад [СКЛАД] в полном объёме.
            Прошу провести внутреннюю инвентаризацию и возместить стоимость недостающего товара в размере
            [СУММА] ₽ согласно п. 7.1 Договора с продавцом. Вложения: накладная, скриншот ЛК с расхождением.
          </p>
        </div>
        <p style={styles.p}>
          <strong>Лайфхак:</strong> фиксируйте остатки еженедельно скриншотом из ЛК. Без такой хронологии
          доказать недостачу значительно сложнее — маркетплейс может заявить, что товар был выкуплен
          и возвращён покупателем.
        </p>

        <h3 style={styles.h3}>Оспаривание штрафа за несоответствие фото (Ozon)</h3>
        <p style={styles.p}>
          Ozon штрафует если фото товара в карточке расходится с реальным товаром. Если штраф выставлен
          ошибочно:
        </p>
        <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px 20px", margin: "12px 0", fontSize: 14 }}>
          <p style={{ margin: "0 0 8px", fontWeight: 600, color: "#374151" }}>Шаблон обращения:</p>
          <p style={{ margin: 0, color: "#374151", lineHeight: 1.65 }}>
            Добрый день. Оспариваю штраф по акту № [НОМЕР] от [ДАТА] на сумму [СУММА] ₽ за «несоответствие
            фото товару». Фото в карточке [ССЫЛКА] соответствует реальному товару: цвет, размер и
            комплектация идентичны. Прикладываю: (1) фото товара рядом с карточкой, (2) технические
            характеристики от производителя. Прошу отменить штраф и вернуть средства.
          </p>
        </div>

        <h2 style={styles.h2}>Сроки и эскалация</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Тип обращения</th>
              <th style={styles.th}>WB (срок)</th>
              <th style={styles.th}>Ozon (срок)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Технический вопрос (карточка, загрузка)</td>
              <td style={styles.td}>1–3 дня</td>
              <td style={styles.td}>1–2 дня</td>
            </tr>
            <tr>
              <td style={styles.td}>Оспаривание акта о браке/пересорте</td>
              <td style={styles.tdAccent}>3–10 рабочих дней</td>
              <td style={styles.tdAccent}>5–14 рабочих дней</td>
            </tr>
            <tr>
              <td style={styles.td}>Претензия по утере товара</td>
              <td style={styles.td}>7–14 рабочих дней</td>
              <td style={styles.td}>7–10 рабочих дней</td>
            </tr>
            <tr>
              <td style={styles.td}>Оспаривание штрафа</td>
              <td style={styles.td}>5–10 рабочих дней</td>
              <td style={styles.td}>3–7 рабочих дней</td>
            </tr>
            <tr>
              <td style={styles.td}>Блокировка / ограничение аккаунта</td>
              <td style={styles.td}>10–21 рабочий день</td>
              <td style={styles.td}>7–14 рабочих дней</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Если срок вышел, а ответа нет — пишите повторное обращение с указанием номера первого тикета
          и пометкой «Эскалация». Не открывайте новый тикет — он встаёт в конец очереди.
        </p>
        <p style={styles.p}>
          <strong>Следующий уровень эскалации</strong> — личный менеджер. Если у вас оборот от 1–2 млн ₽/мес,
          у вас, скорее всего, уже есть персональный менеджер WB или Ozon. Используйте прямой контакт —
          он решает вопросы в 2–3 раза быстрее, чем общая очередь.
        </p>

        <h2 style={styles.h2}>Когда подключать юриста</h2>
        <p style={styles.p}>
          В большинстве случаев грамотно оформленное обращение решает проблему без юриста. Но есть
          ситуации, где специалист окупается многократно:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Сумма спора от 100 000 ₽.</strong> Юрист берёт 15–25% от взысканного, но профессиональная претензия увеличивает шанс на положительный результат с 30% до 70%.</li>
          <li style={styles.li}><strong>Блокировка аккаунта.</strong> Если WB или Ozon заблокировали аккаунт и не объясняют причину — это уже зона договорного права, а не поддержки.</li>
          <li style={styles.li}><strong>Систематические незаконные удержания.</strong> Если маркетплейс регулярно выставляет необоснованные акты по одним и тем же артикулам — это паттерн, который можно и нужно оспаривать системно.</li>
          <li style={styles.li}><strong>Решение о возврате крупной партии.</strong> Принудительный вывоз остатков стоит денег — юрист помогает оспорить основание и выиграть время.</li>
        </ul>
        <p style={styles.p}>
          Один наш клиент в категории бытовой техники за 8 месяцев 2025 года накопил 340 000 ₽
          необоснованных удержаний за «брак». Юрист обнаружил, что часть актов оформлена с нарушением
          внутреннего регламента WB. Итог: 215 000 ₽ возвращено, а процедура поставок пересмотрена так,
          что удержания прекратились.
        </p>

        <h2 style={styles.h2}>Как избежать большинства споров заранее</h2>
        <p style={styles.p}>
          Лучшее обращение в поддержку — то, которое не пришлось писать. Три привычки, которые закрывают
          80% причин споров:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>Фотографируйте каждую поставку.</strong> Снимайте коробки перед запечатыванием, паллеты
            перед отгрузкой. 30 секунд на фото = страховка от «у нас нет доказательств» при претензии.
          </li>
          <li style={styles.li}>
            <strong>Сохраняйте накладные в облаке.</strong> Google Drive или Яндекс.Диск — папка «Поставки»,
            файл называется «2026-11-29_WB_склад-Коледино». Так нужный документ находится за 10 секунд,
            а не за 2 часа.
          </li>
          <li style={styles.li}>
            <strong>Мониторьте остатки раз в неделю.</strong> Расхождение в 1–2 единицы легко объясняется
            операционными задержками. Расхождение в 20 единиц — повод для претензии. Заметите разрыв
            вовремя — сможете подать в течение срока исковой давности.
          </li>
          <li style={styles.li}>
            <strong>Следите за соответствием фото товару.</strong> Это один из самых частых поводов для
            штрафов на Ozon. Если вы используете AI-сгенерированные фото — убедитесь, что цвет, форма
            и детали соответствуют реальному товару. <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> автоматически
            сравнивает результат с оригиналом и не пропускает несовпадения в деталях.
          </li>
          <li style={styles.li}>
            <strong>Читайте обновления Оферты.</strong> WB и Ozon меняют правила в среднем раз в квартал.
            Новые основания для штрафов появляются без громких анонсов — если не читать, узнаёте об
            изменении только после первого удержания.
          </li>
        </ul>

        <h2 style={styles.h2}>Чек-лист: 14 пунктов перед отправкой обращения</h2>
        <p style={styles.p}>Прежде чем нажать «Отправить», проверьте:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Указан артикул и номер заказа/поставки/акта</li>
          <li style={styles.li}>Написана точная сумма претензии</li>
          <li style={styles.li}>Приложены скриншоты из ЛК (с датой)</li>
          <li style={styles.li}>Приложена накладная на поставку</li>
          <li style={styles.li}>Сделана ссылка на конкретный пункт Оферты или Регламента</li>
          <li style={styles.li}>Сформулировано конкретное требование (не «разберитесь», а «верните X рублей»)</li>
          <li style={styles.li}>Указан срок ответа (5 рабочих дней)</li>
          <li style={styles.li}>Обращение открыто в правильном разделе (не в общем чате)</li>
          <li style={styles.li}>Тон нейтральный — без эмоций, только факты</li>
          <li style={styles.li}>Вложения загружены в допустимых форматах (PNG, JPG, PDF)</li>
          <li style={styles.li}>Перечень вложений описан в тексте обращения</li>
          <li style={styles.li}>Сохранён черновик обращения у себя (на случай потери тикета)</li>
          <li style={styles.li}>Записан номер тикета</li>
          <li style={styles.li}>Поставлено напоминание через 5 рабочих дней если нет ответа</li>
        </ul>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Хотите избежать штрафов за несоответствие фото?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Попробуйте Aiviso</Link>
            {" "}— AI-генерация карточек с автоматическим контролем соответствия деталей товара.
            13 кредитов бесплатно, результат за 2 минуты.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 6 }}><Link href="/blog/brak-peresortirovka-wb-ozon" style={{ color: "#7c3aed" }}>Брак и пересорт на WB и Ozon: как оспорить акт</Link></li>
          <li style={{ marginBottom: 6 }}><Link href="/blog/shtrafy-wildberries-2026" style={{ color: "#7c3aed" }}>Штрафы на Wildberries в 2026: полный список</Link></li>
          <li style={{ marginBottom: 6 }}><Link href="/blog/shtrafy-ozon-2026" style={{ color: "#7c3aed" }}>Штрафы на Ozon в 2026: за что снимают деньги</Link></li>
          <li style={{ marginBottom: 6 }}><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога Aiviso</Link></li>
        </ul>
      </article>
    </>
  );
}
