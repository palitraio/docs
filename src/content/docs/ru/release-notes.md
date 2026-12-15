---
title: Что нового
description: Заметные изменения Палитры по месяцам, от новых к старым.
editions: [saas, byoc]
sources:
  - deploy/environments/production/values.yaml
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
  - palitra-frontend/components/artifacts/artifact-sheet.ru.messages.json
  - palitra-desktop/src/main/browser/actions.ts
  - palitra-frontend/components/chat/composer/ApprovalModeSelector.tsx
  - palitra-frontend/components/chat/incognito-icon.tsx
  - palitra-frontend/components/chat/sources/SourceLink.tsx
  - palitra-frontend/components/action-logs/action-log-card.ru.messages.json
  - palitra-backend/src/connectors/adjust/adjust/manifest.yaml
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
---

Здесь собраны заметные изменения Палитры по месяцам, от новых к старым. Месяц совпадает с
началом номера версии: версия `2026.12.3` относится к разделу 2026.12.

В Палитре эти записи открываются пунктом «Что нового» в меню пользователя внизу боковой панели
или в профиле, в разделе «О системе». Месяц вашей версии отмечен там меткой «Ваша версия».

Если Палитра установлена на серверах вашей компании, изменения появляются у вас с обновлением
установки, поэтому часть последних может быть ещё недоступна.

## 2026.12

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

- **Первая версия Палитры.** В ней уже были [чаты с агентом](/chat/), коннекторы
  [Яндекс Директа](/connectors/yandex-direct/) и [Яндекс Метрики](/connectors/yandex-metrika/),
  [тег Палитры](/data/pixel/), [атрибуция](/data/attribution/), [медиапланы](/media-plans/),
  [навыки](/skills/) и [воркфлоу](/workflows/).
