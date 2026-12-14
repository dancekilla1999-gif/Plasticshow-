// СГЕНЕРИРОВАНО scripts/prepare-video.mjs — не редактировать вручную.
export type VideoMeta = { w: number; h: number; seconds: number; kb: number };

export const VIDEO_MANIFEST = {
  "apalle": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 3343
  },
  "aziya": {
    "w": 720,
    "h": 1280,
    "seconds": 9,
    "kb": 1845
  },
  "bal-anastasiya": {
    "w": 720,
    "h": 1280,
    "seconds": 20,
    "kb": 4063
  },
  "balerina-shou-balet": {
    "w": 720,
    "h": 1280,
    "seconds": 20,
    "kb": 3262
  },
  "barokko": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 1976
  },
  "bogini": {
    "w": 720,
    "h": 1280,
    "seconds": 20,
    "kb": 3527
  },
  "devushka-v-bokale": {
    "w": 720,
    "h": 1280,
    "seconds": 35,
    "kb": 3751
  },
  "dikie-zemli": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 4233
  },
  "disko": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2524
  },
  "feniks": {
    "w": 720,
    "h": 1280,
    "seconds": 8,
    "kb": 1790
  },
  "fil-gud": {
    "w": 1280,
    "h": 720,
    "seconds": 12,
    "kb": 1337
  },
  "gaga": {
    "w": 720,
    "h": 1280,
    "seconds": 10,
    "kb": 812
  },
  "getsbi": {
    "w": 1280,
    "h": 720,
    "seconds": 7,
    "kb": 352
  },
  "gladiatory": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2241
  },
  "gretsiya": {
    "w": 720,
    "h": 1280,
    "seconds": 20,
    "kb": 4214
  },
  "gzhel": {
    "w": 1920,
    "h": 1080,
    "seconds": 15,
    "kb": 8588
  },
  "hero-landscape": {
    "w": 1600,
    "h": 900,
    "seconds": 16,
    "kb": 4374
  },
  "hero-portrait": {
    "w": 506,
    "h": 900,
    "seconds": 12,
    "kb": 3267
  },
  "ironiya-sudby": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2436
  },
  "kabare": {
    "w": 720,
    "h": 1280,
    "seconds": 9,
    "kb": 1499
  },
  "kombinatsiya": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2450
  },
  "matritsa": {
    "w": 720,
    "h": 1280,
    "seconds": 9,
    "kb": 827
  },
  "nimfy": {
    "w": 720,
    "h": 1280,
    "seconds": 19,
    "kb": 3951
  },
  "novyy-god": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 4179
  },
  "ofishl": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 2547
  },
  "otel": {
    "w": 720,
    "h": 1280,
    "seconds": 20,
    "kb": 4206
  },
  "pakahontas": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2453
  },
  "pozhary": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 3282
  },
  "rok": {
    "w": 720,
    "h": 1280,
    "seconds": 19,
    "kb": 3846
  },
  "rozy-tsvety": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2377
  },
  "rus": {
    "w": 720,
    "h": 1280,
    "seconds": 20,
    "kb": 4160
  },
  "shah-i-mat": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2400
  },
  "shardzha": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2585
  },
  "silver": {
    "w": 720,
    "h": 1280,
    "seconds": 12,
    "kb": 2478
  },
  "snezhnye-korolevy": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 2992
  },
  "tatu": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 4227
  },
  "venom-vumen": {
    "w": 1280,
    "h": 720,
    "seconds": 12,
    "kb": 596
  },
  "yelloustoun": {
    "w": 720,
    "h": 1280,
    "seconds": 9,
    "kb": 2056
  },
  "zov-vorona": {
    "w": 1280,
    "h": 720,
    "seconds": 20,
    "kb": 3800
  }
} as const satisfies Record<string, VideoMeta>;

export type VideoKey = keyof typeof VIDEO_MANIFEST;
