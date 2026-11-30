# omerikinci.com

Ömer Salih İkinci'nin kişisel elektronik proje sitesi. Bu depoya (`main` dalına) gönderilen
değişiklikler Cloudflare üzerinden https://omerikinci.com adresinde yayınlanır.

## Dosya düzeni

| Dosya / klasör | İçerik |
|---|---|
| `index.html` | Ana sayfa (Türkçe asıl HTML) |
| `projects/*.html` | Proje detay sayfaları (Türkçe asıl HTML) |
| `en/` | İngilizce sayfalar: `tools/build_en.py` ile üretilir, elle düzenlenmez |
| `translations.js` | İngilizce metinler ve dil değiştirici |
| `styles.css`, `main.js` | Görünüm ve galeri/lightbox davranışı |
| `assets/images/projects/` | Büyük görseller; `assets/images/thumbs/` küçük önizlemeler |
| `sitemap.xml` | Arama motorları için site haritası |

## Dil

- Site varsayılan olarak İngilizce açılır: Türkçe sayfaya gelen ziyaretçi `/en/` sürümüne yönlenir.
- Ziyaretçi sağ üstten **TR**'yi seçerse bu tercih tarayıcısında hatırlanır.
- Türkçe bağlantı paylaşmak için adrese `?lang=tr` ekleyin, örn. `https://omerikinci.com/?lang=tr`.

## Yeni proje veya metin değişikliği

1. Türkçe sayfayı düzenleyin ya da `projects/` altına yeni sayfa ekleyin.
2. Yeni metinlerin İngilizcesini `translations.js` içine ekleyin (sayfa adıyla aynı anahtar altında).
3. İngilizce sayfaları ve sürüm etiketlerini yeniden üretin: `python3 tools/build_en.py`
   (`styles.css`, `translations.js` ya da `main.js` değiştiyse de çalıştırın; böylece ziyaretçiler önbellekteki eski dosyayı kullanmaz.)
4. Yeni sayfa eklediyseniz `sitemap.xml` dosyasına da ekleyin.
5. Değişiklikleri `main` dalına gönderin.
