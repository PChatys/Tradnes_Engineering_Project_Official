# 🛒 TradeNest Platforma E-commerce

**TradeNest** to platforma e-commerce typu *marketplace* stworzona w technologiach **PHP (Laravel)**, **JavaScript (React)** oraz **PostgreSQL** w ramach pracy dyplomowej inżynierskiej. System łączy role kupującego, sprzedawcy i administratora oraz obejmuje m.in. katalog i wyszukiwarkę ofert, koszyk sesyjny, obsługę zamówień i dostaw, program lojalnościowy, wiadomości z załącznikami, archiwizację danych i płatności online przez **PayU** oraz **BLIK**.

## 📸 Zrzuty ekranu

| Strona główna | Koszyk i wybór płatności (PayU / BLIK) | Panel sprzedawcy (statystyki) |
| :---: | :---: | :---: |
| <img width="1084" height="852" alt="b1dd1b61-bcbe-44c3-9f03-847b683ec1cf" src="https://github.com/user-attachments/assets/86c7687e-4466-45fe-924f-75d633247bf5" />
 | <img width="1066" height="745" alt="ffcfe8a3-6e52-4206-99c3-bb9425fc7545" src="https://github.com/user-attachments/assets/28eae720-c618-4d6e-afeb-29f5c51e4ae3" />
 | <img width="1428" height="750" alt="b385236c-cd5c-49c3-927f-aaff050fd792" src="https://github.com/user-attachments/assets/b5452d61-1a8a-4733-b41b-5f83b18d3cd0" />
 |

### Przepływ zakupowy (Kupujący)
| Karta produktu | Bramka płatności PayU | Potwierdzenie płatności | Historia zamówień |
| :---: | :---: | :---: | :---: |
| <img width="1070" height="818" alt="69263c6b-2982-4e99-9be1-88fc9cb197f1" src="https://github.com/user-attachments/assets/1130dabd-f37d-42a1-a460-18c95a2a14e6" />
 | ![PayU](docs/screenshots/payu.png) | <img width="1180" height="648" alt="6a65ed5f-e617-4fc3-8462-275fc507ec23" src="https://github.com/user-attachments/assets/b23424e2-8d52-44b6-b6aa-09971f35d8c6" />
 | <img width="1068" height="369" alt="aa7bfda4-42d1-4f77-929c-60cf91345f08" src="https://github.com/user-attachments/assets/1d6af159-f103-4010-b2cf-d3c8b0c1ff56" />
 |<img width="1069" height="631" alt="0388af9e-9b41-43af-98b2-faf2f42c8389" src="https://github.com/user-attachments/assets/50d91b31-78a4-44a9-81fd-2fa7c0d79ba1" />


### Panele zarządzania (Sprzedawca i Administrator)
| Statystyki Sprzedawcy  | Obsługa zamówień (Sprzedawca) | Panel administratora |
| :---: | :---: | :---: |
| <img width="1419" height="762" alt="33c7b6ea-40d7-4692-b069-19d084228e15" src="https://github.com/user-attachments/assets/f4e32f28-e85c-4d59-8e57-5f77bdf0eed6" />
 | <img width="1417" height="806" alt="105f7f79-90eb-48a8-bb3c-c1153d89dc2d" src="https://github.com/user-attachments/assets/d10bb258-49bc-47e2-b015-2ba4aad75263" />
 | <img width="1829" height="590" alt="4c2feacb-2723-48dd-a1c8-8d275d2bfa73" src="https://github.com/user-attachments/assets/6f386565-2030-4ae5-95a2-e2c825bebc7c" />
 |

---

## 👨‍💻 Zakres odpowiedzialności

### Patryk Chatys - Główny Autor
Jako główny autor aplikacji odpowiadałem za architekturę systemu, działanie części serwerowej oraz pełny przepływ transakcyjny:

- **Architektura i implementacja Backendu (PHP / Laravel):** Opracowanie logiki biznesowej platformy w oparciu o wzorzec MVC oraz architekturę RESTful API
- **Projekt i wdrożenie Relacyjnej Bazy Danych (PostgreSQL):** Zaprojektowanie pełnego schematu ERD podzielonego na 7 sekcji tematycznych.
- **Implementacja Kontrolerów REST API:** Stworzenie kontrolerów obsługujących operacje CRUD, zaawansowane wyszukiwanie pełnotekstowe, filtrowanie po drzewie kategorii, sortowanie i paginację, autoryzację (`Laravel Breeze` / `Sanctum`) oraz automatyczne przetwarzanie i konwersję przesyłanych obrazów do formatu `.webp`
- **Moduł Płatności End-to-End:** Kompleksowe wdrożenie płatności od komponentów interfejsu wyboru metody płatności po stronie klienta, przez integrację z biblioteką **OpenPayU** (PayU oraz BLIK), aż po obsługę powiadomień webhook (`payment.notify`) i automatyczną aktualizację statusów zamówień
- **Testy integracyjne i weryfikacja API:** Opracowanie scenariuszy testowych w **PHPUnit** (m.in. dodawanie, edycja, usuwanie produktów, walidacja plików i kontrola uprawnień) oraz testowanie zapytań przy użyciu Postmana i tunelowania Ngrok

