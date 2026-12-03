-- KIMERIS MADEN — seed five editorial news posts
-- Cover images intentionally left null; upload them from the CMS.
-- Safe to rerun: existing slugs are left untouched.

insert into public.posts (
  title,
  slug,
  excerpt,
  content,
  cover_image_url,
  category,
  status,
  author_id,
  published_at,
  created_at,
  updated_at
)
values
(
  'Sahada Jeoteknik İzleme Programı Genişletildi',
  'jeoteknik-izleme-programi-genisletildi',
  'Şev stabilitesi ve zemin davranışını daha yakından izlemek için saha ölçüm noktaları ve veri takip düzeni güncellendi.',
  $json$
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "KIMERIS MADEN saha ekibi, üretim alanlarında yürütülen jeoteknik izleme çalışmalarını yeni dönem için genişletti. Programın amacı, zemin ve şev davranışını düzenli ölçümlerle takip ederek saha kararlarını daha güvenli ve öngörülebilir hale getirmek."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Ölçüm ve kayıt düzeni"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "İzleme programı kapsamında yeraltı su seviyeleri, yağış verileri ve yüzey hareketlerine ilişkin gözlemler belirlenen periyotlarla kayıt altına alınıyor. Ölçüm noktalarının bakımı ve doğrulaması, veri sürekliliğini korumak için saha mühendisleri tarafından düzenli olarak yapılıyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Verilerin değerlendirilmesi"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Toplanan veriler, saha koşullarıyla birlikte değerlendirilerek önceki kayıtlarla karşılaştırılıyor. Beklenen aralığın dışına çıkan sonuçlar, ilgili ekiplerle paylaşılarak ek kontrol ve iyileştirme adımları planlanıyor."
        }
      ]
    },
    {
      "type": "blockquote",
      "content": [
        {
          "type": "paragraph",
          "attrs": {
            "textAlign": "justify"
          },
          "content": [
            {
              "type": "text",
              "text": "Güvenli üretim, yalnızca ekipmanın değil, zeminin ve çevresel koşulların da düzenli olarak dinlenmesini gerektirir."
            }
          ]
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Saha ekipleriyle ortak değerlendirme"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Jeoteknik izleme sonuçları, haftalık saha değerlendirme toplantılarında operasyon ve iş güvenliği ekipleriyle birlikte ele alınıyor. Böylece ölçüm sonuçları, üretim planlaması ve saha güvenliği kararlarının ortak bir parçası haline geliyor."
        }
      ]
    },
    {
      "type": "bulletList",
      "content": [
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Ölçüm noktalarının düzenli kontrolü"
                }
              ]
            }
          ]
        },
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Yağış sonrası ek saha gözlemleri"
                }
              ]
            }
          ]
        },
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Sonuçların operasyon ekipleriyle paylaşılması"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Program, saha koşulları değiştikçe güncellenecek ve yeni gözlem ihtiyaçları doğrultusunda genişletilecek."
        }
      ]
    }
  ]
}
  $json$::jsonb,
  null,
  'Projeler',
  'published',
  (select id from public.profiles order by created_at limit 1),
  '2026-12-02T07:50:00+00:00'::timestamptz,
  now(),
  now()
),
(
  'İş Sağlığı ve Güvenliği Eğitimleri Yeni Dönemde Devam Ediyor',
  'is-sagligi-guvenligi-egitimleri-devam-ediyor',
  'Saha ve ofis ekipleri için risk farkındalığı, güvenli çalışma pratikleri ve olay bildirim süreçlerini kapsayan eğitimler sürüyor.',
  $json$
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "KIMERIS MADEN’de iş sağlığı ve güvenliği eğitimleri, yeni dönemde saha ve ofis ekiplerinin ortak katılımıyla devam ediyor. Eğitimlerin temel hedefi, risklerin erken fark edilmesi ve güvenli çalışma alışkanlıklarının günlük iş akışının parçası haline gelmesi."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Eğitim kapsamı"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Program kapsamında saha giriş kuralları, kişisel koruyucu donanım kullanımı, acil durum davranışları ve ekip içi iletişim konuları ele alınıyor. Ekipler, karşılaşabilecekleri riskleri değerlendirme ve gerekli önlemleri birlikte planlama pratiği yapıyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Olay bildirim kültürü"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Ramak kala olayların ve saha gözlemlerinin zamanında bildirilmesi, güvenlik kültürünün en önemli parçalarından biri. Bildirimlerin suçlayıcı değil, iyileştirici bir yaklaşımla ele alınması ekiplerin sürece daha aktif katılmasını destekliyor."
        }
      ]
    },
    {
      "type": "bulletList",
      "content": [
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Risk değerlendirmesine ekiplerin doğrudan katılımı"
                }
              ]
            }
          ]
        },
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Ramak kala bildirimlerinin düzenli takibi"
                }
              ]
            }
          ]
        },
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Saha gözlemlerinin ortak iyileştirme başlıklarına dönüştürülmesi"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Sahada uygulama"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Eğitim içerikleri saha ziyaretleri ve kısa bilgilendirme toplantılarıyla destekleniyor. Böylece teorik bilgilerin günlük çalışma pratiklerine aktarılması ve ekipler arasında ortak bir güvenlik dili oluşması hedefleniyor."
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "İş sağlığı ve güvenliği programı, saha koşulları ve ekip ihtiyaçları doğrultusunda düzenli olarak gözden geçirilecek."
        }
      ]
    }
  ]
}
  $json$::jsonb,
  null,
  'Kurumsal',
  'published',
  (select id from public.profiles order by created_at limit 1),
  '2026-12-02T07:30:00+00:00'::timestamptz,
  now(),
  now()
),
(
  'Su Yönetimi ve Toz Kontrolünde Saha Uygulamaları',
  'su-yonetimi-ve-toz-kontrolu-saha-uygulamalari',
  'Sahada su kullanımının izlenmesi, toz kontrolü ve çevresel ölçümler aynı yönetim düzeni içinde değerlendiriliyor.',
  $json$
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Madencilik faaliyetlerinde su ve toz yönetimi, çevresel etkilerin azaltılması ve saha koşullarının iyileştirilmesi açısından birlikte ele alınması gereken konular arasında yer alıyor. KIMERIS MADEN saha ekipleri bu süreçleri düzenli ölçüm ve gözlemlerle takip ediyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Su kullanımının izlenmesi"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Sahada kullanılan suyun kaynağı, kullanım amacı ve tüketim noktaları kayıt altında tutuluyor. Operasyonel ihtiyaçlar planlanırken suyun verimli kullanılması ve gereksiz tüketimin önlenmesi temel öncelikler arasında değerlendiriliyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Toz kontrolü"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Yollar, çalışma alanları ve malzeme hareketinin yoğun olduğu noktalarda toz oluşumunu azaltmaya yönelik uygulamalar saha koşullarına göre planlanıyor. Hız sınırları, düzenli saha temizliği ve uygun sulama yöntemleri bu planın parçaları."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "İzleme ve şeffaflık"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Çevresel ölçümler ve saha gözlemleri belirlenen düzen içinde kayıt altına alınıyor. Sonuçlar, ilgili ekiplerle değerlendirilerek uygulamaların etkinliği takip ediliyor ve ihtiyaç duyulan noktalarda iyileştirme yapılıyor."
        }
      ]
    },
    {
      "type": "blockquote",
      "content": [
        {
          "type": "paragraph",
          "attrs": {
            "textAlign": "justify"
          },
          "content": [
            {
              "type": "text",
              "text": "Çevresel performans, yalnızca sonuçlarla değil, bu sonuçları üreten günlük saha alışkanlıklarıyla birlikte değerlendirilmelidir."
            }
          ]
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Su ve toz yönetimi uygulamaları, saha koşulları ve çevresel ölçüm sonuçları doğrultusunda güncellenmeye devam edecek."
        }
      ]
    }
  ]
}
  $json$::jsonb,
  null,
  'Sürdürülebilirlik',
  'published',
  (select id from public.profiles order by created_at limit 1),
  '2026-12-02T07:10:00+00:00'::timestamptz,
  now(),
  now()
),
(
  'Yerel Paydaşlarla İstişare Toplantıları Sürüyor',
  'yerel-paydaslarla-istisare-toplantilari-suruyor',
  'Saha çevresindeki yerel paydaşlarla yürütülen düzenli iletişim toplantıları, geri bildirimlerin takibiyle birlikte devam ediyor.',
  $json$
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "KIMERIS MADEN, faaliyet bölgesindeki yerel paydaşlarla kurduğu düzenli iletişimi sürdürüyor. Toplantılar, saha faaliyetlerinin şeffaf biçimde paylaşılması ve yerel geri bildirimlerin doğrudan dinlenmesi amacıyla planlanıyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Düzenli iletişim"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "İstişare toplantılarında dönemsel saha çalışmaları, çevresel izleme uygulamaları ve yerel hizmetlerle ilgili konular ele alınıyor. Görüş ve öneriler kayıt altına alınarak ilgili ekiplerle paylaşılıyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Geri bildirim kanalları"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Yerel paydaşların farklı kanallardan görüşlerini iletmesi teşvik ediliyor. Yüz yüze toplantıların yanı sıra yazılı başvurular ve saha ziyaretleri de iletişim sürecinin parçası."
        }
      ]
    },
    {
      "type": "bulletList",
      "content": [
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Düzenli istişare toplantıları"
                }
              ]
            }
          ]
        },
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Yazılı görüş ve öneri başvuruları"
                }
              ]
            }
          ]
        },
        {
          "type": "listItem",
          "content": [
            {
              "type": "paragraph",
              "attrs": {
                "textAlign": "justify"
              },
              "content": [
                {
                  "type": "text",
                  "text": "Saha ziyaretleri ve yerinde bilgilendirme"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Toplantı takvimi, saha planlaması ve yerel temsilcilerin ihtiyaçları doğrultusunda güncellenecek. İletişim sürecine ilişkin duyurular bu bölümden paylaşılacak."
        }
      ]
    }
  ]
}
  $json$::jsonb,
  null,
  'Duyurular',
  'published',
  (select id from public.profiles order by created_at limit 1),
  '2026-12-02T06:50:00+00:00'::timestamptz,
  now(),
  now()
),
(
  '2026 Saha Gözlem ve Veri Toplama Dönemi Başladı',
  '2026-saha-gozlem-ve-veri-toplama-donemi',
  'Jeolojik gözlem, numune takibi ve veri kalitesi kontrollerini kapsayan yeni saha dönemi için çalışma programı oluşturuldu.',
  $json$
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "KIMERIS MADEN’in 2026 saha gözlem ve veri toplama dönemi, jeolojik çalışmaların planlanması ve ekiplerin saha hazırlıklarının tamamlanmasıyla başladı. Programın amacı, saha gözlemlerini düzenli ve karşılaştırılabilir bir veri seti haline getirmek."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Saha programı"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Dönem boyunca jeolojik gözlem, numune takibi ve ölçüm kayıtları belirlenen bir plan çerçevesinde yürütülecek. Saha ekipleri, çalışma alanlarının özelliklerine göre günlük ve haftalık görev dağılımlarını birlikte planlıyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Veri kalitesi"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Toplanan bilgilerin doğruluğu ve izlenebilirliği için kayıtların aynı yöntemle tutulmasına önem veriliyor. Numune ve ölçüm kayıtları, saha sonrası değerlendirme sürecinde kontrol edilerek eksik veya tekrarlı bilgilerin önüne geçilmesi hedefleniyor."
        }
      ]
    },
    {
      "type": "heading",
      "attrs": {
        "level": 2,
        "textAlign": "left"
      },
      "content": [
        {
          "type": "text",
          "text": "Güvenlik ve çevre"
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Saha çalışmaları planlanırken iş güvenliği ve çevresel koşullar birlikte değerlendiriliyor. Ekipler, günlük saha başlangıç toplantılarında riskleri ve alınacak önlemleri gözden geçiriyor."
        }
      ]
    },
    {
      "type": "paragraph",
      "attrs": {
        "textAlign": "justify"
      },
      "content": [
        {
          "type": "text",
          "text": "Çalışma programı, saha koşulları ve veri ihtiyaçları doğrultusunda dönem içinde güncellenecek. Elde edilen sonuçlar, proje değerlendirme süreçlerinde kullanılacak."
        }
      ]
    }
  ]
}
  $json$::jsonb,
  null,
  'Projeler',
  'published',
  (select id from public.profiles order by created_at limit 1),
  '2026-12-02T06:30:00+00:00'::timestamptz,
  now(),
  now()
)
on conflict (slug) do nothing;
