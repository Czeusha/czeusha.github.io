/* USTAWIENIA STRONY
   To jedyny plik, w którym uzupełniasz linki i klucze. Wartość wpisujesz między cudzysłowami.
   Puste pole = dana funkcja jest jeszcze nieaktywna (strona działa dalej, bez błędów). */

window.SITE = {

  // --- YouTube ---
  // Adres kanału, np. "https://www.youtube.com/@twojkanal". Włącza przyciski YouTube na stronie.
  youtubeUrl: "https://www.youtube.com/@Czeusha",
  // 24 znaki zaczynające się od UC (YouTube Studio > Ustawienia > Kanał > Ustawienia zaawansowane).
  // Włącza odtwarzacz z ostatnimi filmami w zakładce YouTube na stronie Stream.
  youtubeChannelId: "UCJH3wr6EcRrWEPRJvkeyqhg",

  // --- Nazwy kanałów do odtwarzaczy na stronie Stream ---
  twitchChannel: "czeusha",
  kickChannel: "czeusha",

  // --- Pobieranie launchera Risen Together ---
  // Link do pliku launchera z GitHub Releases. Puste = przycisk "Pobierz" jest wygaszony ("wkrótce").
  // Stały link do najnowszej wersji pliku: https://github.com/TWOJ-LOGIN/NAZWA-REPOZYTORIUM/releases/latest/download/NAZWA-PLIKU.exe
  // Albo strona z wydaniami: https://github.com/TWOJ-LOGIN/NAZWA-REPOZYTORIUM/releases/latest
  launcherUrl: "https://github.com/Czeusha/czeusha.github.io/releases/latest/download/RisenTogetherLauncher.exe",

  // --- Powiadomienia (dzwonki) ---
  // App ID z panelu onesignal.com. Puste = dzwonki pokazują informację "wkrótce".
  oneSignalAppId: "281914c1-b576-49c2-8cf3-dad009f14173",
  // Identyfikator Safari z panelu OneSignal (kod z kroku "Add code to site", pole safari_web_id). Potrzebny do powiadomień w Safari na Macu.
  oneSignalSafariId: "web.onesignal.auto.57017041-c410-4b69-86f6-455278042f0c",

  // --- Zgłaszanie błędów (Risen Together) ---
  // Adres, na który trafiają zgłoszenia, gdy nie ma klucza formularza (otwiera się wtedy program pocztowy).
  bugEmail: "Czeusha@gmail.com",
  // Access Key z web3forms.com. Z kluczem zgłoszenia przychodzą same na maila, bez otwierania programu pocztowego.
  bugFormKey: ""
};