### Kacper Biegański - Współautor
- **Warstwa wizualna i komponenty frontendowe:** Opracowanie interfejsu użytkownika (UI/UX), układów widoków (m.in. strony głównej, widoku produktu, panelu sprzedawcy, szczegółów zamówienia, panelu kupującego i panelu administratora) oraz komponentów frontendowych w React.js współpracujących z API
- **Testy po stronie frontendu:** Przygotowanie i uruchomienie testów jednostkowych komponentów React.

---

## ✨ Funkcjonalności

### 🛍️ Kupujący i funkcje ogólne
- **Rejestracja i logowanie:** Zakładanie konta z weryfikacją e-mail, hashowaniem haseł (`bcrypt`), obsługą sesji oraz blokadą kont zablokowanych użytkowników.
- **Wyszukiwanie, filtrowanie i sortowanie:** Filtrowanie po kategoriach (`category_id`, `group_category_id`, `main_category_id`), wyszukiwanie po frazie (`search_phrase`) w nazwach, opisach i kategoriach, sortowanie (`price_asc`, `price_desc`, `rating_asc`, `rating_desc`, `name_asc`, `name_desc`) oraz paginacja.
- **Koszyk i zamówienia:** Koszyk oparty o sesję (`UUID`), dodawanie/modyfikacja pozycji, wybór adresu dostawy i przewoźnika (m.in. DPD, FedEx, DHL, InPost), przeglądanie historii zamówień oraz anulowanie zamówień.
- **Płatności online:** Inicjalizacja płatności przez **PayU** (`OpenPayU_Order`) z obsługą **BLIK** i metod płatności online, przekierowanie powrotne (`continueUrl`) oraz obsługa powiadomień o statusie transakcji (`notifyUrl`).
- **Ulubione, opinie i wiadomości:** Dodawanie produktów do ulubionych, wystawianie ocen (1-5) i opinii dla produktów oraz sprzedawców, a także komunikacja z załącznikami.

### 🏪 Sprzedawca
- **Zarządzanie produktami (CRUD):** Dodawanie produktów z konwersją grafik do `.webp`, edycja pól produktu oraz modyfikacja/usuwanie/zmiana kolejności zdjęć, a także usuwanie produktów wraz z opiniami i plikami na serwerze.
- **Obsługa zamówień:** Przeglądanie zamówień i zmiana ich statusów (m.in. *W trakcie realizacji*, *Zamówienie w dostawie*).
- **Program lojalnościowy:** Ustalanie zasad przyznawania punktów za kwotę zamówienia oraz progów nagród w postaci zniżek.

### 🛡️ Administrator i archiwizacja
- **Administracja:** Zarządzanie użytkownikami (klienci, sprzedawcy, pracownicy), blokowanie kont, usuwanie opinii, zarządzanie kategoriami, dodawanie/edycja/usuwanie rodzajów przesyłek oraz zarządzanie zamówieniami.
- **Archiwizacja:** Przechowywanie i usuwanie zarchiwizowanych danych użytkowników, kontaktów, produktów, zdjęć, zamówień oraz wiadomości.

---

## 🔌 Wszystkie endpointy API

Poniżej zestawiono wszystkie endpointy zdefiniowane w pliku tras aplikacji (wraz z przypisanymi kontrolerami, metodami i middleware ról: `auth.all`, `auth.client`, `auth.seller`, `auth.employee`, `auth.employee_and_client`, `auth.employee_and_seller` oraz trasami płatności z kontrolera `PaymentController`).

### Rejestracja i statystyki
- `POST /register/new` (`RestApiRegisteredUserController@NewRegister`, `guest`) - rejestracja nowego użytkownika
- `GET /statistics/orders/` (`RestApiStatisticsController@getOrderStatistics`, `web`, `auth.employee_and_seller`) - statystyki zamówień
- `GET /statistics/revenue/` (`RestApiStatisticsController@getRevenueStatistics`, `web`, `auth.employee_and_seller`) - statystyki przychodów

