import type { Metadata } from "next";
import { site } from "@/content/site";

// Polityka prywatności gry Dunhold (Android). Adres podany w Google Play i AdMob.
// Celowo bez linków w menu i stopce, poza mapą strony i bez indeksowania.
export const metadata: Metadata = {
  title: "Dunhold: polityka prywatności",
  description: "Polityka prywatności gry mobilnej Dunhold.",
  alternates: { canonical: "/dunhold/polityka-prywatnosci" },
  robots: { index: false, follow: false },
};

const updated = "10 grudnia 2026";

export default function DunholdPrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Dunhold</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Polityka prywatności gry Dunhold</h1>
      <p className="mt-2 text-sm text-muted-foreground">Ostatnia aktualizacja: {updated}</p>

      <div className="mt-10 space-y-8 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted-foreground [&_ul]:space-y-1 [&_ul]:text-muted-foreground">
        <section className="space-y-3">
          <h2>1. Administrator danych</h2>
          <p>
            Administratorem danych w grze mobilnej Dunhold (Android) jest {site.company.legalName}
            {site.company.lines.length ? ` (${site.company.lines.join(", ")})` : ""}. Kontakt w sprawach danych
            osobowych: {site.email}.
          </p>
        </section>

        <section className="space-y-3">
          <h2>2. Jakie dane zbiera gra i po co</h2>
          <ul>
            <li>
              <strong>Konto gracza.</strong> Przy pierwszym uruchomieniu gra zakłada anonimowe konto z losowym
              identyfikatorem. Nie podajesz imienia ani adresu e-mail. Potrzebujemy go do zapisu postępów i gry PvP.
            </li>
            <li>
              <strong>Stan gry.</strong> Zamek, armia, zasoby, wyniki bitew, ranking i nick, który sam wybierasz. Nick,
              pozycja w rankingu i układ obrony zamku są widoczne dla innych graczy, bo na tym polega gra PvP.
            </li>
            <li>
              <strong>Logowanie kontem Google (opcjonalne).</strong> Jeśli połączysz konto gry z kontem Google, nasz
              dostawca logowania zapisuje adres e-mail i imię z konta Google. Gra ich nie wyświetla i nie używa w innych
              celach niż logowanie.
            </li>
            <li>
              <strong>Powiadomienia (opcjonalne).</strong> Jeśli je włączysz, zapisujemy token powiadomień Firebase
              Cloud Messaging, żeby informować o atakach na Twój zamek.
            </li>
            <li>
              <strong>Raporty błędów.</strong> Gdy gra napotka błąd, wysyła jego opis, wersję gry, platformę
              i identyfikator konta, żebyśmy mogli go naprawić. Zgłoszenie błędu wysłane z gry zawiera dodatkowo
              Twój opis, nick, kategorię i język gry.
            </li>
            <li>
              <strong>Reklamy z nagrodą.</strong> Gra wyświetla reklamy Google AdMob tylko wtedy, gdy sam wybierzesz
              obejrzenie reklamy za nagrodę. AdMob może zbierać identyfikator reklamowy urządzenia, adres IP i dane
              o urządzeniu. W Europejskim Obszarze Gospodarczym i Wielkiej Brytanii gra najpierw pyta o zgodę na
              spersonalizowane reklamy (Google User Messaging Platform). Zgodę możesz zmienić w grze: Ustawienia → „Zgody na reklamy”.
            </li>
          </ul>
          <p>
            Podstawą przetwarzania jest wykonanie umowy, czyli udostępnienie gry (art. 6 ust. 1 lit. b RODO), prawnie
            uzasadniony interes w naprawianiu błędów i ochronie przed oszustwami (art. 6 ust. 1 lit. f RODO), a dla
            reklam spersonalizowanych Twoja zgoda (art. 6 ust. 1 lit. a RODO).
          </p>
          <p>Gra nie zbiera lokalizacji, kontaktów, zdjęć ani nagrań.</p>
        </section>

        <section className="space-y-3">
          <h2>3. Komu przekazujemy dane</h2>
          <p>Dane nie są sprzedawane. Trafiają tylko do dostawców usług, z których korzysta gra:</p>
          <ul>
            <li>Supabase Inc. (serwer gry, baza danych i logowanie),</li>
            <li>Google LLC / Google Ireland Ltd. (logowanie Google, Firebase Cloud Messaging, AdMob, Google Play).</li>
          </ul>
          <p>
            Część z tych firm ma siedzibę w USA. Przekazanie danych odbywa się na podstawie decyzji Komisji Europejskiej
            (EU-US Data Privacy Framework) lub standardowych klauzul umownych. AdMob przetwarza dane zgodnie
            z polityką prywatności Google: https://policies.google.com/privacy.
          </p>
        </section>

        <section className="space-y-3">
          <h2>4. Jak długo przechowujemy dane</h2>
          <ul>
            <li>anonimowe konto, na którym nie rozegrano żadnej gry, jest usuwane po 7 dniach bez aktywności,</li>
            <li>historia ataków: do 365 dni, zapisy przebiegu bitew: do 30 dni (do 90 dni przy podejrzeniu oszustwa),</li>
            <li>automatyczne raporty błędów: do 30 dni,</li>
            <li>zgłoszenia błędów od graczy: do 90 dni od zamknięcia zgłoszenia,</li>
            <li>token powiadomień: do 60 dni od ostatniego odświeżenia,</li>
            <li>pozostałe dane konta: do czasu usunięcia konta.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2>5. Usunięcie konta i Twoje prawa</h2>
          <p>
            Aby usunąć konto i wszystkie dane gry, napisz na {site.email} z adresu konta Google połączonego z grą albo
            podaj nick gracza. Usuniemy konto w ciągu 30 dni. W rankingach sezonowych może zostać anonimowy wpis bez
            nicku.
          </p>
          <p>Masz też prawo do:</p>
          <ul>
            <li>dostępu do swoich danych i otrzymania ich kopii,</li>
            <li>sprostowania lub ograniczenia przetwarzania,</li>
            <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
            <li>wycofania zgody na reklamy spersonalizowane w dowolnej chwili,</li>
            <li>przenoszenia danych,</li>
            <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2>6. Dane na telefonie</h2>
          <p>
            Gra zapisuje na telefonie stan zamku, ustawienia i token sesji. Te dane są dostępne tylko dla gry i znikają
            po jej odinstalowaniu.
          </p>
        </section>

        <section className="space-y-3">
          <h2>7. Zmiany polityki</h2>
          <p>Jeśli zmienimy sposób przetwarzania danych, zaktualizujemy ten dokument i datę na górze strony.</p>
        </section>
      </div>
    </main>
  );
}
