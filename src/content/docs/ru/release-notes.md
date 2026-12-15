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