### Użytkownicy, klienci, sprzedawcy i pracownicy
- `GET /users/list` (`UserController@index`, `web`, `auth.employee`) - lista użytkowników
- `DELETE /users/delete/` (`RestApiUserArchiveController@store`, `web`, `auth.all`) - usunięcie użytkownika i przeniesienie do archiwum
- `PUT /users/update` (`UserController@update`, `web`, `auth.all`) - aktualizacja danych użytkownika (klienci, sprzedawcy oraz archiwum)
- `PATCH /users/update/{id}` (`UserController@update`, `web`, `auth.all`) - częściowa aktualizacja danych użytkownika po ID
- `PUT /users/update_is_blocked ` (`UserController@update_is_blocked`, `web`, `auth.employee`) - aktualizacja statusu blokady konta użytkownika (`is_blocked`)
- `POST /users/add_other_type_account` (`RegisteredUserController@add_other_type_account`, `web`, `auth.employee_and_client`) - dodanie konta innego typu
- `GET /clients/list` (`ClientsController@index`, `web`, `auth.employee`) - lista klientów
- `GET /clients/show_user_id` (`ClientsController@showClients`, `web`, `auth.employee_and_client`) - pobranie danych klienta po `user_id`
- `GET /sellers/list` (`RestApiSellerController@index`, `web`, `auth.employee`) - lista sprzedawców
- `GET /sellers/show` (`RestApiSellerController@show`) - pobranie sprzedawcy po `user_id`
- `GET /sellers/show_user_id` (`RestApiSellerController@showUser`) - pobranie danych sprzedawcy z `user_id`
- `GET /sellers/show_seller_by_user_id` (`RestApiSellerController@showUserbyUserID`, `web`, `auth.employee_and_seller`) - pobranie sprzedawcy po `seller_id`
- `POST /employee/register` (`UserController@NewRegisterEmployee`, `web`, `auth.employee`) - rejestracja pracownika
- `GET /employee/show_user_id` (`RestApiEmployeeController@showEmployee`, `web`, `auth.employee`) - pobranie danych pracownika po `user_id`
- `GET /employee/list` (`RestApiEmployeeController@index`, `web`, `auth.employee`) - lista pracowników

### Produkty i kategorie
- `GET /products/filter` (`RestApiProductController@products_filter`) - filtrowanie, wyszukiwanie po frazie, sortowanie i paginacja produktów
- `GET /products/list` (`RestApiProductController@index`, `web`, `auth.employee`) - lista wszystkich produktów
- `GET /products/{id}` (`RestApiProductController@show`) - szczegóły pojedynczego produktu
- `POST /products/add` (`RestApiProductController@store`, `web`, `auth.seller`) - dodanie nowego produktu wraz z obsługą zdjęć (`.webp`)
- `DELETE /products/delete/{id}` (`RestApiProductController@destroy`, `web`, `auth.employee_and_seller`) - usunięcie produktu wraz z opiniami i plikami
- `PUT /products/update/{id}` (`RestApiProductController@update`, `web`, `auth.seller`) - pełna aktualizacja danych produktu
- `PATCH /products/update/{id}` (`RestApiProductController@update`, `web`, `auth.seller`) - częściowa aktualizacja danych produktu
- `GET /products/list_seller/{id}` (`RestApiProductController@showBySeller`) - lista produktów danego sprzedawcy (`id_seller`)
- `GET /products/list_category/{id}` (`RestApiProductController@showByCategory`) - lista produktów danej kategorii (`id_category`)
- `POST /products/update_photo/{id}` (`RestApiProductController@update_photo`, `web`, `auth.seller`) - aktualizacja, dodawanie, usuwanie i zmiana kolejności zdjęć produktu
- `GET /products/count_product/seller` (`RestApiProductController@count_all_product_by_seller_id`) - zliczanie produktów sprzedawcy
- `GET /product/filter/seller` (`RestApiProductController@filter_product_seller_id`) - filtrowanie produktów po `seller_id`
- `GET /prodcts/cookie` (`RestApiProductController@product_is_exist_cookie`) - odczyt ciasteczka produktu
- `POST /products/change_size_quantity/down` (`RestApiProductController@change_size_quantity_down`) - zmniejszenie ilości
- `POST /products/change_size_quantity/up` (`RestApiProductController@change_size_quantity_up`) - zwiększenie ilości
- `GET /categories/list` (`RestApiCategoryController@index`) - lista kategorii
- `GET /categories/list/group_category` (`RestApiCategoryController@get_group_category`) - lista grup kategorii dla kategorii głównej
- `GET /categories/list/category` (`RestApiCategoryController@get_category`) - lista kategorii dla grupy kategorii
- `GET /categories/list/sub_category` (`RestApiCategoryController@get_sub_category`) - lista podkategorii dla kategorii
- `POST /categories/add_main` (`RestApiCategoryController@store_main_category`, `web`, `auth.employee`) - dodanie kategorii głównej
- `POST /categories/add_group` (`RestApiCategoryController@store_group_category`, `web`, `auth.employee`) - dodanie grupy kategorii
- `POST /categories/add` (`RestApiCategoryController@store`, `web`, `auth.employee`) - dodanie kategorii
- `DELETE /categories/delete_main/{id}` (`RestApiCategoryController@destroy_main_category`, `web`, `auth.employee`) - usunięcie kategorii głównej
- `DELETE /categories/delete_group/{id}` (`RestApiCategoryController@destroy_group_category`, `web`, `auth.employee`) - usunięcie grupy kategorii
- `DELETE /categories/delete/{id}` (`RestApiCategoryController@destroy_category`, `web`, `auth.employee`) - usunięcie kategorii
- `PUT /categories/update_main` (`RestApiCategoryController@update_main_category`, `web`, `auth.employee`) - aktualizacja kategorii głównej
- `PATCH /categories/update_main` (`RestApiCategoryController@update_main_category`, `web`, `auth.employee`) - częściowa aktualizacja kategorii głównej
- `PUT /categories/update_group` (`RestApiCategoryController@update_group_category`, `web`, `auth.employee`) - aktualizacja grupy kategorii
- `PATCH /categories/update_group` (`RestApiCategoryController@update_group_category`, `web`, `auth.employee`) - częściowa aktualizacja grupy kategorii
- `PUT /categories/update` (`RestApiCategoryController@update`, `web`, `auth.employee`) - aktualizacja kategorii
- `PATCH /categories/update` (`RestApiCategoryController@update`, `web`, `auth.employee`) - częściowa aktualizacja kategorii
- `GET /categories/all_categories_in_seller` (`RestApiCategoryController@get_sub_category`) - pobranie kategorii przypisanych w kontekście sprzedawcy

