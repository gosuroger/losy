# Zadanie: Stwórz aplikację do losowania zwycięzców lig na podstawie wag prawdopodobieństwa

Stwórz kompletną, nowoczesną i responsywną aplikację internetową służącą do losowania zwycięzców poszczególnych lig na podstawie wag prawdopodobieństwa przypisanych drużynom.

## 1. Technologie i środowisko

Aplikacja musi spełniać następujące wymagania:

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Bez backendu.
- Bez bazy danych.
- Bez konieczności korzystania z zewnętrznych API.
- Bez frameworków, takich jak React, Angular czy Vue.
- Aplikacja musi być w pełni kompatybilna z GitHub Pages.
- Wszystkie operacje muszą odbywać się lokalnie w przeglądarce użytkownika.

Możesz podzielić aplikację na kilka plików, np. index.html, style.css i script.js.

## 2. Struktura pliku JSON

Aplikacja będzie przyjmować plik JSON zawierający listę drużyn.

Przykładowa struktura:

{
"teams": [
{
"name": "Real Madrid",
"probability": 1,
"leagues": [
"La Liga"
]
},
{
"name": "Barcelona",
"probability": 2,
"leagues": [
"La Liga",
"Champions League"
]
},
{
"name": "Bayern Munich",
"probability": 5,
"leagues": [
"Bundesliga",
"Champions League"
]
}
]
}

Każda drużyna posiada trzy właściwości:

- name – nazwa drużyny.
- probability – nieujemna liczba całkowita określająca wagę losowania.
- leagues – tablica nazw lig, w których uczestniczy drużyna.

Nie dodawaj identyfikatorów drużyn. Nie są potrzebne.

## 3. Interpretacja prawdopodobieństwa

Wartość probability oznacza wagę losowania, a nie bezpośrednią wartość procentową.

Im większa waga, tym większa szansa drużyny na zwycięstwo.
Waga 0 wyklucza drużynę z losowania. Jeśli wszystkie drużyny w lidze mają wagę 0, liga jest wyświetlana bez zwycięzcy, a szansa każdej drużyny wynosi 0%.

Przykład:

Dla trzech drużyn w jednej lidze:

- Drużyna A: probability = 1
- Drużyna B: probability = 5
- Drużyna C: probability = 20

Suma wag wynosi 26.

Rzeczywiste prawdopodobieństwa:

- Drużyna A: 3,85%
- Drużyna B: 19,23%
- Drużyna C: 76,92%

Wzór:

Prawdopodobieństwo drużyny = (waga drużyny / suma wag wszystkich drużyn w danej lidze) × 100%.

Procenty powinny być obliczane osobno dla każdej ligi.

## 4. Algorytm losowania

Zaimplementuj klasyczny algorytm Weighted Random Selection (losowanie ważone).

Wymagania:

1. Pobierz wszystkie drużyny przypisane do danej ligi.
2. Oblicz sumę ich wag.
3. Wygeneruj jedną losową wartość z zakresu od 0 do sumy wag.
4. Przechodząc przez drużyny, sumuj ich wagi.
5. Drużyna, dla której skumulowana suma wag przekroczy wygenerowaną wartość, zostaje zwycięzcą.

Algorytm musi gwarantować, że prawdopodobieństwo wygranej jest proporcjonalne do przypisanej wagi.

Nie stosuj algorytmu polegającego na losowaniu osobnej liczby dla każdej drużyny i wybieraniu największej wartości.

## 5. Automatyczne wykrywanie lig

Aplikacja nie może mieć z góry zdefiniowanej listy lig.

Po wczytaniu JSON-a musi automatycznie:

1. Przejść przez wszystkie drużyny.
2. Zebrać wszystkie nazwy lig występujące w ich tablicach leagues.
3. Utworzyć zbiór unikalnych nazw lig.
4. Dla każdej wykrytej ligi przeprowadzić niezależne losowanie.

Liczba lig nie może być ograniczona przez aplikację.

