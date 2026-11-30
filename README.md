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
| `robots.txt` | Arama motorlarına site haritasının yerini söyler |
| `404.html` | Olmayan bir adrese gidildiğinde gösterilen sayfa |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Tarayıcı sekmesi ve telefon ana ekranı simgesi |
| `assets/images/og/` | Link paylaşınca çıkan önizleme görselleri (1200×630) |

## Dil

- Site varsayılan olarak İngilizce açılır: Türkçe sayfaya gelen ziyaretçi `/en/` sürümüne yönlenir.
- Ziyaretçi sağ üstten **TR**'yi seçerse bu tercih tarayıcısında hatırlanır.
- Türkçe bağlantı paylaşmak için adrese `?lang=tr` ekleyin, örn. `https://omerikinci.com/?lang=tr`.

## Yeni proje veya metin değişikliği

1. Türkçe sayfayı düzenleyin ya da `projects/` altına yeni sayfa ekleyin.
2. Yeni metinlerin İngilizcesini `translations.js` içine ekleyin (sayfa adıyla aynı anahtar altında).
3. İngilizce sayfaları ve sürüm etiketlerini yeniden üretin: `python3 tools/build_en.py`
   (`styles.css`, `translations.js` ya da `main.js` değiştiyse de çalıştırın; böylece ziyaretçiler önbellekteki eski dosyayı kullanmaz.)
4. Yeni sayfa eklediyseniz `sitemap.xml` dosyasına da ekleyin. Paylaşım görseli istiyorsanız
   `assets/images/og/` altına 1200×630 bir görsel koyup `tools/build_en.py` içindeki `OG_IMAGES` listesine ekleyin
   (eklemezseniz ana sayfa kartı kullanılır).
5. Değişiklikleri `main` dalına gönderin.

## Otomatik olanlar

- **Koyu tema:** Sağ üstteki ay/güneş düğmesiyle seçilir ve tarayıcıda hatırlanır. Seçim yapılmamışsa cihazın
  açık/koyu ayarı izlenir (renkler `styles.css` başında).
- **Sayfa başlığındaki etiketler:** Her sayfadaki `<!-- head-meta:start -->` … `<!-- head-meta:end -->` bloğunu
  `tools/build_en.py` yazar (sekme simgesi, link önizlemesi, Google için yapılandırılmış veri). Bu bloğu elle
  düzenlemeyin; başlık ve açıklamalar `translations.js` içindeki `title` / `description` alanlarından gelir.
