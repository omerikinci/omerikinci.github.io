const siteTranslations = {
  common: {
    items: [
      { selector: 'a.project-open-link[href="../index.html#projeler"]', text: { tr: "← Projelere Dön", en: "← Back to Projects" } },
      { selector: "#lightboxClose", text: { tr: "Kapat", en: "Close" } },
      { selector: "#lightboxLoader span:last-child", text: { tr: "Yükleniyor...", en: "Loading..." } },
      { selector: ".project-source-panel .project-download-kicker", text: { tr: "Kaynak Kod", en: "Source Code" } }
    ],
    attrs: [
      { selector: "#lightbox", attr: "aria-label", text: { tr: "Proje galeri görüntüleyici", en: "Project gallery viewer" } },
      { selector: "#lightboxClose", attr: "aria-label", text: { tr: "Galeri kapat", en: "Close gallery" } },
      { selector: "#lightboxPrev", attr: "aria-label", text: { tr: "Önceki görsel", en: "Previous image" } },
      { selector: "#lightboxNext", attr: "aria-label", text: { tr: "Sonraki görsel", en: "Next image" } }
    ]
  },
  pages: {
    home: {
      title: { tr: "Ömer Salih İkinci | Elektronik Projeleri", en: "Ömer Salih İkinci | Electronics Projects" },
      description: {
        tr: "Ömer Salih İkinci'nin elektronik, güç elektroniği, batarya ve 3D baskı odaklı proje notları.",
        en: "Electronics, power electronics, battery and 3D printing project notes by Ömer Salih İkinci."
      },
      items: [
        { selector: ".hero-subtitle", text: { tr: "Kişisel Blog", en: "Personal Blog" } },
        { selector: ".lead", text: { tr: "Burada elektronik, güç elektroniği, batarya sistemleri, PCB tasarımı ve 3D baskı üzerine geliştirdiğim projeleri not alıyorum. Yalnızca ortaya çıkan sonucu değil, deneme sürecini, karşılaştığım hataları, yaptığım ölçümleri ve öğrendiğim şeyleri de paylaşmaya çalışıyorum.", en: "Here I document the projects I build around electronics, power electronics, battery systems, PCB design and 3D printing. I try to share not only the final result, but also the testing process, the mistakes I run into, the measurements I take and the things I learn along the way." } },
        { selector: "#email-btn", text: { tr: "E-posta Gönder", en: "Send Email" } },
        { selector: "#projeler h2", text: { tr: "Projeler", en: "Projects" } },
        { selector: ".project-list > article:nth-of-type(1) .project-kicker", text: { tr: "Test Ekipmanları", en: "Test Equipment" } },
        { selector: ".project-list > article:nth-of-type(1) h3", text: { tr: "Elektronik Kör Yük", en: "Electronic Dummy Load" } },
        { selector: ".project-list > article:nth-of-type(1) p:not(.project-kicker)", text: { tr: "Prototip kör yük cihazının V1 versiyonunu geliştirdim. Kasa yerleşimi, PCB uygulaması, osiloskop ölçümleri ve test süreciyle cihazı daha düzenli, izlenebilir ve kullanılabilir hale getirdim.", en: "I developed the V1 version of my prototype dummy load. Through enclosure layout, PCB implementation, oscilloscope measurements and testing, I made the device more organized, traceable and usable." } },
        { selector: ".project-list > article:nth-of-type(1) .project-open-link", text: { tr: "Detay Sayfası", en: "Details" } },
        { selector: ".project-list > article:nth-of-type(2) .project-kicker", text: { tr: "Ölçüm Yazılımı", en: "Measurement Software" } },
        { selector: ".project-list > article:nth-of-type(2) p:not(.project-kicker)", text: { tr: "Osiloskoptan USB ya da ağ üzerinden sürekli ölçüm okuyan, kaydeden ve limit dışı durumları yakalayan açık kaynak uygulama. Uzun süren testleri ekran başında beklemeden takip etmek için geliştirdim.", en: "An open-source app that continuously reads measurements from an oscilloscope over USB or the network, logs them and catches out-of-limit events. I built it to follow long-running tests without sitting in front of the screen." } },
        { selector: ".project-list > article:nth-of-type(2) .project-open-link", text: { tr: "Detay Sayfası", en: "Details" } },
        { selector: ".project-list > article:nth-of-type(3) .project-kicker", text: { tr: "Güç Elektroniği", en: "Power Electronics" } },
        { selector: ".project-list > article:nth-of-type(3) p:not(.project-kicker)", text: { tr: "Fırçalı DC motor için geliştirdiğim, yön değişimini rölelerle yapan basit yapıda 20A motor sürücü prototipi.", en: "A simple 20A motor driver prototype for a brushed DC motor, using relays for direction change." } },
        { selector: ".project-list > article:nth-of-type(3) .project-open-link", text: { tr: "Detay Sayfası", en: "Details" } },
        { selector: ".project-list > article:nth-of-type(4) .project-kicker", text: { tr: "Batarya Sistemleri", en: "Battery Systems" } },
        { selector: ".project-list > article:nth-of-type(4) h3", text: { tr: "E-Bike Batarya", en: "E-Bike Battery" } },
        { selector: ".project-list > article:nth-of-type(4) p:not(.project-kicker)", text: { tr: "10S2P yapıda, 42V 5600mAh kapasitede, 18650 Aspilsan hücrelerle oluşturulan batarya paketi. 20A BMS ve hücre balanslama uygulandı.", en: "A 10S2P, 42V 5600mAh battery pack built with 18650 Aspilsan cells. A 20A BMS and cell balancing were implemented." } },
        { selector: ".project-list > article:nth-of-type(4) .project-open-link", text: { tr: "Detay Sayfası", en: "Details" } },
        { selector: ".project-list > article:nth-of-type(5) .project-kicker", text: { tr: "3D Print ve Modifikasyon", en: "3D Printing and Modification" } },
        { selector: ".project-list > article:nth-of-type(5) h3", text: { tr: "3D Baskı ve Modifiye RC Araba", en: "3D Printed and Modified RC Car" } },
        { selector: ".project-list > article:nth-of-type(5) p:not(.project-kicker)", text: { tr: "3D baskı, mekanik modifikasyon ve tek yönlü uçak ESC'si için hazırlanan röleli yön değiştirme devresiyle geliştirdiğim RC araba prototipi. Alıcı kontrollü servo ile mekanik fren sistemi de eklendi.", en: "An RC car prototype built with 3D printed parts, mechanical modifications and a relay-based direction change circuit for a one-way aircraft ESC. A receiver-controlled servo mechanical brake was also added." } },
        { selector: ".project-list > article:nth-of-type(5) .project-open-link", text: { tr: "Detay Sayfası", en: "Details" } },
        { selector: ".project-list > article:nth-of-type(6) .project-kicker", text: { tr: "Otomasyon", en: "Automation" } },
        { selector: ".project-list > article:nth-of-type(6) h3", text: { tr: "Otomatik 3D Yazıcı Kapatıcı", en: "Automatic 3D Printer Shutdown" } },
        { selector: ".project-list > article:nth-of-type(6) p:not(.project-kicker)", text: { tr: "MZ80 sensör ve Arduino Uno ile baskının bittiğini algılayıp 3D yazıcıyı röleler üzerinden otomatik kapatan basit kontrol devresi.", en: "A simple control circuit that uses an MZ80 sensor and an Arduino Uno to detect when a print has finished and automatically switch the 3D printer off through relays." } },
        { selector: ".project-list > article:nth-of-type(6) .project-open-link", text: { tr: "Detay Sayfası", en: "Details" } },
        { selector: "#yetenekler h2", text: { tr: "Yetenekler ve Araçlar", en: "Skills and Tools" } },
        { selector: ".skill-grid article:nth-of-type(1) h3", text: { tr: "Üretim ve Test", en: "Production and Testing" } },
        { selector: ".skill-grid article:nth-of-type(1) p", text: { tr: "THT/SMD lehimleme, devre testleri, hata ayıklama, kalite kontrol.", en: "THT/SMD soldering, circuit testing, debugging and quality control." } },
        { selector: ".skill-grid article:nth-of-type(2) h3", text: { tr: "Donanım", en: "Hardware" } },
        { selector: ".skill-grid article:nth-of-type(2) p", text: { tr: "Arduino, ESP32, STM32, batarya paketleme, ESC ve motor sürücü çalışmaları. RS232/RS485 pratik deneyim.", en: "Arduino, ESP32, STM32, battery pack assembly, ESC and motor driver work. Practical RS232/RS485 experience." } },
        { selector: ".skill-grid article:nth-of-type(3) h3", text: { tr: "Laboratuvar Araçları", en: "Lab Equipment" } },
        { selector: ".skill-grid article:nth-of-type(3) p", text: { tr: "Osiloskop, multimetre, LCR metre, güç kaynağı, elektronik kör yük, sıcak hava istasyonu.", en: "Oscilloscope, multimeter, LCR meter, power supply, electronic dummy load and hot air station." } },
        { selector: ".skill-grid article:nth-of-type(4) h3", text: { tr: "Yazılım", en: "Software" } },
        { selector: "#hakkimda h2", text: { tr: "Hakkımda", en: "About Me" } },
        { selector: "#hakkimda .about-card p:nth-of-type(1)", text: { tr: "Elektronik teknisyeniyim. Güç elektroniği, batarya sistemleri ve test ekipmanları üzerine projeler geliştiriyorum. Projelerimi genellikle uçtan uca kendim yürütüyorum: şema ve PCB tasarımı KiCad'de, kasa tasarımı Blender'da ve 3D yazıcıda, firmware STM32 ve Arduino üzerinde, doğrulama ise osiloskop ve ölçüm cihazlarıyla.", en: "I am an electronics technician. I build projects around power electronics, battery systems and test equipment, and I usually take them from start to finish myself: schematic and PCB design in KiCad, enclosure design in Blender and on the 3D printer, firmware on STM32 and Arduino, and verification with an oscilloscope and other measurement tools." } },
        { selector: "#hakkimda .about-card p:nth-of-type(2)", text: { tr: "Ölçüm işlerini kolaylaştırmak için ScopeRec gibi kendi yazılım araçlarımı da geliştiriyorum. Projelerimin kaynak dosyalarını GitHub'da, videolarını YouTube'da paylaşıyorum. Bir proje hakkında soru sormak ya da birlikte çalışmak için bana e-posta gönderebilirsiniz.", en: "I also write my own software tools, such as ScopeRec, to make measurement work easier. I share the source files of my projects on GitHub and their videos on YouTube. Feel free to email me if you have a question about a project or would like to work together." } },
        { selector: ".footer-links a:nth-of-type(1)", text: { tr: "E-posta", en: "Email" } },
        { selector: ".site-footer p", text: { tr: "Ömer Salih İKİNCİ - Elektronik projeleri ve notları", en: "Ömer Salih İKİNCİ - Electronics projects and notes" } }
      ],
      attrs: [
        { selector: ".project-video-embed", attr: "title", text: { tr: "Kör Yük Proje Videosu", en: "Dummy Load Project Video" } },
        { selector: ".footer-links", attr: "aria-label", text: { tr: "Bağlantılar", en: "Links" } },
        { selector: ".project-list > article:nth-of-type(1) .gallery", attr: "aria-label", text: { tr: "Elektronik kör yük görselleri", en: "Electronic dummy load images" } },
        { selector: 'img[src$="/v1-case-front-latest.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 yeni kasa ön görünüm", en: "Electronic dummy load V1 new enclosure front view" } },
        { selector: 'img[src$="/v1-scope-test-3.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 test görüntüsü", en: "Electronic dummy load V1 test view" } },
        { selector: 'img[src$="/v1-pcb-design-2.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB tasarım ekranı", en: "Electronic dummy load V1 PCB design view" } },
        { selector: 'img[src$="/v1-pcb-design-3.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB yerleşim ekranı", en: "Electronic dummy load V1 PCB layout view" } },
        { selector: 'img[src$="/scoperec-logo.png"]', attr: "alt", text: { tr: "ScopeRec logosu", en: "ScopeRec logo" } },
        { selector: 'img[src$="/esc-assembly-front.jpg"]', attr: "alt", text: { tr: "ESC montaj ön görünüm", en: "ESC assembly front view" } },
        { selector: 'img[src$="/ebike-bms-layout.jpg"]', attr: "alt", text: { tr: "E-Bike batarya kaplanmış paket görünümü", en: "E-bike battery wrapped pack view" } },
        { selector: 'img[src$="/rc-car-body-front.jpg"]', attr: "alt", text: { tr: "RC car ön görünüm", en: "RC car front view" } }
      ]
    },
    "electronic-dummy-load": {
      title: { tr: "Elektronik Kör Yük V1 | Proje Detayı", en: "Electronic Dummy Load V1 | Project Details" },
      description: {
        tr: "Elektronik kör yük V1 geliştirme süreci, PCB, kasa ve osiloskop ölçüm görselleri.",
        en: "Electronic dummy load V1 development process with PCB, enclosure and oscilloscope measurement visuals."
      },
      items: [
        { selector: "h1", text: { tr: "Elektronik Kör Yük V1", en: "Electronic Dummy Load V1" } },
        { selector: ".lead", text: { tr: "Var olan elektronik kör yük prototip cihazının V1 versiyonunu geliştirdim. Bu çalışma kapsamında kasa yerleşimi, PCB uygulaması, test bağlantıları ve osiloskopla sinyal takibi üzerinde iyileştirmeler yaptım.", en: "I developed the V1 version of my existing electronic dummy load prototype. In this version I improved the enclosure layout, PCB implementation, test connections and oscilloscope-based signal checks." } },
        { selector: ".project-download-panel:not(.project-source-panel) .project-download-kicker", text: { tr: "Şematik", en: "Schematic" } },
        { selector: ".project-download-panel:not(.project-source-panel) .project-download-title", text: { tr: "Şematik PDF", en: "Schematic PDF" } },
        { selector: ".project-download-panel:not(.project-source-panel) .project-download-note", text: { tr: "Tıklayınca PDF dosyası indirilir.", en: "Click to download the PDF file." } },
        { selector: ".project-source-panel .project-download-title", text: { tr: "GitHub'da ELV1", en: "ELV1 on GitHub" } },
        { selector: ".project-source-panel .project-download-note", text: { tr: "STM32 firmware, KiCad şema ve PCB dosyaları.", en: "STM32 firmware, KiCad schematic and PCB files." } },
        { selector: ".project-detail-text h2", text: { tr: "Geliştirme Süreci", en: "Development Process" } },
        { selector: ".project-detail-text p:nth-of-type(1)", text: { tr: "Elektronik kör yük cihazının ilk stabil versiyonu olan V1'i tamamladım.", en: "I completed V1, the first stable version of the electronic dummy load device." } },
        { selector: ".project-detail-text p:nth-of-type(2)", text: { tr: "Bu versiyondan önce bir prototip cihaz ürettim. Prototip üzerinde testler gerçekleştirdim, karşılaştığım problemleri not aldım ve V1 tasarımına bu hataları düzeltecek şekilde başladım.", en: "Before this version, I built a prototype device. I tested it, noted the problems I encountered and started the V1 design with the goal of fixing those issues." } },
        { selector: ".project-detail-text p:nth-of-type(3)", text: { tr: "Projenin şema ve PCB tasarımını KiCad üzerinde hazırladım. Komponent yerleşimi, güç ve kontrol katlarının ayrılması, test noktaları ve rework yapılabilirlik gibi detayları PCB tasarım sürecinde dikkate aldım.", en: "I prepared the schematic and PCB design in KiCad. During PCB design, I paid attention to component placement, separation of power and control sections, test points and rework accessibility." } },
        { selector: ".project-detail-text p:nth-of-type(4)", text: { tr: "Cihazın kasasını ise Blender üzerinde modelledim ve 3D yazıcıda bastım. Kasa tasarımında LCD ekran, fan, güç girişi, banana soketler, XT60 soket, butonlar ve bağlantı noktalarının yerleşimini dikkate alarak elektronik tasarımla uyumlu bir mekanik yapı oluşturmaya çalıştım.", en: "I modeled the enclosure in Blender and printed it on a 3D printer. In the enclosure design, I considered the LCD, fan, power input, banana sockets, XT60 connector, buttons and connection points to create a mechanical structure compatible with the electronics." } },
        { selector: ".project-detail-text p:nth-of-type(5)", text: { tr: "Mikrodenetleyici tarafında ATmega328P yerine daha uygun maliyetli, stabil, güçlü ve hızlı bir seçenek olan STM32G030F6P6TR kullandım.", en: "On the microcontroller side, I used the STM32G030F6P6TR instead of the ATmega328P because it was a more cost-effective, stable, capable and fast option." } },
        { selector: ".project-detail-text p:nth-of-type(6)", text: { tr: "Prototip cihazda kullandığım yarı analog, yarı dijital çalışma mantığını V1 cihazımda da korudum. Analog kontrol yapısının çalışma karakterini stabil bulduğum için bu yaklaşımı kullanmaya devam ettim.", en: "I kept the semi-analog, semi-digital operating approach from the prototype in the V1 device. Since I found the analog control behavior stable, I continued with that approach." } },
        { selector: ".project-detail-text p:nth-of-type(7)", text: { tr: "Güç katında tek MOSFET yerine, lineer kullanımda daha iyi SOA değerlerine sahip 4 adet IRFP260N MOSFET tercih ettim. Bu MOSFET'leri lineer bölgede sürebilmek için prototip cihazda da kullandığım LM358 op-amp yapısını, her MOSFET için ayrı bir op-amp olacak şekilde tasarladım.", en: "In the power stage, I chose four IRFP260N MOSFETs instead of a single MOSFET because they offer better SOA values for linear operation. To drive them in the linear region, I designed the LM358 op-amp structure I used in the prototype with one op-amp per MOSFET." } },
        { selector: ".project-detail-text p:nth-of-type(8)", text: { tr: "MOSFET'lerin shunt dirençleri üzerindeki gerilimi doğrudan STM32 ADC pinleriyle okumak yerine, 16-bit çözünürlük sağlayan ADS1115 harici ADC ile ölçtüm. Böylece anlık akım ölçümlerinde daha yüksek çözünürlük elde etmeyi hedefledim.", en: "Instead of reading the voltage across the MOSFET shunt resistors directly with the STM32 ADC pins, I measured it with an ADS1115 external ADC that provides 16-bit resolution. This was intended to improve instant current measurement resolution." } },
        { selector: ".project-detail-text p:nth-of-type(9)", text: { tr: "Güç, kontrol ve ölçüm katlarının ihtiyaç duyduğu farklı besleme seviyeleri için kart üzerinde birden fazla regülatör yapısı kullandım; regülatör çevresindeki filtreleme elemanlarını datasheet önerilerini dikkate alarak yerleştirdim.", en: "I used multiple regulator sections on the board for the different supply levels required by the power, control and measurement stages, placing the filtering components around the regulators according to datasheet recommendations." } },
        { selector: ".project-detail-text p:nth-of-type(10)", text: { tr: "Elektriksel gürültüyü azaltmak için güç katı ile kontrol katı arasında fiziksel boşluk bıraktım. Osiloskop ölçümlerinde anahtarlamalı regülatörlerden çıkan sinyallerin doğru ve ideal seviyelerde olduğunu doğruladım.", en: "To reduce electrical noise, I left physical spacing between the power stage and the control stage. With oscilloscope measurements, I verified that the signals from the switching regulators were at correct and suitable levels." } },
        { selector: ".project-detail-text p:nth-of-type(11)", text: { tr: "LCD ekran tarafında da küçük bir rework ihtiyacı oluştu. Ekran üzerindeki I2C modülü 5V pull-up dirençleriyle çalışıyordu; ancak kullandığım STM32 mikrodenetleyici 3.3V lojik seviyesinde çalıştığı için bu yapı doğrudan uyumlu değildi. Bu nedenle I2C modülü üzerindeki 5V pull-up dirençlerini tespit edip söktüm. Ardından ekrana ek bir bağlantı kablosu çekerek I2C hattının 3.3V pull-up ile çalışmasını sağlayacak şekilde rework uyguladım.", en: "The LCD also required a small rework. The I2C module on the display used 5V pull-up resistors, but the STM32 microcontroller operates at 3.3V logic level, so the setup was not directly compatible. I identified and removed the 5V pull-up resistors on the I2C module, then added an extra wire to the display so the I2C line could work with a 3.3V pull-up." } },
        { selector: ".project-detail-text p:nth-of-type(12)", text: { tr: "Bunların dışında cihazın güvenilir çalışması için küçük ama önemli birçok yardımcı devre ve yapı da tasarıma dahil edildi.", en: "In addition to these, I included several small but important auxiliary circuits and structures to support reliable operation." } },
        { selector: ".project-detail-text p:nth-of-type(13)", text: { tr: "İlk kart olduğu için rework işlemlerini daha kolay yapabilmek adına pasif komponentlerde ağırlıklı olarak 0805 kılıf boyutunu tercih ettim. Sonraki stabil revizyonlarda 0603 ve daha küçük kılıf boyutları kullanmayı düşünüyorum.", en: "Since this was the first board, I mostly chose 0805 passive components to make rework easier. For later stable revisions, I plan to use 0603 and smaller packages." } },
        { selector: ".project-detail-text p:nth-of-type(14)", text: { tr: "Elbette süreç tamamen sorunsuz ilerlemedi. Prototip cihazda bulunmayan ters polarite korumasını V1'e eklemek istedim. İlk tasarımda tek P-Channel MOSFET ile ters polarite koruma devresi kurdum ve test ettim. Ancak gözden kaçırdığım bir durum vardı: Tek P-Channel MOSFET bazı senaryolar için yeterli olsa da içeriden gelen ters akımı engelleyemiyordu. IRFP260N MOSFET'ler kapalı olsa bile ters akım body diyot üzerinden geçerek girişe bağlı güç kaynağını kısa devre durumuna düşürüyordu.", en: "Of course, the process was not completely smooth. I wanted to add reverse polarity protection to V1, which the prototype did not have. In the first design, I built and tested a reverse polarity protection circuit with a single P-Channel MOSFET. However, I had missed one scenario: although a single P-Channel MOSFET can be enough in some cases, it could not block reverse current coming from inside the device. Even when the IRFP260N MOSFETs were off, reverse current could pass through the body diodes and put the connected power supply into a short-circuit condition." } },
        { selector: ".project-detail-text p:nth-of-type(15)", text: { tr: "Bu problemi çözmek için güç giriş bloğunu Back-to-Back P-Channel MOSFET yapısına geçirmek üzere PCB üzerinde rework işlemi gerçekleştirdim. Ön paneldeki banana soketleri korumalı giriş için kullandım ve bu giriş 8-30V aralığını destekleyecek şekilde tasarlandı. Hemen sağ tarafındaki XT60 soket ise korumasız giriş olarak çalışıyor ve 0-30V giriş aralığını destekliyor.", en: "To solve this problem, I reworked the PCB to convert the power input block to a back-to-back P-Channel MOSFET structure. I used the banana sockets on the front panel as the protected input, designed to support an 8-30V range. The XT60 connector on the right works as the unprotected input and supports a 0-30V input range." } },
        { selector: ".project-detail-text p:nth-of-type(16)", text: { tr: "Rework sonrasında korumalı güç girişi 8V ve altındaki gerilimlerde koruma MOSFET'lerini yarı açık bölgede bıraktığı için ciddi ısınmaya sebep oldu. Bu nedenle sonraki PCB revizyonunda güç giriş bloğunu ideal diyot kontrolcüsü ve düşük RDS(on) değerine sahip iki adet N-Channel Back-to-Back MOSFET yapısına göre yeniden tasarlamayı planlıyorum.", en: "After the rework, the protected power input caused significant heating at 8V and below because it left the protection MOSFETs partially on. For the next PCB revision, I plan to redesign the power input block using an ideal diode controller and two low-RDS(on) N-Channel MOSFETs in a back-to-back structure." } },
        { selector: ".project-detail-text p:nth-of-type(17)", text: { tr: "Ayrıca iki adet P-Channel Back-to-Back MOSFET yapısı nedeniyle hedeflediğim 200W test gücünde koruma MOSFET'leri tehlikeli seviyede ısındı. Bu yüzden cihazı güvenli çalışma için 150W güç ile sınırlandırdım. Cihaz, 30V ve 10A aralığındaki akım ve voltaj değerlerini destekleyebilmektedir.", en: "Also, because of the two P-Channel back-to-back MOSFETs, the protection MOSFETs heated to unsafe levels at my target 200W test power. For safe operation, I limited the device to 150W. The device can support voltage and current values up to 30V and 10A within this limit." } },
        { selector: ".project-detail-text p:nth-of-type(18)", text: { tr: "Yazılım tarafında ise yapay zekadan destek alarak RST tuşu ile istenildiği zaman yük çekimini açıp kapatma, aşırı akım uyarısı, ters polarite bildirimi, sıcaklık takibi ve fan kontrolü gibi kontrol, koruma ve izleme fonksiyonlarını geliştirdim.", en: "On the software side, with AI assistance, I developed control, protection and monitoring functions such as toggling load draw with the RST button, overcurrent warning, reverse polarity notification, temperature tracking and fan control." } },
        { selector: ".project-detail-text p:nth-of-type(19)", text: { tr: "V2 revizyonunda cihazı daha farklı ve işlevsel özelliklerle geliştirmeyi, aynı zamanda daha yüksek güç kapasitesine sahip bir yapı tasarlamayı hedefliyorum.", en: "For the V2 revision, I aim to improve the device with more functional features and design a structure with higher power capacity." } },
        { selector: ".project-detail-text p:nth-of-type(20)", text: { tr: "Sonuç olarak bu proje benim için güç elektroniği, ölçüm, PCB tasarımı, mekanik tasarım, rework ve hata analizi konularında ciddi şekilde öğretici ve tecrübe kazandıran bir çalışma oldu.", en: "Overall, this project was a very educational and experience-building work for me in power electronics, measurement, PCB design, mechanical design, rework and fault analysis." } },
        { selector: "main > section:nth-of-type(2) h2", text: { tr: "V1 Fotoğrafları", en: "V1 Photos" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(2) h3", text: { tr: "V1 Osiloskop Görüntüleri", en: "V1 Oscilloscope Images" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(3) h3", text: { tr: "V1 Test Fotoğrafları", en: "V1 Test Photos" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(4) h3", text: { tr: "V1 Kasa", en: "V1 Enclosure" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(5) h3", text: { tr: "Prototip Cihaz", en: "Prototype Device" } }
      ],
      attrs: [
        { selector: ".project-video-embed", attr: "title", text: { tr: "Kör Yük Proje Videosu", en: "Dummy Load Project Video" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(1) .gallery", attr: "aria-label", text: { tr: "Elektronik kör yük V1 PCB fotoğrafları", en: "Electronic dummy load V1 PCB photos" } },
        { selector: 'img[src$="/v1-pcb-top-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB üst yüzey montajı", en: "Electronic dummy load V1 PCB top surface assembly" } },
        { selector: 'img[src$="/v1-pcb-bottom-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB alt yüzey montajı", en: "Electronic dummy load V1 PCB bottom surface assembly" } },
        { selector: 'img[src$="/v1-pcb-assembly-3.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB montajı üçüncü görünüm", en: "Electronic dummy load V1 PCB assembly third view" } },
        { selector: 'img[src$="/v1-pcb-test-1-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB test bağlantısı birinci görünüm", en: "Electronic dummy load V1 PCB test wiring first view" } },
        { selector: 'img[src$="/v1-pcb-test-2-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB test bağlantısı ikinci görünüm", en: "Electronic dummy load V1 PCB test wiring second view" } },
        { selector: 'img[src$="/v1-pcb-design-1.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB tasarım ekranı birinci görünüm", en: "Electronic dummy load V1 PCB design view 1" } },
        { selector: 'img[src$="/v1-pcb-design-2.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB tasarım ekranı ikinci görünüm", en: "Electronic dummy load V1 PCB design view 2" } },
        { selector: 'img[src$="/v1-pcb-design-3.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB tasarım ekranı üçüncü görünüm", en: "Electronic dummy load V1 PCB design view 3" } },
        { selector: 'img[src$="/v1-pcb-design-4.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 PCB tasarım ekranı dördüncü görünüm", en: "Electronic dummy load V1 PCB design view 4" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(2) .gallery", attr: "aria-label", text: { tr: "Elektronik kör yük V1 osiloskop görüntüleri", en: "Electronic dummy load V1 oscilloscope images" } },
        { selector: 'img[src$="/v1-scope-i2c.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 I2C osiloskop ölçümü", en: "Electronic dummy load V1 I2C oscilloscope measurement" } },
        { selector: 'img[src$="/v1-regulator-before-coil.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 regülatör bobin öncesi ölçüm", en: "Electronic dummy load V1 regulator measurement before inductor" } },
        { selector: 'img[src$="/v1-regulator-output.png"]', attr: "alt", text: { tr: "Elektronik kör yük V1 regülatör çıkışı ölçüm", en: "Electronic dummy load V1 regulator output measurement" } },
        { selector: 'img[src$="/v1-scope-test-1.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 osiloskop test düzeneği birinci görünüm", en: "Electronic dummy load V1 oscilloscope test setup first view" } },
        { selector: 'img[src$="/v1-scope-test-2.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 osiloskop test düzeneği ikinci görünüm", en: "Electronic dummy load V1 oscilloscope test setup second view" } },
        { selector: 'img[src$="/v1-scope-test-3.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 osiloskop test düzeneği üçüncü görünüm", en: "Electronic dummy load V1 oscilloscope test setup third view" } },
        { selector: 'img[src$="/v1-scope-test-4.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 osiloskop test düzeneği dördüncü görünüm", en: "Electronic dummy load V1 oscilloscope test setup fourth view" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(3) .gallery", attr: "aria-label", text: { tr: "Elektronik kör yük V1 test fotoğrafları", en: "Electronic dummy load V1 test photos" } },
        { selector: 'img[src$="/v1-test-initial-1.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 ilk test görünümü", en: "Electronic dummy load V1 first test view" } },
        { selector: 'img[src$="/v1-test-initial-2.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 ikinci test görünümü", en: "Electronic dummy load V1 second test view" } },
        { selector: 'img[src$="/v1-test-150w-load.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 150W yük testi", en: "Electronic dummy load V1 150W load test" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(4) .gallery", attr: "aria-label", text: { tr: "Elektronik kör yük V1 kasa fotoğrafları", en: "Electronic dummy load V1 enclosure photos" } },
        { selector: 'img[src$="/v1-case-front-latest.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 yeni kasa ön görünüm", en: "Electronic dummy load V1 new enclosure front view" } },
        { selector: 'img[src$="/v1-case-top-new-upright-cw.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 yeni kasa üst görünüm", en: "Electronic dummy load V1 new enclosure top view" } },
        { selector: 'img[src$="/v1-case-side-new.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 yeni kasa yan görünüm", en: "Electronic dummy load V1 new enclosure side view" } },
        { selector: 'img[src$="/v1-case-rear-new-upright-cw.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 yeni kasa arka görünüm", en: "Electronic dummy load V1 new enclosure rear view" } },
        { selector: 'img[src$="/v1-case-angle.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 kasa açılı görünüm", en: "Electronic dummy load V1 enclosure angled view" } },
        { selector: 'img[src$="/v1-case-side.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 kasa yan görünüm", en: "Electronic dummy load V1 enclosure side view" } },
        { selector: 'img[src$="/v1-case-top.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 kasa üst görünüm", en: "Electronic dummy load V1 enclosure top view" } },
        { selector: 'img[src$="/v1-case-rear.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 kasa arka görünüm", en: "Electronic dummy load V1 enclosure rear view" } },
        { selector: 'img[src$="/v1-case-internal-1-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 iç yerleşim birinci görünüm", en: "Electronic dummy load V1 internal layout first view" } },
        { selector: 'img[src$="/v1-case-internal-2-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 iç yerleşim ikinci görünüm", en: "Electronic dummy load V1 internal layout second view" } },
        { selector: 'img[src$="/v1-case-internal-3-landscape.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük V1 iç yerleşim üçüncü görünüm", en: "Electronic dummy load V1 internal layout third view" } },
        { selector: ".project-gallery-section .gallery-group:nth-of-type(5) .gallery", attr: "aria-label", text: { tr: "Elektronik kör yük prototip cihaz fotoğrafları", en: "Electronic dummy load prototype device photos" } },
        { selector: 'img[src$="/prototype-v1-side-by-side.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük prototip ve V1 cihaz yan yana", en: "Electronic dummy load prototype and V1 device side by side" } },
        { selector: 'img[src$="/prototype-device-1.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük prototip cihaz birinci görünüm", en: "Electronic dummy load prototype device first view" } },
        { selector: 'img[src$="/prototype-device-2.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük prototip cihaz ikinci görünüm", en: "Electronic dummy load prototype device second view" } },
        { selector: 'img[src$="/prototype-device-3-upright-cw.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük prototip cihaz üçüncü görünüm", en: "Electronic dummy load prototype device third view" } },
        { selector: 'img[src$="/prototype-extra-1.jpg"]', attr: "alt", text: { tr: "Elektronik kör yük prototip cihaz ek görünüm", en: "Electronic dummy load prototype device extra view" } },
        { selector: 'img[src$="/prototype-extra-2.png"]', attr: "alt", text: { tr: "Elektronik kör yük prototip cihaz ek ekran görüntüsü", en: "Electronic dummy load prototype device extra screenshot" } }
      ]
    },
    "esc-20a": {
      title: { tr: "ESC 20A | Proje Detayı", en: "ESC 20A | Project Details" },
      description: { tr: "ESC 20A proje detayı.", en: "ESC 20A project details." },
      items: [
        { selector: ".lead", text: { tr: "Basit yapıda, fırçalı DC motor kontrolü için geliştirdiğim 20A ESC benzeri motor sürücü prototipi.", en: "A simple 20A ESC-like motor driver prototype I developed for brushed DC motor control." } },
        { selector: ".project-detail-text h2", text: { tr: "Proje Özeti", en: "Project Summary" } },
        { selector: ".project-detail-text p:nth-of-type(1)", text: { tr: "Bu projede olabildiğince basit yapıya sahip, fırçalı DC motor için kullanılabilecek 20A seviyesinde bir motor sürücü prototipi geliştirdim.", en: "In this project, I developed a simple 20A-level motor driver prototype that can be used with a brushed DC motor." } },
        { selector: ".project-detail-text p:nth-of-type(2)", text: { tr: "Çalışma mantığı bilinçli olarak oldukça temel tutuldu. Motor hız kontrolü MOSFET anahtarlama yapısı üzerinden sağlanırken, motorun yön değişimi faz değiştirici röleler ile gerçekleştirildi.", en: "The operating logic was intentionally kept very basic. Motor speed control is handled through MOSFET switching, while direction change is done with phase-switching relays." } },
        { selector: ".project-detail-text p:nth-of-type(3)", text: { tr: "Bu çalışma bana motor sürücü devrelerinde güç katı yerleşimi, MOSFET kullanımı, röle ile yön değiştirme mantığı ve basit kontrol devrelerinin sınırları hakkında pratik deneyim kazandırdı.", en: "This work gave me practical experience in power-stage layout, MOSFET usage, relay-based direction change and the limits of simple control circuits in motor driver designs." } },
        { selector: "main > section h2", text: { tr: "Fotoğraflar", en: "Photos" } }
      ],
      attrs: [
        { selector: ".gallery", attr: "aria-label", text: { tr: "ESC 20A fotoğrafları", en: "ESC 20A photos" } },
        { selector: 'img[src$="/esc-assembly-front.jpg"]', attr: "alt", text: { tr: "ESC montaj ön görünüm", en: "ESC assembly front view" } },
        { selector: 'img[src$="/esc-assembly-back.jpg"]', attr: "alt", text: { tr: "ESC montaj arka görünüm", en: "ESC assembly rear view" } },
        { selector: 'img[src$="/esc-pcb-top.png"]', attr: "alt", text: { tr: "ESC PCB üst katman", en: "ESC PCB top layer" } },
        { selector: 'img[src$="/esc-pcb-bottom.png"]', attr: "alt", text: { tr: "ESC PCB alt katman", en: "ESC PCB bottom layer" } }
      ]
    },
    "e-bike-battery": {
      title: { tr: "E-Bike Batarya | Proje Detayı", en: "E-Bike Battery | Project Details" },
      description: { tr: "E-Bike batarya proje detayı.", en: "E-bike battery project details." },
      items: [
        { selector: "h1", text: { tr: "E-Bike Batarya", en: "E-Bike Battery" } },
        { selector: ".lead", text: { tr: "Aspilsan 18650 hücrelerle hazırladığım 10S2P yapıda e-bike batarya paketi.", en: "A 10S2P e-bike battery pack I built using Aspilsan 18650 cells." } },
        { selector: ".project-detail-text h2", text: { tr: "Proje Özeti", en: "Project Summary" } },
        { selector: ".project-detail-text p:nth-of-type(1)", text: { tr: "Bu projede Aspilsan 18650 hücreler kullanarak 10S2P yapıda bir e-bike batarya paketi hazırladım.", en: "In this project, I built a 10S2P e-bike battery pack using Aspilsan 18650 cells." } },
        { selector: ".project-detail-text p:nth-of-type(2)", text: { tr: "Batarya paketinde hücre dizilimi, seri-paralel bağlantı yapısı, 20A BMS entegrasyonu ve paketleme adımları üzerinde çalıştım.", en: "I worked on cell layout, series-parallel connection structure, 20A BMS integration and packaging steps." } },
        { selector: ".project-detail-text p:nth-of-type(3)", text: { tr: "Bu çalışma sayesinde batarya paketleme, BMS bağlantısı, hücre balanslama ve güvenli montaj konularında pratik deneyim kazandım.", en: "This work gave me practical experience in battery pack assembly, BMS wiring, cell balancing and safe assembly practices." } },
        { selector: "main > section h2", text: { tr: "Fotoğraflar", en: "Photos" } }
      ],
      attrs: [
        { selector: ".gallery", attr: "aria-label", text: { tr: "E-Bike batarya fotoğrafları", en: "E-bike battery photos" } },
        { selector: 'img[src$="/ebike-pack-top.jpg"]', attr: "alt", text: { tr: "E-Bike batarya üst görünüm", en: "E-bike battery top view" } },
        { selector: 'img[src$="/ebike-pack-side.jpg"]', attr: "alt", text: { tr: "E-Bike batarya yan görünüm", en: "E-bike battery side view" } },
        { selector: 'img[src$="/ebike-cell-layout.jpg"]', attr: "alt", text: { tr: "Batarya hücre düzeni", en: "Battery cell layout" } },
        { selector: 'img[src$="/ebike-weld-closeup.jpg"]', attr: "alt", text: { tr: "Batarya kaynak detayı", en: "Battery spot-weld close-up" } },
        { selector: 'img[src$="/ebike-bms-layout.jpg"]', attr: "alt", text: { tr: "Batarya BMS yerleşimi", en: "Battery BMS layout" } }
      ]
    },
    "rc-car": {
      title: { tr: "3D Baskı ve Modifiye RC Araba | Proje Detayı", en: "3D Printed and Modified RC Car | Project Details" },
      description: { tr: "3D baskı ve modifiye RC araba proje detayı.", en: "3D printed and modified RC car project details." },
      items: [
        { selector: "h1", text: { tr: "3D Baskı ve Modifiye RC Araba", en: "3D Printed and Modified RC Car" } },
        { selector: ".lead", text: { tr: "3D baskı parçalar, mekanik modifikasyonlar ve elektronik yön değiştirme devresiyle geliştirdiğim RC araba prototipi.", en: "An RC car prototype I built with 3D printed parts, mechanical modifications and an electronic direction-change circuit." } },
        { selector: ".project-detail-text h2", text: { tr: "Proje Özeti", en: "Project Summary" } },
        { selector: ".project-detail-text p:nth-of-type(1)", text: { tr: "Bu projede 3D baskı parçalar ve mekanik modifikasyonlar kullanarak bir RC araba prototipi geliştirdim.", en: "In this project, I developed an RC car prototype using 3D printed parts and mechanical modifications." } },
        { selector: ".project-detail-text p:nth-of-type(2)", text: { tr: "Şasi, gövde ve elektronik yerleşim üzerinde çalışarak mekanik yapı ile elektronik sistemin birlikte nasıl konumlandırılması gerektiğini deneyimledim.", en: "By working on the chassis, body and electronics layout, I gained experience in positioning the mechanical structure and electronics together." } },
        { selector: ".project-detail-text p:nth-of-type(3)", text: { tr: "RC araçta kullandığım ESC tek yönlü bir uçak motoru ESC'siydi. Aracın geri gidebilmesi için transistör ve rölelerle faz değiştirici bir yapı hazırladım. Bu yapıyı alıcı üzerinden kontrol edilebilir hale getirerek kumanda üzerindeki bir tuşa atadım ve ileri/geri kontrolünü kumanda üzerinden sağlayabildim.", en: "The ESC I used in the RC car was a one-way aircraft motor ESC. To make the car move backward, I built a phase-changing structure with transistors and relays. I made it controllable through the receiver, assigned it to a button on the controller and enabled forward/reverse control from the remote." } },
        { selector: ".project-detail-text p:nth-of-type(4)", text: { tr: "Aracın arka kısmına alıcı ile kontrol edilen büyük bir servo ekledim. Servo koluna kauçuk benzeri sürtünme sağlayan bir parça yerleştirerek, kol aşağı indiğinde arka aksa temas etmesini sağladım. Bu yapı sayesinde kumanda üzerinden ani durumlarda mekanik frenleme yapılabilir hale geldi.", en: "I added a large receiver-controlled servo to the rear of the car. I attached a rubber-like friction part to the servo arm so it contacts the rear axle when the arm moves down. This made it possible to apply mechanical braking from the remote in sudden situations." } },
        { selector: ".project-detail-text p:nth-of-type(5)", text: { tr: "Proje sürecinde 3D baskı toleransları, montaj kolaylığı, elektronik bileşen yerleşimi, kumanda kontrollü yön değiştirme ve mekanik fren sistemi gibi konulara odaklandım. Bu çalışma bana mekanik tasarım, 3D baskı ve elektronik entegrasyonu konusunda pratik deneyim kazandırdı.", en: "During the project, I focused on 3D printing tolerances, ease of assembly, electronic component placement, remote-controlled direction change and a mechanical braking system. This work gave me practical experience in mechanical design, 3D printing and electronics integration." } },
        { selector: "main > section:nth-of-type(1) h2", text: { tr: "Fotoğraflar", en: "Photos" } }
      ],
      attrs: [
        { selector: ".project-video-embed", attr: "title", text: { tr: "RC Car Sürüş Videosu", en: "RC Car Driving Video" } },
        { selector: ".gallery", attr: "aria-label", text: { tr: "RC Car fotoğrafları", en: "RC car photos" } },
        { selector: 'img[src$="/rc-car-body-front.jpg"]', attr: "alt", text: { tr: "RC car ön görünüm", en: "RC car front view" } },
        { selector: 'img[src$="/rc-car-body-side.jpg"]', attr: "alt", text: { tr: "RC car yan görünüm", en: "RC car side view" } },
        { selector: 'img[src$="/rc-car-body-top.jpg"]', attr: "alt", text: { tr: "RC car üst görünüm", en: "RC car top view" } },
        { selector: 'img[src$="/rc-car-electronics.jpg"]', attr: "alt", text: { tr: "RC car elektronik yerleşim", en: "RC car electronics layout" } }
      ]
    },
    "auto-printer-shutdown": {
      title: { tr: "Otomatik 3D Yazıcı Kapatıcı | Proje Detayı", en: "Automatic 3D Printer Shutdown | Project Details" },
      description: { tr: "Otomatik 3D yazıcı kapatıcı proje detayı.", en: "Automatic 3D printer shutdown project details." },
      items: [
        { selector: "h1", text: { tr: "Otomatik 3D Yazıcı Kapatıcı", en: "Automatic 3D Printer Shutdown" } },
        { selector: ".project-source-panel .project-download-title", text: { tr: "GitHub'da proje kodu", en: "Project code on GitHub" } },
        { selector: ".project-source-panel .project-download-note", text: { tr: "Arduino kaynak kodu.", en: "Arduino source code." } },
        { selector: ".lead", text: { tr: "3D yazıcı baskısı tamamlandığında sistemi otomatik kapatmak için geliştirdiğim basit kontrol devresi.", en: "A simple control circuit I developed to automatically shut down the system when a 3D printer job is completed." } },
        { selector: ".project-detail-text h2", text: { tr: "Proje Özeti", en: "Project Summary" } },
        { selector: ".project-detail-text p:nth-of-type(1)", text: { tr: "Bu projede 3D yazıcı baskısı tamamlandığında sistemi otomatik olarak kapatmak için basit bir kontrol devresi geliştirdim.", en: "In this project, I developed a simple control circuit to automatically turn off the system when a 3D print is completed." } },
        { selector: ".project-detail-text p:nth-of-type(2)", text: { tr: "MZ80 sensör ve Arduino Uno kullanarak baskı bitiş durumunu algılayan, ardından yazıcıyı güvenli şekilde kapatmayı hedefleyen bir sistem oluşturdum.", en: "Using an MZ80 sensor and Arduino Uno, I created a system that detects the end of a print and then aims to shut down the printer safely." } },
        { selector: ".project-detail-text p:nth-of-type(3)", text: { tr: "Proje küçük ölçekli olsa da sensör okuma, röle/kontrol mantığı ve otomasyon fikrini pratik olarak uygulamamı sağladı.", en: "Although it was a small-scale project, it let me practically apply sensor reading, relay/control logic and the idea of automation." } }
      ]
    },
    scoperec: {
      title: { tr: "ScopeRec | Proje Detayı", en: "ScopeRec | Project Details" },
      description: {
        tr: "ScopeRec: osiloskoptan USB ya da ağ üzerinden sürekli ölçüm okuyan, kaydeden ve limit kontrolü yapan açık kaynak uygulama.",
        en: "ScopeRec: an open-source app that continuously reads, logs and limit-checks oscilloscope measurements over USB or the network."
      },
      items: [
        { selector: ".lead", text: { tr: "Osiloskoptan USB ya da ağ üzerinden sürekli ölçüm okuyan, bu ölçümleri kaydeden ve limit dışı durumları yakalayan açık kaynak ölçüm ve kayıt uygulaması.", en: "An open-source measurement and logging app that continuously reads measurements from an oscilloscope over USB or the network, records them and catches out-of-limit events." } },
        { selector: ".project-source-panel .project-download-title", text: { tr: "GitHub'da ScopeRec", en: "ScopeRec on GitHub" } },
        { selector: ".project-source-panel .project-download-note", text: { tr: "Kaynak kod, Windows paketleri ve kullanım kılavuzu.", en: "Source code, Windows packages and user guide." } },
        { selector: "main > article.project-detail-text h2", text: { tr: "Proje Özeti", en: "Project Summary" } },
        { selector: "main > article.project-detail-text p:nth-of-type(1)", text: { tr: "Uzun süren testlerde osiloskop ekranındaki değerleri sürekli takip etmek ve kaydetmek için ScopeRec'i geliştirdim. Uygulama, osiloskoptan seçilen kanal ve ölçümleri (RMS, ortalama, tepe-tepe, frekans, periyot vb.) düzenli aralıklarla okuyup canlı grafikte gösteriyor ve CSV dosyasına kaydediyor.", en: "I built ScopeRec to continuously track and record the values on the oscilloscope screen during long tests. The app reads the selected channels and measurements (RMS, mean, peak-to-peak, frequency, period and more) from the oscilloscope at regular intervals, shows them on a live chart and saves them to a CSV file." } },
        { selector: "main > article.project-detail-text p:nth-of-type(2)", html: { tr: "Osiloskopla WinUSB sürücüsü üzerinden doğrudan konuşuyor; NI-VISA ya da USBTMC sürücüsü kurmak gerekmiyor. Bağlantı USB ya da ağ (ham SCPI soketi) üzerinden kurulabiliyor. Komut seti, cihazın kimliğinden (<code>*IDN?</code>) otomatik seçiliyor.", en: "It talks to the oscilloscope directly through the WinUSB driver, so there is no need to install NI-VISA or a USBTMC driver. It can connect over USB or the network (raw SCPI socket), and the command set is selected automatically from the instrument identity (<code>*IDN?</code>)." } },
        { selector: "main > article.project-detail-text p:nth-of-type(3)", text: { tr: "Ölçülen değer belirlenen alt/üst limitin dışına çıktığında uygulama uyarı veriyor ve olayı saati ve süresiyle birlikte kayda geçiriyor. Böylece saatler, hatta günler süren yük ve dayanıklılık testlerinde ekran başında beklemeden sorunlu anları sonradan bulabiliyorum.", en: "When a value goes outside the set lower/upper limit, the app raises a warning and records the event with its time and duration. That way I can find the problem moments afterwards in load and endurance tests that run for hours or even days, without having to sit in front of the screen." } },
        { selector: "main > article.project-detail-text p:nth-of-type(4)", text: { tr: "Geliştirme sırasında öğrendiğim önemli bir detay: SDS1104X-E, sorgular arka arkaya çok hızlı gelirse yeni yakalama yapamıyor; ekran donuyor ve hep aynı değer dönüyor. Bu yüzden sorgular arasında en az 40 ms bekleme bırakılıyor.", en: "One important detail I learned during development: if queries arrive back to back too quickly, the SDS1104X-E cannot make a new acquisition; the screen freezes and it keeps returning the same value. That is why the app waits at least 40 ms between queries." } },
        { selector: "main > section:nth-of-type(1) h2", text: { tr: "Öne Çıkan Özellikler", en: "Key Features" } },
        { selector: ".feature-list li:nth-of-type(1)", text: { tr: "Canlı grafik ve min / maks / ortalama değer kutuları; 5 saniyeden 10 güne kadar seçilebilen zaman aralığı", en: "Live chart with min / max / average value boxes and a time window from 5 seconds up to 10 days" } },
        { selector: ".feature-list li:nth-of-type(2)", text: { tr: "Limit kontrolü: limit dışı olaylar saati ve süresiyle olay listesine ve log dosyasına yazılır", en: "Limit checking: out-of-limit events are written to the event list and the log file with their time and duration" } },
        { selector: ".feature-list li:nth-of-type(3)", text: { tr: "Başlat, duraklat, devam et ve testi bitir akışı; test bitince süre, okuma sayısı ve min / maks / ortalama özeti", en: "Start, pause, resume and finish test flow, with a summary of duration, reading count and min / max / average at the end" } },
        { selector: ".feature-list li:nth-of-type(4)", text: { tr: "Grafiğe notlu işaret koyma, grafiği PNG olarak kaydetme, osiloskop ekranını resim olarak alma (Siglent)", en: "Annotated markers on the chart, saving the chart as PNG and capturing the oscilloscope screen as an image (Siglent)" } },
        { selector: ".feature-list li:nth-of-type(5)", text: { tr: "Gömülü seri port terminali: aynı anda 3 bağlantıya kadar Arduino, STM32, ESP32 gibi kartlardan gelen değerleri ölçümle aynı grafikte çizme", en: "Built-in serial terminal: up to 3 simultaneous connections, plotting values from boards such as Arduino, STM32 or ESP32 on the same chart as the measurement" } },
        { selector: ".feature-list li:nth-of-type(6)", text: { tr: "Kablo çıkması ya da kartın yeniden başlaması gibi kopmalarda otomatik yeniden bağlanma", en: "Automatic reconnection after drops such as an unplugged cable or a board reset" } },
        { selector: ".feature-list li:nth-of-type(7)", text: { tr: "Türkçe / İngilizce arayüz, açık / koyu tema", en: "Turkish / English interface with light and dark themes" } },
        { selector: "main > section:nth-of-type(2) h2", text: { tr: "Paketteki Araçlar", en: "Tools in the Package" } },
        { selector: ".skill-grid article:nth-of-type(1) p", text: { tr: "Canlı ölçüm, limit kontrolü ve kayıt uygulaması.", en: "Live measurement, limit checking and logging app." } },
        { selector: ".skill-grid article:nth-of-type(2) p", text: { tr: "Alınan kayıtları inceleyen görüntüleyici: limit dışı aralıklar, bağlantı kopmaları ve olay listesi.", en: "Viewer for recorded logs: out-of-limit ranges, connection drops and an event list." } },
        { selector: ".skill-grid article:nth-of-type(3) p", text: { tr: "Komut satırı aracı: SCPI terminali, sürekli ölçüm okuma, dalga şekli çekme ve TCP köprüsü.", en: "Command-line tool: SCPI terminal, continuous measurement reading, waveform capture and a TCP bridge." } },
        { selector: ".skill-grid article:nth-of-type(4) h3", text: { tr: "Platformlar", en: "Platforms" } },
        { selector: ".skill-grid article:nth-of-type(4) p", text: { tr: "Windows (.NET Framework 4), macOS için PySide6/Qt tabanlı yerel uygulama ve ayrı bir Rust sürümü.", en: "Windows (.NET Framework 4), a native PySide6/Qt app for macOS and a separate Rust version." } },
        { selector: "main > section:nth-of-type(3) h2", text: { tr: "Desteklenen Cihazlar", en: "Supported Instruments" } },
        { selector: ".device-list li:nth-of-type(1)", html: { tr: "<strong>Siglent SDS1104X-E:</strong> gerçek cihazla denendi.", en: "<strong>Siglent SDS1104X-E:</strong> tested with a real instrument." } },
        { selector: ".device-list li:nth-of-type(2)", html: { tr: "<strong>Rigol, Keysight / Agilent, Tektronix:</strong> komut setleri kılavuzlara göre yazıldı, henüz gerçek cihazla denenmedi.", en: "<strong>Rigol, Keysight / Agilent, Tektronix:</strong> command sets written from the manuals, not yet tested with real instruments." } },
        { selector: ".device-list li:nth-of-type(3)", html: { tr: "<strong>Diğer markalar:</strong> Keysight tarzı genel SCPI komutları denenir.", en: "<strong>Other brands:</strong> generic Keysight-style SCPI commands are tried." } },
        { selector: "main > section:nth-of-type(4) h2", text: { tr: "Görseller", en: "Images" } }
      ],
      attrs: [
        { selector: ".gallery", attr: "aria-label", text: { tr: "ScopeRec görselleri", en: "ScopeRec images" } },
        { selector: 'img[src$="/scoperec-canli-olcum-koyu.jpg"]', attr: "alt", text: { tr: "Canlı ölçüm ekranı, koyu tema: iki osiloskop kanalı ve üç seri port aynı grafikte (sanal cihaz verisi)", en: "Live measurement, dark theme: two scope channels and three serial ports on one graph (virtual device data)" } },
        { selector: 'img[src$="/scoperec-canli-olcum-acik.jpg"]', attr: "alt", text: { tr: "Canlı ölçüm ekranı, açık tema: limit kontrolü ve olay listesi (sanal cihaz verisi)", en: "Live measurement, light theme: limit check and event list (virtual device data)" } },
        { selector: 'img[src$="/scoperec-kayit-goruntuleyici.jpg"]', attr: "alt", text: { tr: "Kayıt görüntüleyici: kaydedilen CSV ve log dosyasının incelenmesi (sanal cihaz verisi)", en: "Recording viewer: reviewing a saved CSV and log file (virtual device data)" } },
        { selector: 'img[src$="/scoperec-kayit-goruntuleyici-koyu.jpg"]', attr: "alt", text: { tr: "Kayıt görüntüleyici, koyu tema (sanal cihaz verisi)", en: "Recording viewer, dark theme (virtual device data)" } },
        { selector: 'img[src$="/scoperec-wordmark.png"]', attr: "alt", text: { tr: "ScopeRec logosu", en: "ScopeRec logo" } },
        { selector: 'img[src$="/scopeview-logo.png"]', attr: "alt", text: { tr: "ScopeView logosu", en: "ScopeView logo" } }
      ]
    }
  }
};

function getPageKey() {
  if (window.location.pathname === "/en") return "home";
  const page = window.location.pathname.split("/").pop() || "index.html";
  if (page === "index.html" || page === "") return "home";
  return page.replace(/\.html$/, "");
}

function isEnglishPath(pathname = window.location.pathname) {
  return pathname === "/en" || pathname.startsWith("/en/");
}

function getCurrentLanguage() {
  return isEnglishPath() ? "en" : "tr";
}

function saveLanguage(language) {
  try {
    localStorage.setItem("site-language-choice", language);
  } catch {
    return;
  }
}

function applyTranslationSet(set, language) {
  if (!set) return;

  if (set.title) document.title = set.title[language];

  if (set.description) {
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", set.description[language]);
  }

  (set.items || []).forEach((item) => {
    document.querySelectorAll(item.selector).forEach((element) => {
      if (item.html) {
        element.innerHTML = item.html[language];
      } else {
        element.textContent = item.text[language];
      }
    });
  });

  (set.attrs || []).forEach((item) => {
    document.querySelectorAll(item.selector).forEach((element) => {
      element.setAttribute(item.attr, item.text[language]);
    });
  });
}

function withSiteLanguage(url, language) {
  try {
    const parsed = new URL(url, window.location.href);
    if (parsed.origin !== window.location.origin) return url;

    const pageName = parsed.pathname.split("/").pop() || "";
    const hasNonHtmlExtension = pageName.includes(".") && !pageName.endsWith(".html");
    if (hasNonHtmlExtension) return url;

    const withoutLanguagePrefix = parsed.pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    parsed.pathname = language === "en"
      ? `/en${withoutLanguagePrefix === "/" ? "/" : withoutLanguagePrefix}`
      : withoutLanguagePrefix;
    parsed.searchParams.delete("lang");
    // Canlı sitede .html'li adresler uzantısız adrese yönlendiriliyor; bu fazladan adımı atla.
    if (/(^|\.)omerikinci\.com$/.test(window.location.hostname)) {
      parsed.pathname = parsed.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return url;
  }
}

function getPublicLanguageUrl(language) {
  const path = withSiteLanguage(window.location.href, language).split(/[?#]/)[0];
  return `https://omerikinci.com${path}`;
}

function upsertHeadLink(rel, attributes) {
  const selector = attributes.hreflang
    ? `link[rel="${rel}"][hreflang="${attributes.hreflang}"]`
    : `link[rel="${rel}"]`;
  let link = document.querySelector(selector);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  Object.entries(attributes).forEach(([name, value]) => link.setAttribute(name, value));
}

function syncSeoLinks(language) {
  upsertHeadLink("canonical", { href: getPublicLanguageUrl(language) });
  upsertHeadLink("alternate", { hreflang: "tr", href: getPublicLanguageUrl("tr") });
  upsertHeadLink("alternate", { hreflang: "en", href: getPublicLanguageUrl("en") });
  upsertHeadLink("alternate", { hreflang: "x-default", href: getPublicLanguageUrl("en") });
}

function syncLanguageLinks(language) {
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || !href.includes(".html")) return;
    link.setAttribute("href", withSiteLanguage(href, language));
  });

  document.querySelectorAll(".project-card[data-project-url]").forEach((card) => {
    card.dataset.projectUrl = withSiteLanguage(card.dataset.projectUrl, language);
  });
}

function navigateToLanguage(language) {
  const target = withSiteLanguage(window.location.href, language);
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (target !== current) window.location.href = target;
}

function applyLanguage(language, shouldNavigate = false) {
  const normalized = language === "en" ? "en" : "tr";
  if (shouldNavigate) {
    saveLanguage(normalized);
    navigateToLanguage(normalized);
    return;
  }
  document.documentElement.lang = normalized;
  document.querySelectorAll(".language-option").forEach((button) => {
    const isActive = button.dataset.language === normalized;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  applyTranslationSet(siteTranslations.common, normalized);
  applyTranslationSet(siteTranslations.pages[getPageKey()], normalized);
  syncLanguageLinks(normalized);
  syncSeoLinks(normalized);
  document.documentElement.classList.remove("i18n-pending");
}

function initLanguageSwitcher() {
  const switcher = document.createElement("nav");
  switcher.className = "language-switch";
  switcher.setAttribute("aria-label", getCurrentLanguage() === "en" ? "Language and theme" : "Dil ve tema seçimi");

  ["en", "tr"].forEach((language) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "language-option";
    button.dataset.language = language;
    button.textContent = language.toUpperCase();
    button.addEventListener("click", () => applyLanguage(language, true));
    switcher.appendChild(button);
  });

  document.body.prepend(switcher);
}

const THEME_STORAGE_KEY = "site-theme";
const THEME_COLORS = { light: "#f7f7f4", dark: "#121211" };
const THEME_ICONS = {
  // Açık temadayken ay (koyuya geç), koyu temadayken güneş (açığa geç) gösterilir.
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
};
const THEME_LABELS = {
  tr: { dark: "Koyu temaya geç", light: "Açık temaya geç" },
  en: { dark: "Switch to dark theme", light: "Switch to light theme" }
};
const systemDarkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function getExplicitTheme() {
  const active = document.documentElement.dataset.theme;
  if (active === "light" || active === "dark") return active;
  return getSavedTheme();
}

function getEffectiveTheme() {
  return getExplicitTheme() || (systemDarkQuery && systemDarkQuery.matches ? "dark" : "light");
}

function updateThemeToggle() {
  const button = document.querySelector(".theme-toggle");
  const theme = getEffectiveTheme();
  const next = theme === "dark" ? "light" : "dark";
  const language = getCurrentLanguage();
  if (button) {
    button.innerHTML = theme === "dark" ? THEME_ICONS.sun : THEME_ICONS.moon;
    button.setAttribute("aria-label", THEME_LABELS[language][next]);
    button.title = THEME_LABELS[language][next];
  }
  if (getExplicitTheme()) {
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", THEME_COLORS[theme]);
    });
  }
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Kaydedilemese de bu sayfada tema değişir.
  }
  updateThemeToggle();
}

function initThemeToggle() {
  const switcher = document.querySelector(".language-switch");
  if (!switcher) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";
  button.addEventListener("click", () => setTheme(getEffectiveTheme() === "dark" ? "light" : "dark"));
  switcher.appendChild(button);
  if (systemDarkQuery && systemDarkQuery.addEventListener) {
    systemDarkQuery.addEventListener("change", updateThemeToggle);
  }
  updateThemeToggle();
}

initLanguageSwitcher();
initThemeToggle();
applyLanguage(getCurrentLanguage());