### Oceny produktów i sprzedawców oraz ulubione
- `GET /rating_products/list` (`RestApiProductRatingController@index`, `web`, `auth.employee`) - lista ocen produktów
- `POST /rating_products/add` (`RestApiProductRatingController@store`, `web`, `auth.employee_and_client`) - dodanie oceny/opinii produktu
- `GET /rating_products/show/{id}` (`RestApiProductRatingController@show`) - pobranie oceny produktu po ID
- `GET /rating_products/show_product/{id}` (`RestApiProductRatingController@show_by_id_product`) - pobranie ocen produktu po `id_product`
- `GET /rating_products/show_rating_product` (`RestApiProductRatingController@show_rating_by_product_id`) - pobranie ocen po ID produktu
- `DELETE /rating_products/delete/{id}` (`RestApiProductRatingController@destroy`, `web`, `auth.all`) - usunięcie oceny produktu
- `PUT /rating_products/update/{id}` (`RestApiProductRatingController@update`, `web`, `auth.employee_and_seller`) - aktualizacja oceny produktu
- `PATCH /rating_products/update/{id}` (`RestApiProductRatingController@update`, `web`, `auth.employee_and_seller`) - częściowa aktualizacja oceny produktu
- `GET /rating_sellers/list` (`RestApiSellerRatingController@index`, `web`, `auth.employee`) - lista ocen sprzedawców
- `POST /rating_sellers/add` (`RestApiSellerRatingController@store`, `web`, `auth.employee_and_client`) - dodanie oceny/opinii sprzedawcy
- `GET /rating_sellers/show/{id}` (`RestApiSellerRatingController@show`) - pobranie pojedynczej oceny sprzedawcy po ID
- `GET /rating_sellers/show_seller/{id}` (`RestApiSellerRatingController@show_by_id_seller`) - pobranie ocen sprzedawcy po `id_seller`
- `GET /rating_sellers/show_rating_seller` (`RestApiSellerRatingController@show_rating_by_seller_id`) - pobranie ocen po ID sprzedawcy
- `DELETE /rating_sellers/delete/{id}` (`RestApiSellerRatingController@destroy`, `web`, `auth.employee_and_client`) - usunięcie oceny sprzedawcy
- `PUT /rating_sellers/update/{id}` (`RestApiSellerRatingController@update`, `web`, `auth.client`) - aktualizacja oceny sprzedawcy
- `PATCH /rating_sellers/update/{id}` (`RestApiSellerRatingController@update`, `web`, `auth.client`) - częściowa aktualizacja oceny sprzedawcy
- `GET /favorites/list` (`RestApiFavoriteController@index`, `web`, `auth.employee`) - lista ulubionych produktów
- `POST /favorites/add` (`RestApiFavoriteController@store`, `web`, `auth.client`) - dodanie produktu do ulubionych
- `DELETE /favorites/delete` (`RestApiFavoriteController@destroy`, `web`, `auth.client`) - usunięcie produktu z ulubionych
- `GET /favorites/show` (`RestApiFavoriteController@show`, `web`, `auth.client`) - pobranie ulubionych po `user_id`