Może to być jedna liga, 10 lig, 50 lig lub więcej.

Bardzo ważne:

- Nazwy lig mogą być dowolnymi tekstami.
- Mogą zawierać skróty, nietypowe znaki, polskie znaki i dowolne nazewnictwo.
- Nie zakładaj żadnego konkretnego formatu nazw.
- Nie normalizuj wielkości liter.
- Nie usuwaj ani nie zmieniaj spacji w nazwach lig.
- Nie traktuj nazw różniących się tekstowo jako tej samej ligi.

Nazwy lig mają być traktowane jako dokładne ciągi znaków.

Przykładowo "Champions League" i "champions league" to dwie różne ligi.

Jeśli jedna drużyna występuje w kilku ligach, musi zostać uwzględniona w każdej z nich.

Zwycięstwo drużyny w jednej lidze nie może wpływać na jej szanse w pozostałych ligach.

Ta sama drużyna może wygrać wszystkie ligi, w których uczestniczy.

## 6. Interfejs użytkownika

Stwórz nowoczesny, minimalistyczny interfejs w stylistyce Dark Mode.

Wymagania wizualne:

- Ciemne tło.
- Estetyczne karty.
- Czytelna typografia.
- Subtelne animacje.
- Dobrze widoczne przyciski.
- Wyraźne wyróżnienie zwycięzców.
- Responsywność na komputerach, tabletach i telefonach.

Interfejs powinien być prosty i intuicyjny.

Nie przesadzaj z efektami wizualnymi.

## 7. Wczytywanie pliku JSON

Na ekranie początkowym umieść:

- Nazwę aplikacji.
- Krótki opis jej działania.
- Przycisk "Wczytaj JSON".

Przycisk powinien otwierać natywne okno wyboru pliku na komputerze.

Po wybraniu pliku:

1. Odczytaj jego zawartość za pomocą File API.
2. Sparsuj JSON.
3. Zweryfikuj poprawność struktury.
4. Jeśli dane są prawidłowe, automatycznie rozpocznij losowanie.
5. Wyświetl wyniki dla wszystkich wykrytych lig.

Nie wysyłaj zawartości pliku na żaden serwer.

Dane mają być przetwarzane wyłącznie lokalnie.

## 8. Prezentacja wyników

Po wczytaniu poprawnego JSON-a wyświetl wyniki w osobnych kartach dla każdej ligi, w kolejności alfabetycznej według polskich zasad sortowania.

Każda karta powinna zawierać:

- Nazwę ligi.
- Nazwę zwycięskiej drużyny, wyraźnie wyróżnioną.
- Procentowe prawdopodobieństwo wygranej zwycięskiej drużyny.

Nie pokazuj pozostałych uczestników ani ich wag i prawdopodobieństw. Jeśli wszystkie wagi w lidze wynoszą zero, pokaż informację o braku zwycięzcy, bez wartości prawdopodobieństwa zwycięzcy.

Przykładowy wygląd danych:

CHAMPIONS LEAGUE

Zwycięzca: Bayern Munich
Prawdopodobieństwo wygranej: 71,43%

LA LIGA

Zwycięzca: Barcelona
Prawdopodobieństwo wygranej: 66,67%

Wartości procentowe powinny być czytelnie formatowane, najlepiej do dwóch miejsc po przecinku.

Pamiętaj, że przykłady są poglądowe. Wyniki muszą być zawsze obliczane na podstawie rzeczywistych danych z JSON-a.

## 9. Ponowne losowanie (Reroll)

Po wczytaniu danych i wyświetleniu wyników udostępnij przycisk:

"Losuj ponownie"

Po jego kliknięciu:

- Nie wymagaj ponownego wczytywania JSON-a.
- Wykorzystaj dane, które zostały już wczytane do pamięci aplikacji.
- Ponownie przeprowadź niezależne losowanie dla każdej ligi.
- Zaktualizuj wyświetlonych zwycięzców.
- Zachowaj obliczone prawdopodobieństwa, ponieważ wagi się nie zmieniły.

