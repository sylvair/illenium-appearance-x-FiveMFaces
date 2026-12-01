type Texts = {
  import: string; export: string; importTitle: string; exportTitle: string;
  importHelp: string; exportHelp: string; jsonLabel: string; close: string;
  copy: string; copied: string; invalidJson: string; invalidData: string;
  copyFailed: string; importFailed: string;
};

const keys: (keyof Texts)[] = [
  'import', 'export', 'importTitle', 'exportTitle', 'importHelp', 'exportHelp',
  'jsonLabel', 'close', 'copy', 'copied', 'invalidJson', 'invalidData',
  'copyFailed', 'importFailed',
];

// Order follows `keys`. The locale code comes from the resource's existing locale convar.
const translations: Record<string, string[]> = {
  en: ['Import', 'Export', 'Import face data', 'Export face data', 'Paste your face JSON data.', 'Copy your face JSON data.', 'Face JSON data', 'Close', 'Copy', 'Copied', 'Enter valid JSON.', 'The headBlend or faceFeatures data is missing or invalid.', 'Copy failed. Select the text and copy it manually.', 'Import failed.'],
  tr: ['İçe aktar', 'Dışa aktar', 'Yüz verisini içe aktar', 'Yüz verisini dışa aktar', 'Yüz JSON verisini yapıştırın.', 'Yüz JSON verisini kopyalayın.', 'Yüz JSON verisi', 'Kapat', 'Kopyala', 'Kopyalandı', 'Geçerli bir JSON girin.', 'headBlend veya faceFeatures verisi eksik ya da geçersiz.', 'Kopyalama başarısız. Metni seçip elle kopyalayabilirsiniz.', 'İçe aktarma başarısız.'],
  de: ['Importieren', 'Exportieren', 'Gesichtsdaten importieren', 'Gesichtsdaten exportieren', 'Füge die Gesichts-JSON-Daten ein.', 'Kopiere die Gesichts-JSON-Daten.', 'Gesichts-JSON-Daten', 'Schließen', 'Kopieren', 'Kopiert', 'Gib gültiges JSON ein.', 'headBlend oder faceFeatures fehlen oder sind ungültig.', 'Kopieren fehlgeschlagen. Wähle den Text aus und kopiere ihn manuell.', 'Import fehlgeschlagen.'],
  fr: ['Importer', 'Exporter', 'Importer le visage', 'Exporter le visage', 'Collez les données JSON du visage.', 'Copiez les données JSON du visage.', 'Données JSON du visage', 'Fermer', 'Copier', 'Copié', 'Saisissez un JSON valide.', 'Les données headBlend ou faceFeatures sont absentes ou invalides.', 'Échec de la copie. Sélectionnez le texte et copiez-le manuellement.', "Échec de l'importation."],
  'es-ES': ['Importar', 'Exportar', 'Importar datos faciales', 'Exportar datos faciales', 'Pega los datos JSON faciales.', 'Copia los datos JSON faciales.', 'Datos JSON faciales', 'Cerrar', 'Copiar', 'Copiado', 'Introduce un JSON válido.', 'Faltan datos headBlend o faceFeatures, o no son válidos.', 'No se pudo copiar. Selecciona el texto y cópialo manualmente.', 'No se pudo importar.'],
  it: ['Importa', 'Esporta', 'Importa dati del viso', 'Esporta dati del viso', 'Incolla i dati JSON del viso.', 'Copia i dati JSON del viso.', 'Dati JSON del viso', 'Chiudi', 'Copia', 'Copiato', 'Inserisci un JSON valido.', 'I dati headBlend o faceFeatures sono mancanti o non validi.', 'Copia non riuscita. Seleziona il testo e copialo manualmente.', 'Importazione non riuscita.'],
  nl: ['Importeren', 'Exporteren', 'Gezichtsgegevens importeren', 'Gezichtsgegevens exporteren', 'Plak de JSON-gegevens van het gezicht.', 'Kopieer de JSON-gegevens van het gezicht.', 'Gezichts-JSON-gegevens', 'Sluiten', 'Kopiëren', 'Gekopieerd', 'Voer geldige JSON in.', 'headBlend of faceFeatures ontbreekt of is ongeldig.', 'Kopiëren mislukt. Selecteer de tekst en kopieer deze handmatig.', 'Importeren mislukt.'],
  'pt-BR': ['Importar', 'Exportar', 'Importar dados do rosto', 'Exportar dados do rosto', 'Cole os dados JSON do rosto.', 'Copie os dados JSON do rosto.', 'Dados JSON do rosto', 'Fechar', 'Copiar', 'Copiado', 'Digite um JSON válido.', 'Os dados headBlend ou faceFeatures estão ausentes ou inválidos.', 'Falha ao copiar. Selecione o texto e copie manualmente.', 'Falha ao importar.'],
  'ro-RO': ['Importă', 'Exportă', 'Importă datele feței', 'Exportă datele feței', 'Lipește datele JSON ale feței.', 'Copiază datele JSON ale feței.', 'Date JSON ale feței', 'Închide', 'Copiază', 'Copiat', 'Introdu un JSON valid.', 'Datele headBlend sau faceFeatures lipsesc ori sunt invalide.', 'Copierea a eșuat. Selectează textul și copiază-l manual.', 'Importul a eșuat.'],
  cs: ['Importovat', 'Exportovat', 'Importovat údaje obličeje', 'Exportovat údaje obličeje', 'Vložte JSON údaje obličeje.', 'Zkopírujte JSON údaje obličeje.', 'JSON údaje obličeje', 'Zavřít', 'Kopírovat', 'Zkopírováno', 'Zadejte platný JSON.', 'Údaje headBlend nebo faceFeatures chybí nebo jsou neplatné.', 'Kopírování selhalo. Vyberte text a zkopírujte jej ručně.', 'Import selhal.'],
  hu: ['Importálás', 'Exportálás', 'Arc adatok importálása', 'Arc adatok exportálása', 'Illeszd be az arc JSON adatait.', 'Másold ki az arc JSON adatait.', 'Arc JSON adatok', 'Bezárás', 'Másolás', 'Másolva', 'Adj meg érvényes JSON-t.', 'A headBlend vagy faceFeatures adat hiányzik vagy hibás.', 'A másolás sikertelen. Jelöld ki és másold ki a szöveget kézzel.', 'Az importálás sikertelen.'],
  bg: ['Импорт', 'Експорт', 'Импорт на данни за лице', 'Експорт на данни за лице', 'Поставете JSON данните за лицето.', 'Копирайте JSON данните за лицето.', 'JSON данни за лице', 'Затвори', 'Копирай', 'Копирано', 'Въведете валиден JSON.', 'Данните headBlend или faceFeatures липсват или са невалидни.', 'Копирането е неуспешно. Изберете текста и го копирайте ръчно.', 'Импортът е неуспешен.'],
  ar: ['استيراد', 'تصدير', 'استيراد بيانات الوجه', 'تصدير بيانات الوجه', 'الصق بيانات الوجه بصيغة JSON.', 'انسخ بيانات الوجه بصيغة JSON.', 'بيانات الوجه JSON', 'إغلاق', 'نسخ', 'تم النسخ', 'أدخل JSON صالحًا.', 'بيانات headBlend أو faceFeatures مفقودة أو غير صالحة.', 'فشل النسخ. حدد النص وانسخه يدويًا.', 'فشل الاستيراد.'],
  id: ['Impor', 'Ekspor', 'Impor data wajah', 'Ekspor data wajah', 'Tempel data JSON wajah.', 'Salin data JSON wajah.', 'Data JSON wajah', 'Tutup', 'Salin', 'Tersalin', 'Masukkan JSON yang valid.', 'Data headBlend atau faceFeatures hilang atau tidak valid.', 'Gagal menyalin. Pilih teks dan salin secara manual.', 'Gagal mengimpor.'],
};

export function getFaceTransferTexts(locale?: string): Texts {
  const values = translations[locale || 'en'] || translations.en;
  return keys.reduce((result, key, index) => ({ ...result, [key]: values[index] }), {} as Texts);
}