### Koszyk, zamówienia, płatności i dostawy
- `GET /basket/count/{id}` (`RestApiBasketController@count_product_in_basket`, `web`, `auth.client`) - liczba produktów w koszyku
- `GET /basket/list` (`RestApiBasketController@index`, `web`, `auth.employee`) - lista koszyków
- `POST /basket/add` (`RestApiBasketController@store`, `web`, `auth.client`) - dodanie do koszyka lub aktualizacja zawartości
- `PUT /basket/update` (`RestApiBasketController@update`, `web`, `auth.client`) - aktualizacja pozycji koszyka (`content_basket`)
- `PATCH /basket/update` (`RestApiBasketController@update`, `web`, `auth.client`) - częściowa aktualizacja pozycji koszyka
- `DELETE /basket/delete/{id}` (`RestApiBasketController@destroy`, `web`, `auth.client`) - usunięcie koszyka po ID użytkownika
- `DELETE /basket/destroy_session_shopping_by_user_id/{id}` (`RestApiBasketController@destroy_session_shopping_by_user_id`) - usunięcie sesji zakupowej po ID użytkownika
- `GET /basket/show_by_user_id/{id}` (`RestApiBasketController@show_basket_user`, `web`, `auth.client`) - podgląd koszyka użytkownika po ID
- `POST /order_details/add` (`RestApiOrderController@store`, `web`, `auth.employee_and_client`) - utworzenie zamówienia
- `GET /order_details/list` (`RestApiOrderController@index`, `web`, `auth.employee`) - lista wszystkich zamówień (widok pracownika)
- `GET /order_details/seller` (`RestApiOrderController@index_order_seller_id`, `web`, `auth.all`) - szczegóły zamówień po `seller_id`
- `GET /order_details/list_items` (`RestApiOrderController@show_items_in_order`, `web`, `auth.all`) - lista pozycji w zamówieniu
- `GET /order_details/list/user` (`RestApiOrderController@show_orders_users_list`, `web`, `auth.employee_and_client`) - lista zamówień użytkownika po `user_id`
- `GET /order_details/list/seller` (`RestApiOrderController@show_order_for_seller`, `web`, `auth.seller`) - lista zamówień sprzedawcy po `seller_id`
- `POST /order/change_status_order` (`RestApiOrderController@change_status_order`, `web`, `auth.all`) - zmiana statusu zamówienia
- `GET /payment/list` (`RestApiOrderController@show_payments`, `web`, `auth.employee`) - lista płatności
- `POST /payment/show_payment_by_order_id` (`PaymentController@download_status_payment`) - pobranie statusu płatności po `order_id`
- `POST /payment/change_status_cash` (`PaymentController@change_status_payment_cash`) - zmiana statusu płatności gotówkowej
- `PaymentController@createPayment` oraz trasy `payment.notify` (`notifyUrl`) i `payment.success` (`continueUrl`) - inicjalizacja płatności PayU / BLIK (`OpenPayU_Order::create`) i obsługa powiadomień/powrotu
- `POST /test` (`PaymentController@test`) - endpoint testowy kontrolera płatności
- `GET /shipping_address/list` (`RestApiShippingAddressListController@index`, `web`, `auth.employee`) - lista adresów wysyłki
- `POST /shipping_address/add` (`RestApiShippingAddressListController@store`, `web`, `auth.employee_and_client`) - dodanie adresu wysyłki
- `DELETE /shipping_address/delete` (`RestApiShippingAddressListController@destroy`, `web`, `auth.employee_and_client`) - usunięcie adresu wysyłki po ID
- `PUT /shipping_address/update` (`RestApiShippingAddressListController@update`, `web`, `auth.client`) - aktualizacja adresu wysyłki po ID
- `PATCH /shipping_address/update` (`RestApiShippingAddressListController@update`, `web`, `auth.client`) - częściowa aktualizacja adresu wysyłki po ID
- `GET /shipping_address/show_by_user_id` (`RestApiShippingAddressListController@show_by_user_id`, `web`, `auth.employee_and_client`) - pobranie adresów wysyłki po ID użytkownika
- `GET package/list` (`RestApiPackageController@index`, `web`, `auth.employee`) - lista rodzajów paczek/przesyłek
- `POST package/store` (`RestApiPackageController@store`, `web`, `auth.employee`) - dodanie rodzaju paczki/przesyłki
- `PUT package/update` (`RestApiPackageController@update`, `web`, `auth.employee`) - aktualizacja rodzaju paczki/przesyłki
- `DELETE package/delete` (`RestApiPackageController@destroy`, `web`, `auth.employee`) - usunięcie rodzaju paczki/przesyłki
- `GET /package/calculating_package_size` (`RestApiDeliveryController@calculatePackageSize`, `web`, `auth.all`) - wyliczanie rozmiaru paczki

