---
title: Что нового
description: Заметные изменения Палитры по месяцам, от новых к старым.
editions: [saas, byoc]
sources:
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/clean_negative_keywords.py
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/clean_placements.py
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/analyze_ad_assets.py
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/optimize_targeting.py
  - palitra-backend/src/connectors/vk/vk_ads/skills/clean-negative-keywords.md
  - palitra-backend/src/modules/workflow_engine/infrastructure/langgraph/node_executors/connector_pause.py
  - deploy/environments/ru/values.yaml
  - palitra-frontend/components/profile/about-system-section.ru.messages.json
  - palitra-frontend/components/profile/about-system-section.tsx
  - palitra-frontend/components/layout/AppSidebar.tsx
  - palitra-frontend/components/layout/app-sidebar.ru.messages.json
  - palitra-frontend/components/release-notes/release-notes-page.tsx
  - palitra-frontend/components/release-notes/release-notes-page.ru.messages.json
  - palitra-frontend/components/chat/composer/ImageVisionHint.tsx
  - palitra-frontend/components/chat/chat-composer.ru.messages.json
  - palitra-frontend/components/chat/ModelSelector.tsx
  - palitra-backend/src/modules/chat/infrastructure/runtime_tools/generate_image.py
  - palitra-frontend/components/connector-setup/steps/select-account-step.tsx
  - palitra-frontend/components/connector-setup/steps/select-account-step.ru.messages.json
  - palitra-backend/src/connectors/yandex/yandex_direct/extractor.py
  - palitra-frontend/components/billing/invoice-request-button.ru.messages.json
  - palitra-frontend/components/billing/invoice-request-dialog.ru.messages.json
  - palitra-frontend/components/billing/status-banner.ru.messages.json
  - palitra-frontend/components/artifacts/workspace/artifact-workspace.ru.messages.json
  - palitra-desktop/src/main/browser/actions.ts
  - palitra-frontend/components/chat/composer/ApprovalModeSelector.tsx
  - palitra-frontend/components/chat/incognito-icon.tsx
  - palitra-frontend/components/chat/sources/SourceLink.tsx
  - palitra-frontend/components/action-logs/action-log-card.ru.messages.json
  - palitra-backend/src/connectors/adjust/adjust/manifest.yaml
  - palitra-backend/src/connectors/google/google_ads/manifest.yaml
  - palitra-backend/src/connectors/google/google_analytics/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_appmetrica/manifest.yaml
  - palitra-frontend/components/billing/promo-code-form.ru.messages.json
  - palitra-frontend/components/chat/chat-actions-menu.ru.messages.json
  - palitra-frontend/components/chat/message-feedback.ru.messages.json
  - palitra-frontend/components/event-mapping/event-mapping-editor.ru.messages.json
  - palitra-backend/src/connectors/calltouch/calltouch/manifest.yaml
  - palitra-backend/src/connectors/uis/uis/manifest.yaml
  - palitra-backend/src/connectors/appsflyer/appsflyer/manifest.yaml
  - palitra-backend/src/connectors/yandex_wordstat/yandex_wordstat/manifest.yaml
  - palitra-frontend/components/chat/composer/attachments.ts
  - palitra-frontend/components/chat/annotations/AnnotationChip.tsx
  - palitra-frontend/components/chat/background/BackgroundIndicator.tsx
  - palitra-frontend/components/profile/browser-notifications-section.tsx
  - palitra-backend/src/connectors/vk/vk_ads/manifest.yaml
  - palitra-frontend/components/org-settings/ai-config-dialog.ru.messages.json
  - palitra-frontend/app/[locale]/(auth)/oauth/consent/page.tsx
  - palitra-frontend/components/workflows/recent-runs-table.ru.messages.json
  - palitra-frontend/components/notifications/compact-approval-card.ru.messages.json
  - palitra-frontend/components/org-settings/sso/sso-card.ru.messages.json
  - palitra-frontend/components/onboarding/connect-dialog.ru.messages.json
  - palitra-frontend/components/jobs/clear-finished-jobs-dialog.ru.messages.json
  - palitra-frontend/components/media-plans/connector-select.ru.messages.json
  - palitra-backend/src/connectors/yandex/yandex_direct/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_metrika/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/create_ads.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/search_audience_interests.py
  - palitra-backend/src/connectors/yandex/yandex_direct/_list_ops.py
  - palitra-backend/src/modules/chat/domain/archive_limits.py
  - palitra-frontend/components/chat/chat-archive.ru.messages.json
  - palitra-frontend/components/automations/automation-dialog.ru.messages.json
  - palitra-frontend/components/workflow-editor/config-forms/config-forms.ru.messages.json
  - palitra-backend/src/gateway/infrastructure/mcp/skills.py
  - palitra-backend/src/composition/messenger/refusal_text.py
  - palitra-frontend/components/automations/event-trigger-fields.tsx
  - palitra-frontend/components/automations/precheck-summary.tsx
  - palitra-backend/src/modules/automations/domain/models/event_trigger.py
  - palitra-backend/src/modules/automations/application/services/automation_runner_service.py
  - palitra-frontend/components/approvals/approval-mode-field.ru.messages.json
  - palitra-backend/src/modules/approvals/domain/services/routing.py
  - palitra-backend/src/connectors/_base/guardrails.py