Nie zapisuj historii poprzednich losowań.

Każde ponowne losowanie ma być nowym, niezależnym losowaniem.

## 10. Walidacja i obsługa błędów

Zaimplementuj dokładną walidację danych wejściowych.

Sprawdzaj:

- Czy plik jest poprawnym JSON-em.
- Czy istnieje właściwość teams.
- Czy teams jest tablicą.
- Czy tablica teams zawiera przynajmniej jedną drużynę.
- Czy każda drużyna jest poprawnym obiektem.
- Czy każda drużyna posiada niepustą nazwę name.
- Czy probability jest nieujemną liczbą całkowitą.
- Czy leagues jest niepustą tablicą niepustych ciągów znaków.
- Czy wszystkie wymagane pola mają odpowiednie typy.

Nie akceptuj:
- Wag ujemnych.
- Wag będących liczbami zmiennoprzecinkowymi.
- Brakujących nazw drużyn.
- Pustych list lig.
- Nieprawidłowych typów danych.

Nazwy lig mają być zachowywane dokładnie w takiej postaci, w jakiej występują w JSON-ie.

Nie zmieniaj nazw ani nie normalizuj ich automatycznie.

Jeżeli wystąpi błąd:

- Nie rozpoczynaj losowania.
- Nie wyświetlaj częściowych wyników.
- Wyświetl użytkownikowi czytelny komunikat wskazujący problem.
- Pozwól użytkownikowi ponownie wybrać plik.

Komunikaty błędów powinny być zrozumiałe dla zwykłego użytkownika.

## 11. Brak przechowywania stanu

To bardzo ważne wymaganie.

Aplikacja nie może zapisywać danych pomiędzy uruchomieniami.

Nie używaj:

- localStorage
- sessionStorage
- IndexedDB
- Cookies
- Backendowych baz danych
- Żadnych mechanizmów trwałego zapisywania wyników.

Dane mogą istnieć wyłącznie w pamięci przeglądarki podczas działania aplikacji.

Po odświeżeniu strony:

- Wczytane dane mają zostać utracone.
- Wyniki losowania mają zostać utracone.
- Aplikacja ma powrócić do początkowego ekranu.

Nie zapisuj również historii losowań.

## 12. Wymagania dotyczące jakości kodu

Zadbaj o:

- Czytelny i uporządkowany kod.
- Podział logiki na odpowiednie funkcje.
- Oddzielenie logiki losowania od interfejsu użytkownika.
- Brak niepotrzebnego powielania kodu.
- Poprawną obsługę wyjątków.
- Bezpieczne wyświetlanie danych użytkownika, np. przez textContent zamiast wstawiania niezweryfikowanych nazw za pomocą innerHTML.
- Poprawne działanie na współczesnych przeglądarkach.

Nie dodawaj funkcjonalności, o które nie prosiłem.

## 13. Uruchomienie i rezultat

Wygeneruj wszystkie pliki potrzebne do uruchomienia aplikacji.

Przygotuj kompletny projekt gotowy do opublikowania na GitHub Pages.

Nie twórz wyłącznie demonstracji ani pseudokodu.

Chcę otrzymać działającą aplikację z pełną implementacją wszystkich opisanych funkcjonalności.

Po wygenerowaniu projektu:

1. Sprawdź poprawność kodu.
2. Zweryfikuj działanie losowania ważonego.
3. Zweryfikuj obsługę wielu lig.
4. Sprawdź możliwość wielokrotnego losowania.
5. Sprawdź walidację JSON.
6. Upewnij się, że aplikacja nie zapisuje danych pomiędzy uruchomieniami.

Na koniec przedstaw krótką instrukcję uruchomienia aplikacji lokalnie oraz publikacji na GitHub Pages.

**Najważniejsza zasada: aplikacja ma być prosta, szybka, niezawodna i realizować dokładnie opisane wymagania, bez niepotrzebnego rozbudowywania projektu.**