### Program lojalnościowy (nagrody, punkty, zasady)
- `GET /prizes/list` (`RestApiPrizesController@index`, `web`, `auth.employee`) - lista nagród
- `POST /prizes/add` (`RestApiPrizesController@store`, `web`, `auth.seller`) - dodanie nagrody
- `DELETE /prizes/delete/{id}` (`RestApiPrizesController@destroy`, `web`, `auth.employee_and_seller`) - usunięcie nagrody
- `PUT /prizes/update/{id}` (`RestApiPrizesController@update`, `web`, `auth.seller`) - aktualizacja nagrody
- `PATCH /prizes/update/{id}` (`RestApiPrizesController@update`, `web`, `auth.seller`) - częściowa aktualizacja nagrody
- `GET /prizes/list_seller/{id}` (`RestApiPrizesController@show_by_seller`, `web`, `auth.all`) - lista nagród sprzedawcy po `id_seller`
- `GET /points/list` (`RestApiPointController@index`, `web`, `auth.employee`) - lista punktów
- `POST /points/add` (`RestApiPointController@store`, `web`, `auth.all`) - dodanie punktów
- `DELETE /points/delete/{id}` (`RestApiPointController@destroy`, `web`, `auth.employee_and_seller`) - usunięcie punktów
- `GET /points/show_point_for_user` (`RestApiPointController@show_point_for_user`, `web`, `auth.all`) - punkty klienta po `client_id`
- `GET /points/show_point_for_user_shop` (`RestApiPointController@show_point_for_user_shop`, `web`, `auth.all`) - punkty klienta u konkretnego sprzedawcy (`client_id` i `seller_id`)
- `GET /prizes_usage/list` (`RestApiPrizeUsedController@index`, `web`, `auth.employee`) - lista wykorzystanych nagród
- `POST /prizes_usage/add` (`RestApiPrizeUsedController@store`, `web`, `auth.client`) - zarejestrowanie wykorzystania nagrody
- `DELETE /prizes_usage/delete/{id}` (`RestApiPrizeUsedController@destroy`, `web`, `auth.employee_and_client`) - usunięcie wpisu o wykorzystaniu nagrody
- `GET /conditions_for_awarding_points/list` (`RestApiConditionsForAwardingPointsController@index`, `web`, `auth.employee`) - lista zasad przyznawania punktów
- `POST /conditions_for_awarding_points/add` (`RestApiConditionsForAwardingPointsController@store`, `web`, `auth.seller`) - dodanie zasad przyznawania punktów
- `DELETE /conditions_for_awarding_points/delete/{id}` (`RestApiConditionsForAwardingPointsController@destroy`, `web`, `auth.employee_and_seller`) - usunięcie zasad przyznawania punktów
- `PUT /conditions_for_awarding_points/update/{id}` (`RestApiConditionsForAwardingPointsController@update`, `web`, `auth.seller`) - aktualizacja zasad przyznawania punktów
- `PATCH /conditions_for_awarding_points/update/{id}` (`RestApiConditionsForAwardingPointsController@update`, `web`, `auth.seller`) - częściowa aktualizacja zasad przyznawania punktów
- `GET /conditions_for_awarding_points/show/{id}` (`RestApiConditionsForAwardingPointsController@show_by_seller`) - zasady przyznawania punktów po ID sprzedawcy
- `GET /conditions_for_awarding_points/show_seller/{id}` (`RestApiConditionsForAwardingPointsController@show_by_seller`) - zasady przyznawania punktów po `id_seller`

### Wiadomości i archiwizacja
- `GET /messages/list` (`RestApiMessageController@index`, `web`, `auth.employee`) - lista wiadomości
- `POST /messages/add` (`RestApiMessageController@store`, `web`, `auth.all`) - wysłanie wiadomości (z obsługą załącznika)
- `DELETE /messages/delete/{id}` (`RestApiMessageController@destroy`, `web`, `auth.employee`) - usunięcie wiadomości po ID
- `DELETE /messages/delete_by_chat_id/{chat_id}` (`RestApiMessageController@destroy_by_chat_id`, `web`, `auth.employee`) - usunięcie wiadomości dla danego `chat_id`
- `GET /messages/show_chat_by_user_id/{id}` (`RestApiMessageController@show_chat_by_user_id`, `web`, `auth.all`) - pobranie czatu dla użytkownika po ID
- `GET /messages/show_chat_id/{id}` (`RestApiMessageController@show_chat_id`, `web`, `auth.all`) - pobranie wiadomości po ID czatu / nadawcy
- `GET /archive_messages/list` (`RestApiMessageArchiveController@index`, `web`, `auth.employee`) - lista zarchiwizowanych wiadomości
- `POST /archive_messages/add` (`RestApiMessageArchiveController@store`, `web`, `auth.employee`) - archiwizacja czatu
- `DELETE /archive_messages/delete/{id}` (`RestApiMessageArchiveController@destroy`, `web`, `auth.employee`) - usunięcie zarchiwizowanego czatu po `chat_id`
- `POST /archive_users/add` (`RestApiUserArchiveController@store`, `web`, `auth.all`) - usunięcie użytkownika i przeniesienie do `Users_archive`
- `POST /archive_orders/add` (`RestApiOrderArchiveController@store`, `web`, `auth.all`) - przeniesienie zamówienia do archiwum
- `GET /archive_orders/list` (`RestApiOrderArchiveController@index`, `web`, `auth.employee`) - lista zarchiwizowanych zamówień
- `GET /archive_orders/show_order_id` (`RestApiOrderArchiveController@show_by_order_id`, `web`, `auth.all`) - szczegóły archiwalnego zamówienia po `order_id`
- `GET /archive_orders/show_items_in_order` (`RestApiOrderArchiveController@show_items_in_order`, `web`, `auth.all`) - pozycje archiwalnego zamówienia po `order_id`
- `GET /archive_orders/show_order_address` (`RestApiOrderArchiveController@show_order_address`, `web`, `auth.all`) - adres archiwalnego zamówienia po `order_id`
- `DELETE /archive_orders/delete` (`RestApiOrderArchiveController@destroy`, `web`, `auth.employee`) - usunięcie archiwalnego zamówienia po `order_id`