---

Здесь собраны заметные изменения Палитры по месяцам, от новых к старым. Месяц совпадает с
началом номера версии: версия `2026.12.3` относится к разделу 2026.12. Номера версий
появились в августе 2026 года, разделы за более ранние месяцы рассказывают, как создавалась
Палитра.

В Палитре эти записи открываются пунктом «Что нового» в меню пользователя внизу боковой панели
или в профиле, в разделе «О системе». Месяц вашей версии отмечен там меткой «Ваша версия».

Если Палитра установлена на серверах вашей компании, изменения появляются у вас с обновлением
установки, поэтому часть последних может быть ещё недоступна.

## 2026.12

- **Режимы подтверждений «Авто» и «С подтверждением».** Режим есть у чатов, автоматизаций и
  воркфлоу. В «Авто» агент сам выполняет изменения, которые соответствуют просьбам людей, а удаления
  всегда ждут человека. Новые чаты, автоматизации и воркфлоу того, кто может включить «Авто»,
  получают «Авто»; существующие — «С подтверждением», кроме чатов с уже включённым «Авто» и разовых
  автоматизаций с разрешёнными действиями: они стали «Авто». Список «Действия без подтверждения» у
  разовых автоматизаций убран. Уже включённый в чате «Авто» теперь действует и когда агента будит
  монитор, в фоновых агентах и в ходах из мессенджера. Запуски автоматизации следуют режиму самой
  автоматизации. [Подробнее](/chat/#режим-подтверждения)
- **Срок повторной смены стратегии настраивается.** В ограничениях Яндекс Директа задаётся, через
  сколько дней стратегию кампании можно сменить снова без человека: от 1 до 30, по умолчанию 7.
  [Подробнее](/connectors/yandex-direct/#ограничения)
- **Автоматизации по событию и проверка перед запуском.** Автоматизацию можно запускать, когда
  обнаружена аномалия, завершилась синхронизация коннектора, изменилось его состояние или изменён
  медиаплан, — с фильтром и паузой между запусками. Для запусков по расписанию и по событию можно
  задать проверку: запуск начнётся, только если ответ инструмента удовлетворяет условию. Если
  проверку выполнить не получилось, автор получит уведомление.
  [Подробнее](/automations/#по-событию)
- **Время запуска в расписании.** У расписаний «Ежедневно», «По будням», «Еженедельно» и
  «Ежемесячно» можно выбрать время, а у еженедельного и ежемесячного — день недели и число.
  Раньше такие автоматизации запускались только в 9:00. Окно автоматизации теперь в две колонки:
  слева название и промпт, справа расписание и проверка.
  [Подробнее](/automations/#создать-автоматизацию)
- **Автоматизации.** Задачи по расписанию стали автоматизациями: у них свой раздел
  «Автоматизации» в боковой панели, список активных, приостановленных и завершённых
  автоматизаций, время следующего и последнего запуска и история запусков. Группы «По расписанию»
  в списке чатов больше нет. Ссылки на старые страницы чатов по расписанию открывают новую
  страницу. Если вы подключаете Палитру к внешнему MCP-клиенту, инструменты
  `platform_scheduled_tasks_*` (`scheduled_tasks.*`) теперь называются `platform_automations_*`
  (`automations.*`), а аргумент `task_id` — `automation_id`; выданные ранее доступы сохраняются, а
  клиенту, который вошёл за несколько минут до обновления, может понадобиться обновить вход.
  [Подробнее](/automations/)
- **Меньше лишних вопросов в режиме «Авто».** Ответ «да» разрешает то, что агент прямо предложил
  перед ним. Действия в Директе, которые нарушают ограничения коннектора, отклоняются до карточки
  подтверждения.
- **Google Реклама.** Новый коннектор загружает статистику аккаунта, а агент смотрит и с вашего
  подтверждения меняет кампании, объявления, ключевые слова и ставки, подбирает ключевые слова.
  [Подробнее](/connectors/google-ads/)
- **Google Analytics 4.** Новый коннектор загружает дневные итоги ресурса, а агент строит по нему
  отчёты. [Подробнее](/connectors/google-analytics/)
- **Дневной лимит общего счёта Директа.** Агент задаёт его с вашего подтверждения.
  Снять лимит он может, только если в ограничениях коннектора не заданы максимальный дневной бюджет
  и лимит изменения бюджета; по умолчанию заданы оба.
  Когда ограничение останавливает действие, агент даёт ссылку на настройки ограничений
  коннектора. [Подробнее](/connectors/yandex-direct/#ограничения)
- **Лучшие заголовки и сочетания в Директе.** API Директа не отдаёт статистику по заголовкам,
  текстам, изображениям и видео. Навык `analyze-ad-assets` подскажет, как выгрузить её из Мастера
  отчётов, и сравнит варианты по файлу, который вы приложите к чату. [Подробнее](/skills/)
- **Чат объясняет, почему ИИ недоступен.** Палитра называет причину — например, закончился пробный
  период или достигнут лимит расходов — и что с этим делать: в чате, в том числе до отправки, и в
  ответах в Telegram и Slack. Владельца и администраторов она предупреждает при 80 % и 100 %
  бюджета ИИ пробного периода. [Подробнее](/chat/#когда-ии-недоступен)
- **Новые навыки для рекламы.** `clean-negative-keywords` наводит порядок в уже заданных
  минус-фразах, `clean-placements` исключает площадки Директа, которые тратят без конверсий,
  `optimize-targeting` разбирает аудитории, гео, пол и возраст и устройства. Навыки появляются
  в проекте вместе с Яндекс Директом или VK Рекламой. [Подробнее](/skills/)
- **Навыки во внешних AI-клиентах.** Клиент, подключённый к Палитре по MCP и поддерживающий
  расширение Skills, может показывать навыки проекта рядом со своими и загружать их, когда этого
  требует задача. [Подробнее](/skills/#навыки-во-внешних-ai-клиентах)
- **Воркфлоу сами ждут подтверждения.** Запуск приостанавливается перед действием коннектора,
  которое требует участия человека, и присылает уведомление. Шаг «Согласование» убран, в том числе
  из сохранённых воркфлоу: проверьте те, где была ветка отклонения, а запуски, ждавшие на этом
  шаге, запустите заново. Агент собирает, включает и запускает воркфлоу, а также меняет события
  (кроме удаления) без карточки подтверждения.
  [Подробнее](/workflows/#согласование-и-уведомления)
- **Пакет объявлений за одно подтверждение.** Агент создаёт или меняет много объявлений Яндекс
  Директа одним действием: одна карточка на весь пакет, а в результате видно, сколько объявлений
  записано и какие отклонены. [Подробнее](/connectors/yandex-direct/#много-объявлений-за-одно-подтверждение)
- **Разовые задачи.** Задачу по расписанию можно запустить один раз в заданное время и заранее
  разрешить ей действия без подтверждения. Если задача пропущена, не выполнена или ждёт
  подтверждения действия, придёт уведомление. [Подробнее](/automations/#разовые-автоматизации)
- **3D-модели на страницах.** Приложите GLB-модель и попросите агента сделать с ней лендинг:
  посетители смогут поворачивать товар прямо на странице. [Подробнее](/artifacts/#страница-с-3d-моделью)
- **3D-модели в чате.** Приложите модель в формате GLB, отдельно или в ZIP-архиве, и поверните её
  прямо в чате. [Подробнее](/chat/#3d-модели)
- **ZIP-архивы в чате.** Приложите архив с баннерами или документами: Палитра распакует его, и
  агент получит каждый файл. [Подробнее](/chat/#архивы-zip)
- **Списки в Директе не перезаписываются.** Минус-фразы, площадки и другие списки агент меняет
  операциями «добавить», «удалить» или «заменить весь список», а удаление из списка в чате
  всегда подтверждает человек. В воркфлоу операция выбирается в шаге «Действие коннектора».
  [Подробнее](/connectors/yandex-direct/#списки-минус-фраз-площадок-и-уточнений)
- **Интересы аудитории только из Директа.** Агент берёт интересы для таргетинга из справочника
  Директа и не предлагает несуществующие.
- **Режим «Авто» после лимита времени.** Если агент продолжает ход после лимита времени, «Авто»
  продолжает работать. Когда действие всё же ждёт подтверждения, карточка объясняет почему.
  [Подробнее](/chat/#почему-агент-спрашивает)
- **Картинки рисует агент.** Попросите в чате нарисовать картинку: агент сделает это при любой
  выбранной модели и учтёт проект и переписку. Можно назвать размер, например 240×320, и
  картинка будет ровно такого размера. Модели изображений из списка моделей чата убраны.
  [Подробнее](/chat/#модель-и-размышление)
- **Подсказка о картинках во вложениях.** Если выбранная модель не видит изображения, под
  вложениями появляется подсказка с моделью, которая их видит.
- **Управляющий аккаунт Яндекс Директа.** Подопечный аккаунт подключается по логину: на шаге
  «Какой аккаунт подключить?» выберите «Управляющий аккаунт».
  [Подробнее](/connectors/yandex-direct/#управляющий-аккаунт)
- **Пробный период без карты.** 7 дней на тарифе Scale начинаются сами, когда вы создаёте
  организацию. [Подробнее](/organization/billing/#состояние-подписки)
- **Счёт для юрлица.** В биллинге появилась кнопка «Счёт для юрлица»: оставьте реквизиты, и
  менеджер подготовит договор и счёт. Оплата по счёту доступна на тарифе Enterprise.
  [Подробнее](/organization/billing/#счёт-для-юрлица)

## 2026.11

- **Артефакты.** Страницы, дашборды, презентации и документы, которые агент собирает в чате,
  хранятся в разделе «Артефакты» со всеми версиями. Их можно опубликовать по ссылке, а дашборд —
  обновлять свежими данными по расписанию. [Подробнее](/artifacts/)
- **Приложение для компьютера.** Палитру можно установить на macOS и Windows. В приложении у
  агента есть свой браузер: он открывает сайты в боковой панели чата и спрашивает перед важными
  действиями. [Подробнее](/getting-started/desktop-app/#браузер-агента)
- **Режим подтверждения.** Внизу поля ввода выберите «Спрашивать» или «Авто». В режиме «Авто» агент
  сам выполняет изменения, о которых вы просили, а удаления всегда спрашивает. Одобренные действия
  можно разрешить на весь чат. [Подробнее](/chat/#режим-подтверждения)
- **Инкогнито-чат.** Такой чат видит только его автор, пока не сделает его видимым проекту.
  [Подробнее](/chat/#инкогнито-чат)
- **Ответы со ссылками на источники.** Агент сверяет утверждения в ответе с данными и страницами,
  на которые опирался. Рядом с утверждением появляются ссылки на источники, а неподтверждённое
  выделяется предупреждением.
- **Внешние изменения в журнале.** Журнал действий показывает изменения, сделанные в кабинетах
  Яндекс Директа и VK Рекламы напрямую, не через Палитру.
  [Подробнее](/action-log/#внешние-изменения)
- **Коннекторы Adjust и AppMetrica.** Данные мобильных приложений теперь можно загрузить из
  [Adjust](/connectors/adjust/) и [AppMetrica](/connectors/yandex-appmetrica/).
- **Промокоды.** Промокод со скидкой на первый месяц вводится в биллинге или при первом входе.
  [Подробнее](/organization/billing/#промокод-со-скидкой-на-первый-месяц)

## 2026.10

- **Навыки из чата.** Попросите агента создать, улучшить или скопировать навык — он составит его
  по разговору. [Подробнее](/skills/#создать-или-изменить-навык-через-чат)
- **Действия с чатом.** В меню «⋮» у чата можно отметить его прочитанным или непрочитанным и
  перенести в другой проект. [Подробнее](/chat/#действия-с-чатом)
- **Оценка ответов.** Отметьте ответ агента как «Хороший ответ» или «Плохой ответ» и расскажите,
  что было не так. [Подробнее](/chat/#работа-с-сообщениями)
- **Новое сопоставление событий.** В редакторе сопоставления можно преобразовать поля, задать
  условия и посмотреть результат на данных источника до сохранения.
  [Подробнее](/data/events/#сопоставление-событий)
- **Новые коннекторы.** Звонки из [CallTouch](/connectors/calltouch/) и [UIS](/connectors/uis/),
  данные мобильных приложений из [AppsFlyer](/connectors/appsflyer/) и частота запросов из
  [Яндекс Вордстата](/connectors/yandex-wordstat/).

## 2026.09

- **Файлы в чате.** Файлы можно перетащить в поле ввода, а картинку — вставить из буфера обмена.
  [Подробнее](/chat/#прикрепить-файлы)
- **Видно, чем занят агент.** Пока агент отвечает, в чате видно, что он делает сейчас и какие шаги
  уже прошёл. [Подробнее](/chat/#как-агент-работает-над-ответом)
- **Уточнить фрагмент ответа.** Выделите текст в ответе: его можно добавить к следующему сообщению
  или разобрать подробнее в побочной ветке, не засоряя основной чат.
  [Подробнее](/chat/#уточнить-фрагмент-ответа)
- **Фоновая работа.** Долгие операции агент запускает в фоне: ждёт условия, выполняет действие
  или поручает задачу фоновому агенту, а вы продолжаете разговор. [Подробнее](/chat/#фоновая-работа)
- **Уведомления браузера.** Уведомления Палитры можно получать в браузере: включите их в профиле.
- **Коннектор VK Рекламы.** VK Реклама подключается через OAuth или через собственный API-клиент.
  [Подробнее](/connectors/vk-ads/)
- **Свои модели и служебная модель.** В «Ключах AI-моделей» можно подключить модель с
  OpenAI-совместимым API и выбрать служебную модель.
  [Подробнее](/organization/billing/#ключи-ai-моделей)

## 2026.08

- **Запуск.** Палитра начала работать у клиентов, и у каждой её версии теперь есть номер.
- **Доступ из AI-ассистентов.** Внешний AI-ассистент может подключиться к Палитре по MCP. Доступ к
  организации он получает только после вашего подтверждения.
- **Код тега для сайта.** Палитра сама подставляет в код тега адреса вашей установки.
  [Подробнее](/data/pixel/#установить-тег-на-сайт)

## 2026.07

- **Воркфлоу.** Цепочки шагов, которые запускаются по расписанию, событию или вебхуку, с
  согласованием и историей запусков. [Подробнее](/workflows/)
- **Уведомления в Telegram и Slack.** Привяжите мессенджер и выберите, о каких событиях проекта
  сообщать. [Подробнее](/project-settings/notifications/)
- **Общие чаты.** В чате проекта видно, кто из участников написал сообщение.
- **Подписка и биллинг.** Тарифы, дополнения, счета и пробный период на тарифе Scale. Расходы на
  ИИ оплачиваются кредитами. [Подробнее](/organization/billing/)

## 2026.06

- **Чат с агентом.** Агент отвечает по ходу работы, читает данные проекта и спрашивает
  подтверждение перед изменениями в кабинетах. [Подробнее](/chat/)
- **Чаты по расписанию.** Агент может выполнять задачу регулярно, например каждое утро.
  [Подробнее](/automations/)
- **Навыки.** Инструкции и файлы для повторяющихся задач, которые агент подключает сам.
  [Подробнее](/skills/)
- **Медиапланы.** Месячный план бюджета по каналам, на который опирается агент.
  [Подробнее](/media-plans/)
- **Журнал действий.** Все изменения агента в кабинетах и их результат.
  [Подробнее](/action-log/)
- **Настройки атрибуции.** Окно атрибуции, модель и событие конверсии по умолчанию.
  [Подробнее](/data/attribution/)

## 2026.05

- **Коннекторы Яндекс Директа и Яндекс Метрики.** Мастер ведёт от авторизации до проверки
  подключения. [Подробнее](/connectors/overview/)
- **Задачи.** Синхронизации и загрузки видны в разделе «Задачи», упавшую можно повторить.
  [Подробнее](/jobs/)
- **Данные проекта.** [Обзор данных](/data/overview/), [реестр событий](/data/events/) и
  [исследователь данных](/data/explorer/).
- **Загрузка CSV.** Свои данные можно загрузить из файла по шаблону. [Подробнее](/data/uploads/)
- **Тег Палитры и вебхуки.** События сайта и внешних систем приходят в Палитру через
  [тег](/data/pixel/) и [вебхуки](/data/webhooks/).

## 2026.04

- **Регистрация и вход.** Аккаунт с подтверждением почты и восстановлением пароля.
- **Организации и проекты.** Настройки, участники, приглашения и роли.
  [Подробнее](/organization/members/)
- **Единый вход.** Вход через SAML 2.0 или OIDC. [Подробнее](/organization/sso/)
- **Первые шаги.** Мастер настройки ведёт от создания организации до готового проекта.
  [Подробнее](/getting-started/first-steps/)
