# FiveMFaces aktarım eklentisi - illenium-appearance v5.7.0

## Kurulum

1. Sunucuyu durdurun.
2. Mevcut `web/dist` klasörünüzü ve `game/nui.lua` dosyanızı yedekleyin.
3. Bu paketin içindeki **`web` ve `game` klasörlerini** kendi `illenium-appearance` resource klasörünüzün içine kopyalayın. Klasörleri birleştirip eşleşen dosyaların üzerine yazın.
4. Resource'u veya sunucuyu yeniden başlatın.

Örnek hedef:

```text
resources/[appearance]/illenium-appearance/web/dist/index.html
```

Paket hazır derlenmiş arayüz içerir. `npm install`, `npm run build-game` ve `fxmanifest.lua` düzenlemesi gerekmez. Üç FiveMFaces SVG ikonu JS dosyasının içindedir. `game/nui.lua` seçili dili arayüze iletir.

## Uyumluluk ve kaldırma

Bu paket illenium-appearance v5.7.0 üzerinden hazırlanmıştır. Farklı sürümlerde veya özelleştirilmiş dosyalarda mevcut değişikliklerin üzerine yazabilir. Kaldırmak için yedeklediğiniz `web/dist` klasörünü ve `game/nui.lua` dosyasını geri yükleyin.