---

## 🗄️ Baza danych (PostgreSQL)

Relacyjna baza danych w **PostgreSQL** zapewnia integralność danych (klucze główne i obce, restrykcje relacji, transakcje ACID, walidację) oraz wydajny dostęp do danych m.in. dzięki paginacji w zapytaniach API. Schemat ERD podzielono na **7 sekcji**:

- **Sekcja użytkowników**
  - `Users` - dane konta i logowania (`id`, `email`, `rola`/`role`, `type`, `email_verified_at`, `password`, `remember_token`, `is_blocked`, `created_at`, `update_at`)
  - `Clients` - dane klientów (`client_id`, `user_id`, imię, nazwisko, adres, `company_id`, numer telefonu), relacja `1:1` z `Users`
  - `Sellers` - dane sprzedawców (`seller_id`, `user_id`, `company_id`, imię, nazwisko, numer telefonu), relacja `1:1` z `Users`
  - `Employees` - dane pracowników (`employee_id`, `user_id`, imię, nazwisko, adres, numer telefonu), relacja `1:1` z `Users`
  - `Company` - dane firm (`company_id`, nazwa, adres, `NIP`), powiązana z `Sellers`, `Clients` oraz `Image_company`
  - `Image_company` - grafiki powiązane z firmą (`image_company_id`, `source`, `company_id`)
  - `Favorites` - ulubione produkty klienta (`favorite_id`, `client_id`, `product_id`, `created_at`)
  - `Sellers_rating` - oceny i opinie sprzedawców (`rating_id`, `seller_id`, `user_id`, `rating`, `content`, `created_at`, `update_at`)
- **Sekcja produktów**
  - `Products` - produkty w ofercie (`product_id`, `seller_id`, `name`, `description`, `price`, `quantity`, `condition`, `category_id`, wymiary, waga, `created_at`, `update_at`)
  - `Main_categories` - kategorie główne (`main_category_id`, `name`, `created_at`, `update_at`)
  - `Group_categories` - grupy kategorii (`group_category_id`, `main_category_id`, `name`, `created_at`, `update_at`)
  - `Categories` - kategorie przypisane do produktów (`category_id`, `group_category_id`, `name`, `created_at`, `update_at`)
  - `Image_products` - zdjęcia produktów (`image_product_id`, `product_id`, `image_name`, `path`, `image_proper_name`)
  - `Products_rating` - oceny i opinie o produktach (`rating_id`, `product_id`, `user_id`, `rating`, `content`, `created_at`, `update_at`)
- **Sekcja koszyka internetowego**
  - `Shopping_sessions` - sesje zakupowe (`session_id` typu `uuid`, `user_id`, `created_at`, `update_at`)
  - `Basket` - koszyk powiązany z sesją zakupową (`basket_id`, `session_id`, `end_date_basket`, `created_at`, `update_at`)
  - `Content_basket` - pozycje w koszyku (`id`, `basket_id`, `product_id`, `quantity`, `price`)
- **Sekcja zamówień, płatności i dostawy**
  - `Details_order` - główne dane zamówienia (`order_id`, `user_id`, dane odbiorcy i adresu, `total`, `delivery_type`, `payment_id`, `order_status`, `created_at`, `update_at`)
  - `Orders_seller` - część zamówienia przypisana do sprzedawcy (`order_seller_id`, `order_id`, `seller_id`, `total`, `status_order`, `created_at`, `update_at`)
  - `List_order_items` - pozycje zamówione w ramach zamówienia (`order_item_id`, `order_id`, `product_id`, `quantity`, `price`, `created_at`, `update_at`)
  - `Payments` - dane płatności (`payment_id`, `external_payment_id`, `payment_type`, `status`, `created_at`, `update_at`)
  - `Deliveries` - informacje o dostawach/paczkach do zamówienia i sprzedawcy (`delivery_id`, `order_id`, `user_id`, `seller_id`, `package_id`)
  - `Packages` - definicje paczek i przewoźników (`package_id`, wymiary, waga, objętość, `company`, `price`, `package_type`, `size_category`, `create_at`, `update_at`)
  - `Shipping_addresses_list` - zapisane adresy wysyłki użytkownika (`shipping_address_id`, `user_id`, dane odbiorcy, adres, `company_name`, `NIP`, `created_at`, `update_at`)
- **Sekcja programu lojalnościowego**
  - `Conditions_for_awarding_points` - zasady przyznawania punktów (`id`, `seller_id`, `amount_divisor`, `points`, `start_date`, `end_date`)
  - `Points` - punkty przypisane klientowi u danego sprzedawcy (`id`, `client_id`, `seller_id`, `points`)
  - `Prizes` - nagrody/zniżki (`prize_id`, `seller_id`, `name`, `min_points`, `type_discount`, `discount`, `start_date`, `end_date`)
  - `Prizes_used` - wykorzystane nagrody (`prize_used_id`, `client_id`, `used_date`, `prize_id`)
