'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'tr';

const translations: Record<string, string> = {
  'Home':'Ana Sayfa','About':'Hakkımda','Skills':'Yetenekler','Projects':'Projeler','Experience':'Deneyim','Contact':'İletişim',
  "Let's Talk":'İletişime Geç','Open menu':'Menüyü aç','Close menu':'Menüyü kapat','Main':'Ana menü',
  'Open to freelance projects and remote roles':'Serbest projelere ve uzaktan çalışma fırsatlarına açığım',
  'Building Digital Products. Engineering Solutions. Creating Impact.':'Dijital Ürünler Geliştiriyorum. Çözümler Üretiyorum. Etki Yaratıyorum.',
  "I'm Favour Shaba, a software developer and technology entrepreneur based in Istanbul. I build digital experiences, software products and technology solutions, from the idea and the interface to the API and database behind it.":'Ben İstanbul merkezli yazılım geliştiricisi ve teknoloji girişimcisi Favour Shaba. Fikirden arayüze, API ve veritabanına kadar dijital deneyimler, yazılım ürünleri ve teknoloji çözümleri geliştiriyorum.',
  'View My Projects':'Projelerimi Gör','Let’s Work Together':'Birlikte Çalışalım',"Let's Work Together":'Birlikte Çalışalım','Currently building':'Şu anda geliştirdiklerim',
  'Professional overview':'Profesyonel Özet','What I build':'Neler geliştiriyorum','How I build it':'Nasıl geliştiriyorum','Problems I enjoy':'Çözmeyi sevdiğim problemler',
  'Web applications, platforms and business websites: an escrow marketplace, a social network, a consultancy site and an AI voice assistant are the products I am working on now.':'Web uygulamaları, platformlar ve işletme web siteleri geliştiriyorum. Şu anda emanet ödeme pazaryeri, sosyal ağ, danışmanlık sitesi ve yapay zekâlı sesli asistan üzerinde çalışıyorum.',
  'React and Next.js front ends, Node.js and Express APIs, PostgreSQL databases, with authentication, payments and admin tooling treated as part of the product, not afterthoughts.':'React ve Next.js arayüzleri, Node.js ve Express API’leri, PostgreSQL veritabanları geliştiriyorum. Kimlik doğrulama, ödemeler ve yönetim araçlarını ürünün temel parçaları olarak ele alıyorum.',
  'Trust between strangers online, communities that need a home, and everyday business workflows that still run on chat messages and spreadsheets.':'İnternette birbirini tanımayan insanlar arasındaki güven, bir araya gelmek isteyen topluluklar ve hâlâ mesajlar ile tablolar üzerinden yürütülen iş süreçleri.',
  'More Than Code. I Build Solutions.':'Koddan Fazlası. Çözüm Üretiyorum.',
  "I'm a software developer and technology entrepreneur based in Istanbul, Türkiye. I'm drawn to software because it lets a practical idea become something many people can use, and I like to own that whole journey: the problem, the interface, the API and the database underneath.":'Türkiye, İstanbul merkezli bir yazılım geliştiricisi ve teknoloji girişimcisiyim. Yazılımın, pratik bir fikri birçok kişinin kullanabileceği bir ürüne dönüştürmesini seviyorum. Problemi anlamaktan arayüze, API’ye ve veritabanına kadar tüm süreci sahipleniyorum.',
  'Most of my engineering experience comes from building Checkscrow, an escrow platform for buyers and sellers in Nigeria. Its codebase includes a Node.js and Express API on PostgreSQL, authentication, a wallet with payment-provider integration, an escrow and dispute workflow, an admin area and an Android build with Capacitor. It is still in development, and this portfolio presents it that way.':'Mühendislik deneyimimin büyük bölümü Nijerya’daki alıcı ve satıcılar için geliştirdiğim emanet ödeme platformu Checkscrow’dan geliyor. Kod tabanında PostgreSQL üzerinde Node.js ve Express API, kimlik doğrulama, ödeme sağlayıcılarıyla entegre cüzdan, emanet ve anlaşmazlık akışları, yönetim alanı ve Capacitor ile Android uygulaması bulunuyor. Proje hâlâ geliştirme aşamasında ve portfolyoda bu şekilde sunuluyor.',
  "Alongside it I'm working on Jukwaa, Aurelia Global and VoicePilot AI, each in a different space: community, business services and AI-assisted communication. I work like a founder: start from the problem, keep the first version small, and care about what keeps a system dependable as it grows, such as a clean split between client and API, role-based access, activity logging and sensible security defaults.":'Bunun yanında topluluk, iş hizmetleri ve yapay zekâ destekli iletişim alanlarında Jukwaa, Aurelia Global ve VoicePilot AI projeleri üzerinde çalışıyorum. Bir girişimci gibi önce problemi anlıyor, ilk sürümü sade tutuyor ve sistem büyürken güvenilirliği sağlayan mimari, rol tabanlı erişim, etkinlik kayıtları ve güvenlik varsayılanlarına önem veriyorum.',
  'I believe great digital products combine thoughtful design, reliable engineering and a clear understanding of the people who use them.':'Başarılı dijital ürünlerin düşünülmüş tasarımı, güvenilir mühendisliği ve kullanıcılarını doğru anlamayı bir araya getirdiğine inanıyorum.',
  'Technical Skills':'Teknik Yetenekler','Technologies I have used in my projects and public repositories, grouped by the kind of work they support.':'Projelerimde ve herkese açık depolarımda kullandığım teknolojiler, destekledikleri çalışma alanlarına göre gruplandırılmıştır.',
  'Currently learning':'Şu anda öğreniyorum','My backend and database experience comes mainly from building Checkscrow, which is still in development.':'Arka uç ve veritabanı deneyimim ağırlıklı olarak hâlâ geliştirme aşamasında olan Checkscrow projesinden geliyor.',
  'What I Can Build for You':'Sizin İçin Neler Geliştirebilirim','From a single landing page to a full cross-platform product.':'Tek bir açılış sayfasından tam kapsamlı, çok platformlu bir ürüne kadar.',
  'Featured Projects':'Öne Çıkan Projeler',"Four products I'm designing and building. ":'Tasarladığım ve geliştirdiğim dört ürün. ','All four are still in development, and none is presented as a launched product.':'Dördü de geliştirme aşamasında; hiçbiri tamamlanmış ve yayına alınmış ürün olarak sunulmuyor.','Each one shows its current status.':'Her biri mevcut durumuyla gösterilmektedir.',
  'Explore project':'Projeyi İncele','View UI screenshots':'Arayüz Görsellerini Gör','GitHub':'GitHub','View live project':'Canlı Projeyi Gör','Case study':'Vaka Analizi',
  'Experience and Professional Journey':'Deneyim ve Profesyonel Yolculuk','The work I can point to: products I lead and code that is public on GitHub.':'Somut çalışmalarım: yönettiğim ürünler ve GitHub’da herkese açık kodlar.',
  'Product leadership':'Ürün Liderliği','Public build log':'Herkese Açık Geliştirme Günlüğü','View on GitHub':'GitHub’da Görüntüle',
  'From Idea to Implementation.':'Fikirden Uygulamaya.','A clear workflow keeps projects predictable, from the first conversation to launch.':'Açık bir iş akışı, ilk görüşmeden yayına kadar projelerin öngörülebilir ilerlemesini sağlar.',
  'Discovery':'Keşif','Understand the client\'s goals and requirements.':'Müşterinin hedeflerini ve gereksinimlerini anlamak.','Planning':'Planlama','Define the product structure and solution.':'Ürün yapısını ve çözümü belirlemek.','Design':'Tasarım','Create the interface and user experience.':'Arayüzü ve kullanıcı deneyimini oluşturmak.','Development':'Geliştirme','Build the actual product.':'Ürünü geliştirmek.','Testing':'Test','Check functionality, responsiveness and quality.':'İşlevselliği, duyarlılığı ve kaliteyi kontrol etmek.','Delivery':'Teslimat','Deploy the completed solution.':'Tamamlanan çözümü yayına almak.',
  'Why Work With Me':'Neden Benimle Çalışmalısınız','Design and development thinking':'Tasarım ve geliştirme yaklaşımı','One person who can plan the interface and build it, so nothing gets lost between design and code.':'Arayüzü planlayıp geliştirebilen tek bir kişi; böylece tasarım ve kod arasında hiçbir ayrıntı kaybolmaz.',
  'Responsive, user-focused interfaces':'Duyarlı ve kullanıcı odaklı arayüzler','Layouts that work from small phones to large monitors.':'Küçük telefonlardan büyük monitörlere kadar çalışan düzenler.',
  'Modern web technologies':'Modern web teknolojileri','Mobile-ready products':'Mobil uyumlu ürünler','Attention to usability':'Kullanılabilirliğe önem','Practical business focus':'Pratik iş odağı',
  'Have an Idea? Let’s Build Something Great.':'Bir Fikriniz mi Var? Harika Bir Şey Geliştirelim.',
  "Have an Idea? Let's Build Something Great.":'Bir Fikriniz mi Var? Harika Bir Şey Geliştirelim.',
  "Whether you're starting a new project, improving an existing product or looking for a developer to join your team, I'd be happy to discuss the opportunity.":'Yeni bir projeye başlıyor, mevcut bir ürünü geliştiriyor veya ekibinize katılacak bir yazılımcı arıyorsanız, fırsatı konuşmaktan memnuniyet duyarım.',
  'Message sent':'Mesaj gönderildi','Thank you. I\'ll reply to the email address you provided as soon as I can.':'Teşekkürler. En kısa sürede verdiğiniz e-posta adresine yanıt vereceğim.',
  'Send another message':'Başka bir mesaj gönder','Name':'Ad','Email':'E-posta','Subject':'Konu','Message':'Mesaj','Your name':'Adınız','you@company.com':'siz@sirket.com',
  'What is this about?':'Mesajınızın konusu nedir?','Tell me about your goals, timeline and anything else that helps.':'Hedeflerinizi, zaman planınızı ve yardımcı olabilecek diğer ayrıntıları paylaşın.',
  'Sending…':'Gönderiliyor…','Send message':'Mesaj gönder','You have sent several messages recently. Please try again later.':'Yakın zamanda çok sayıda mesaj gönderdiniz. Lütfen daha sonra tekrar deneyin.',
  'That was very quick. Please check your message and try again.':'Çok hızlı gönderdiniz. Lütfen mesajınızı kontrol edip tekrar deneyin.',
  'The spam check did not pass. Please try again.':'Spam kontrolü tamamlanamadı. Lütfen tekrar deneyin.',
  'The contact form is not available right now.':'İletişim formu şu anda kullanılamıyor.',
  'Something went wrong sending your message. Please try again.':'Mesaj gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.',
  'Could not reach the server. Check your connection and try again.':'Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.',
  'Thanks for visiting. If you have a product to design or build, I’d like to hear about it.':'Ziyaretiniz için teşekkürler. Tasarlamak veya geliştirmek istediğiniz bir ürün varsa sizinle konuşmak isterim.',
  'Thanks for visiting. If you have a product to design or build, I\'d like to hear about it.':'Ziyaretiniz için teşekkürler. Tasarlamak veya geliştirmek istediğiniz bir ürün varsa sizinle konuşmak isterim.',
  'All rights reserved.':'Tüm hakları saklıdır.','Related project: ':'İlgili proje: ',' (in development)':' (geliştirme aşamasında)',
  'All projects':'Tüm projeler','Project overview':'Proje özeti','The problem':'Problem','Product vision':'Ürün vizyonu','Interface previews':'Arayüz önizlemeleri',
  'Screenshots from the project. Select an image to enlarge it.':'Projeden ekran görüntüleri. Büyütmek için bir görsel seçin.',
  'Each image is labelled as a real screenshot or a UI concept. Select an image to enlarge it.':'Her görsel gerçek ekran görüntüsü veya arayüz konsepti olarak etiketlenmiştir. Büyütmek için seçin.',
  'These are UI concepts: design explorations of the intended interface, not screenshots of working software. Select an image to enlarge it.':'Bunlar arayüz konseptleridir; çalışan yazılımın ekran görüntüleri değil, hedeflenen arayüzün tasarım denemeleridir. Büyütmek için seçin.',
  'Objective':'Amaç','Development work so far':'Şimdiye kadarki geliştirme çalışmaları','Challenges and approach':'Zorluklar ve yaklaşım','Interface walkthrough':'Arayüz turu',
  'Current status':'Mevcut durum','My role':'Rolüm','Focus areas':'Odak alanları','Links':'Bağlantılar','No public links yet. They will appear here when available.':'Henüz herkese açık bağlantı yok. Kullanılabilir olduklarında burada görünecekler.',
  'Need a similar product designed and built? I’d be glad to talk it through.':'Benzer bir ürün tasarlatmak ve geliştirmek mi istiyorsunuz? Memnuniyetle konuşabiliriz.',
  'Need a similar product designed and built? I\'d be glad to talk it through.':'Benzer bir ürün tasarlatmak ve geliştirmek mi istiyorsunuz? Memnuniyetle konuşabiliriz.',
  'Start a project':'Proje başlat','Previous project':'Önceki proje','Next project':'Sonraki proje','Other projects':'Diğer projeler',
  'This page doesn’t exist':'Bu sayfa mevcut değil','This page doesn\'t exist':'Bu sayfa mevcut değil','The link may be broken or the page may have moved.':'Bağlantı bozuk olabilir veya sayfa taşınmış olabilir.','Back to the portfolio':'Portfolyoya dön',
  'In development':'Geliştirme aşamasında','Concept':'Konsept','Technologies used':'Kullanılan teknolojiler','Planned architecture':'Planlanan mimari','Planned direction':'Planlanan yön',
  'Key features':'Temel özellikler','Planned features':'Planlanan özellikler','Important development decisions':'Önemli geliştirme kararları','Planned design decisions':'Planlanan tasarım kararları',
  'A Nigerian escrow and marketplace platform designed to support safer transactions between buyers and sellers, with web and mobile apps in development.':'Alıcılar ve satıcılar arasında daha güvenli işlemleri desteklemek için tasarlanan, web ve mobil uygulamaları geliştirilmekte olan Nijerya merkezli emanet ödeme ve pazaryeri platformu.',
  'A social networking platform project focused on connecting people, encouraging conversations and promoting African-centred culture, technology and community.':'İnsanları bir araya getirmeye, sohbeti teşvik etmeye ve Afrika merkezli kültür, teknoloji ve topluluğu desteklemeye odaklanan bir sosyal ağ projesi.',
  'An international travel, education, visa consultancy and tourism business, with its digital presence and brand direction in development.':'Dijital varlığı ve marka kimliği geliştirilmekte olan uluslararası seyahat, eğitim, vize danışmanlığı ve turizm işletmesi.',
  'An AI-powered desktop assistant in development, exploring natural voice interaction, productivity and intelligent communication workflows.':'Doğal ses etkileşimi, üretkenlik ve akıllı iletişim iş akışlarını araştıran, geliştirme aşamasındaki yapay zekâ destekli masaüstü asistanı.',
  'Website Development':'Web Sitesi Geliştirme',
  'Fast, responsive websites and landing pages built with React and Next.js.':'React ve Next.js ile geliştirilen hızlı ve duyarlı web siteleri ve açılış sayfaları.',
  'A professional online presence that works on every device.':'Her cihazda çalışan profesyonel bir çevrimiçi varlık.',
  'Web Application Development':'Web Uygulaması Geliştirme',
  'Interactive web applications with Node.js and PostgreSQL back ends: accounts, payments, dashboards and workflows.':'Node.js ve PostgreSQL arka ucuyla hesaplar, ödemeler, panolar ve iş akışları içeren etkileşimli web uygulamaları.',
  'Software shaped around how your business actually works.':'İşletmenizin gerçek çalışma biçimine göre tasarlanmış yazılım.',
  'Software Product Development':'Yazılım Ürünü Geliştirme',
  'From product idea to a working system: interface, API, database and deployment, built and iterated in stages.':'Ürün fikrinden çalışan sisteme: arayüz, API, veritabanı ve dağıtım; aşamalı olarak geliştirilir ve iyileştirilir.',
  'One person accountable for the whole product, end to end.':'Ürünün başından sonuna kadar sorumluluk alan tek bir geliştirici.',
  'Business Website Development':'İşletme Web Sitesi Geliştirme',
  'Clear, trustworthy websites that present your services, answer common questions and make it easy to get in touch.':'Hizmetlerinizi tanıtan, sık sorulan soruları yanıtlayan ve iletişimi kolaylaştıran açık ve güvenilir web siteleri.',
  'Visitors understand what you offer and how to reach you.':'Ziyaretçiler ne sunduğunuzu ve size nasıl ulaşacaklarını anlar.',
  'UI Implementation':'Arayüz Uygulama',
  'Turning designs and wireframes into accessible, pixel-careful interfaces with Tailwind CSS and React.':'Tasarım ve taslakları Tailwind CSS ve React ile erişilebilir, ayrıntılara özen gösteren arayüzlere dönüştürmek.',
  'Designs that survive the move into real code.':'Gerçek koda aktarılırken tasarım bütünlüğünü koruyan arayüzler.',
  'Technical Consulting':'Teknik Danışmanlık',
  'Practical advice on architecture, technology choices and delivery for early-stage digital products.':'Erken aşamadaki dijital ürünler için mimari, teknoloji seçimi ve teslimat konusunda pratik danışmanlık.',
  'Sound technical decisions before money is spent on code.':'Kod geliştirmeye bütçe ayırmadan önce doğru teknik kararlar.',
  'Software Developer | Technology Entrepreneur | Digital Product Builder':'Yazılım Geliştirici | Teknoloji Girişimcisi | Dijital Ürün Geliştirici',
  'Software Developer & Digital Product Builder':'Yazılım Geliştirici ve Dijital Ürün Geliştirici',
  'Fintech / marketplace':'Fintek / pazaryeri','Social platform':'Sosyal platform','Business & digital product':'İşletme ve dijital ürün','AI desktop assistant':'Yapay zekâ masaüstü asistanı',
  'Founder & Full-Stack Developer':'Kurucu ve Full-Stack Geliştirici','Founder & Product Developer':'Kurucu ve Ürün Geliştirici','Founder & Digital Product Lead':'Kurucu ve Dijital Ürün Lideri','Creator & Product Developer':'Üretici ve Ürün Geliştirici',
  'GitHub repository':'GitHub deposu',
  'Four products I’m designing and building. ':'Tasarladığım ve geliştirdiğim dört ürün. ',
  'All four are still in development, and none is presented as a launched product.':'Dördü de geliştirme aşamasında; hiçbiri tamamlanmış ve yayına alınmış ürün olarak sunulmuyor.',
  'Each one shows its current status.':'Her biri mevcut durumuyla gösterilmektedir.',
  'Links appear only where they exist, and any interface not yet captured from the real application is labelled as a UI concept.':'Bağlantılar yalnızca mevcut olduklarında gösterilir; gerçek uygulamadan alınmamış arayüzler konsept olarak etiketlenir.',
  'Projects I am building':'Geliştirdiğim projeler',
  'Contact form':'İletişim formu','Leave this empty':'Bu alanı boş bırakın',
  'You can also email me at ':'Bana şu adresten de e-posta gönderebilirsiniz: ',
  'Skip to content':'İçeriğe geç',
  'Frontend Development':'Ön Uç Geliştirme','Backend Development':'Arka Uç Geliştirme','Programming Languages':'Programlama Dilleri',
  'Four products I\'m designing and building. ':'Tasarladığım ve geliştirdiğim dört ürün. ',
  'Links appear only where they exist, and any interface not yet captured from the real application is labelled as a UI concept.':'Bağlantılar yalnızca mevcut olduklarında gösterilir; gerçek uygulamadan alınmamış arayüzler konsept olarak etiketlenir.',
  'Screenshots from the project. Select an image to enlarge it.':'Projeden ekran görüntüleri. Büyütmek için bir görsel seçin.',
  'Each image is labelled as a real screenshot or a UI concept. Select an image to enlarge it.':'Her görsel gerçek ekran görüntüsü veya arayüz konsepti olarak etiketlenmiştir. Büyütmek için seçin.',
  'These are UI concepts: design explorations of the intended interface, not screenshots of working software. Select an image to enlarge it.':'Bunlar arayüz konseptleridir; çalışan yazılımın ekran görüntüleri değil, hedeflenen arayüzün tasarım denemeleridir. Büyütmek için seçin.',
  'These describe the intended direction, not a finished system.':'Bunlar tamamlanmış bir sistemi değil, planlanan yönü açıklar.',
  'This project is in development, so features are at different stages and may change.':'Bu proje geliştirme aşamasındadır; özellikler farklı aşamalardadır ve değişebilir.',
  'Contact form':'İletişim formu','All rights reserved.':'Tüm hakları saklıdır.',
  'The screens below are UI concepts that show the intended design; they are not screenshots of the running application. The payment and escrow functionality described here is part of ongoing development and should not be read as a launched product.':'Aşağıdaki ekranlar hedeflenen tasarımı gösteren arayüz konseptleridir; çalışan uygulamadan alınmış ekran görüntüleri değildir. Burada açıklanan ödeme ve emanet işlevleri geliştirme sürecindedir ve yayına alınmış bir ürün olarak değerlendirilmemelidir.',
  'The screens below are UI concepts for the planned interface; they are not screenshots of a working product. The architecture described here is planned; it is not a completed production system.':'Aşağıdaki ekranlar planlanan arayüzün konseptleridir; çalışan bir üründen alınmış ekran görüntüleri değildir. Açıklanan mimari planlanmaktadır ve tamamlanmış bir üretim sistemi değildir.',
  'The screens below are UI concepts using the navy and gold direction; they are not a finished website or a custom software platform.':'Aşağıdaki ekranlar lacivert ve altın renk yönünü kullanan arayüz konseptleridir; tamamlanmış bir web sitesi veya özel yazılım platformu değildir.',
  'The screens below are UI concepts; the features they show are not claimed to be working yet. The roadmap features are planned; the complete application is not finished.':'Aşağıdaki ekranlar arayüz konseptleridir; gösterdikleri özelliklerin çalıştığı iddia edilmemektedir. Yol haritasındaki özellikler planlanmıştır; uygulama henüz tamamlanmamıştır.',
  'Website Development':'Web Sitesi Geliştirme',
  'Fast, responsive websites and landing pages built with React and Next.js.':'React ve Next.js ile geliştirilen hızlı ve duyarlı web siteleri ve açılış sayfaları.',
  'A professional online presence that works on every device.':'Her cihazda çalışan profesyonel bir çevrimiçi varlık.',
  'Web Application Development':'Web Uygulaması Geliştirme',
  'Interactive web applications with Node.js and PostgreSQL back ends: accounts, payments, dashboards and workflows.':'Node.js ve PostgreSQL arka ucuyla hesaplar, ödemeler, panolar ve iş akışları içeren etkileşimli web uygulamaları.',
  'Software shaped around how your business actually works.':'İşletmenizin gerçek çalışma biçimine göre tasarlanmış yazılım.',
  'Software Product Development':'Yazılım Ürünü Geliştirme',
  'From product idea to a working system: interface, API, database and deployment, built and iterated in stages.':'Ürün fikrinden çalışan sisteme: arayüz, API, veritabanı ve dağıtım; aşamalı olarak geliştirilir ve iyileştirilir.',
  'One person accountable for the whole product, end to end.':'Ürünün başından sonuna kadar sorumluluk alan tek bir geliştirici.',
  'Business Website Development':'İşletme Web Sitesi Geliştirme',
  'Clear, trustworthy websites that present your services, answer common questions and make it easy to get in touch.':'Hizmetlerinizi tanıtan, sık sorulan soruları yanıtlayan ve iletişimi kolaylaştıran açık ve güvenilir web siteleri.',
  'Visitors understand what you offer and how to reach you.':'Ziyaretçiler ne sunduğunuzu ve size nasıl ulaşacaklarını anlar.',
  'UI Implementation':'Arayüz Uygulama',
  'Turning designs and wireframes into accessible, pixel-careful interfaces with Tailwind CSS and React.':'Tasarım ve taslakları Tailwind CSS ve React ile erişilebilir, ayrıntılara özen gösteren arayüzlere dönüştürmek.',
  'Designs that survive the move into real code.':'Gerçek koda aktarılırken tasarım bütünlüğünü koruyan arayüzler.',
  'Technical Consulting':'Teknik Danışmanlık',
  'Practical advice on architecture, technology choices and delivery for early-stage digital products.':'Erken aşamadaki dijital ürünler için mimari, teknoloji seçimi ve teslimat konusunda pratik danışmanlık.',
  'Sound technical decisions before money is spent on code.':'Kod geliştirmeye bütçe ayırmadan önce doğru teknik kararlar.',
  'Software Developer | Technology Entrepreneur | Digital Product Builder':'Yazılım Geliştirici | Teknoloji Girişimcisi | Dijital Ürün Geliştirici',
  'Fintech / marketplace':'Fintek / pazaryeri','Social platform':'Sosyal platform','Business & digital product':'İşletme ve dijital ürün','AI desktop assistant':'Yapay zekâ masaüstü asistanı',
  'Founder & Full-Stack Developer':'Kurucu ve Full-Stack Geliştirici','Founder & Product Developer':'Kurucu ve Ürün Geliştirici','Founder & Digital Product Lead':'Kurucu ve Dijital Ürün Lideri','Creator & Product Developer':'Üretici ve Ürün Geliştirici',
  'All projects':'Tüm projeler','GitHub profile':'GitHub profili','Let\'s Talk':'İletişime Geç','Services':'Hizmetler',
  'Favour Shaba | Software Developer & Digital Product Builder':'Favour Shaba | Yazılım Geliştirici ve Dijital Ürün Geliştirici',
  'Software developer and technology entrepreneur building web applications and digital products with React, Next.js, TypeScript, Node.js and PostgreSQL.':'React, Next.js, TypeScript, Node.js ve PostgreSQL ile web uygulamaları ve dijital ürünler geliştiren yazılım geliştiricisi ve teknoloji girişimcisi.',
  'Skip to content':'İçeriğe geç'



};

type ContextValue = { language: Language; setLanguage: (language: Language) => void; t: (value: string) => string };
const LanguageContext = createContext<ContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  useEffect(() => {
    const saved = window.localStorage.getItem('favourshaba-language');
    if (saved === 'en' || saved === 'tr') setLanguageState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('favourshaba-language', language);
  }, [language]);
  const value = useMemo(() => ({
    language,
    setLanguage: setLanguageState,
    t: (value: string) => language === 'tr' ? (translations[value] ?? value) : value,
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