- **Sekcja wiadomości**
  - `Chats` - czaty (`id`)
  - `Messages` - wiadomości (`message_id`, `chat_id`, `sender_id`, `reciver_id`, `content`, `date_time_of_send`, `attachment_id`)
  - `Attachments` - załączniki do wiadomości (`attachment_id`, `name`, `proper_name`, `path`)
- **Sekcja archiwizacji**
  - `Users_archive` - zarchiwizowani użytkownicy (`user_archive_id`, `user_id`, `email`, `type_account`, `NIP`, `created_at`, `update_at`)
  - `Contact_archive` - zarchiwizowane dane kontaktowe i adresowe (`contact_id`, `user_id`, imię i nazwisko, telefon, adres, nazwa firmy, `created_at`, `update_at`)
  - `Messages_archive` - zarchiwizowane wiadomości (`message_archive_id`, `message_id`, `chat_id`, `sender_id`, `reciver_id`, `content`, `date_time_of_send`, `attachment_id`, `archive_date`)
  - `Attachments_archive` - zarchiwizowane załączniki (`attachment_archive_id`, `attachment_id`, `name`, `proper_name`, `path`, `archive_date`)
  - `Products_archive` - zarchiwizowane produkty (`product_archive_id`, `product_id`, `user_id`, nazwa, opis, cena, stan, nazwa kategorii, nazwa firmy, `created_at`, `update_at`)
  - `Images_archive` - zarchiwizowane obrazy (`image_proper_name`, `path`, `created_at`)
  - `Image_products_archive` - zarchiwizowane zdjęcia produktów (`image_product_id`, `product_archive_id`, `image_proper_name`, `created_at`)
  - `Orders_archive` - zarchiwizowane zamówienia (`order_archive_id`, `order_id`, `address_id`, `payment_id`, `total`, `status`, `archive_date`)
  - `Ordered_products_archive` - zarchiwizowane pozycje zamówień (`ordered_product_id`, `product_archive_id`, `order_id`, `quantity`, `price`, `buying_date`)
  - `Shipping_address_archive` - zarchiwizowane adresy wysyłki (`address_id`, dane odbiorcy, adres, nazwa firmy)

---

## 🛠️ Technologie i uruchomienie

### Stos technologiczny i narzędzia
- **Backend i logika biznesowa:** PHP 8.x, Laravel (architektura MVC, Eloquent ORM, Artisan CLI, Laravel Breeze do rejestracji i uwierzytelniania, Laravel Sanctum do autoryzacji API)
- **Frontend i komunikacja z serwerem:** JavaScript (ES6+), React, HTML5, CSS3, Axios (asynchroniczne żądania HTTP do REST API)
- **Baza danych i przetwarzanie mediów:** PostgreSQL (relacyjna baza danych z obsługą transakcji ACID), Intervention Image / GD (automatyczna konwersja przesyłanych zdjęć produktów do formatu `.webp`)
- **Płatności online:** OpenPayU SDK (integracja płatności internetowych PayU oraz BLIK wraz z obsługą asynchronicznych powiadomień webhook `notifyUrl`)
- **Testowanie i narzędzia deweloperskie:** PHPUnit (testy integracyjne API i bazy danych), Jest z `@testing-library/jest-dom` (testy jednostkowe komponentów React), Postman (weryfikacja endpointów REST API), Ngrok (tunelowanie lokalnego serwera do testów webhooków płatności), Git, Composer, Visual Studio Code

### Instalacja i uruchomienie lokalne

1. **Sklonowanie repozytorium oraz instalacja zależności PHP:**
   ```bash
   git clone <adres-repozytorium>
   cd tradenest
   composer install
   ```

2. **Przygotowanie pliku konfiguracyjnego `.env` i wygenerowanie klucza aplikacji:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Konfiguracja bazy danych PostgreSQL oraz bramki płatności PayU w pliku `.env`:**
   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=tradenest
   DB_USERNAME=postgres
   DB_PASSWORD=twoje_haslo

   PAYU_POS_ID=twoj_pos_id
   PAYU_SIGNATURE_KEY=twoj_klucz_md5
   PAYU_OAUTH_CLIENT_ID=twoj_client_id
   PAYU_OAUTH_CLIENT_SECRET=twoj_client_secret
   ```

4. **Uruchomienie migracji, seederów oraz utworzenie dowiązania symbolicznego do katalogu `storage` (wymaganego do serwowania zdjęć produktów i załączników):**
   ```bash
   php artisan migrate --seed
   php artisan storage:link
   ```

5. **Instalacja zależności frontendowych oraz uruchomienie serwera deweloperskiego Vite/React:**
   ```bash
   npm install
   npm run dev
   ```

6. **Uruchomienie serwera aplikacji backendowej Laravel (w osobnym terminalu):**
   ```bash
   php artisan serve
   ```

### Uruchamianie testów

- **Testy integracyjne backendu (PHPUnit):**
  ```bash
  php artisan test
  ```

- **Testy jednostkowe komponentów frontendowych (Jest):**
  ```bash
  npm test
  ```
