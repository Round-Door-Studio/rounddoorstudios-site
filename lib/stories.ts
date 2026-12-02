/* ============================================================
   Story catalog — the ONE file you edit to grow the library.

   To reveal a story at launch: set  released: true.
   Until then it shows as a "coming soon" surprise card.

   Each episode has separate English + Mandarin audio versions;
   `audio` holds the per-language links (fill in when live).
   ============================================================ */

import type { Story } from './types';

// Story 1 is always free — used wherever the free/sample story needs to be referenced.
export const FREE_STORY_SLUG = 'frog-at-the-bottom-of-the-well';

export const STORIES: Story[] = [
  {
    num: 1, slug: 'frog-at-the-bottom-of-the-well', season: 1, released: true,
    title: { en: 'The Frog at the Bottom of the Well', simp: '井底之蛙', trad: '井底之蛙' },
    blurb: 'A little frog who is sure his well is the whole world — until a sea turtle who has seen the ocean comes to rest by the rim.',
    runtime: '12-15 min', pub: 'Jun 10, 2026', coverColor: '#5C8358',
    coverImage: '/img/covers/frog-at-the-bottom-of-the-well-square.png',
    coverImageLandscape: '/img/covers/frog-at-the-bottom-of-the-well-landscape.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/158DFYe9Wjx4AsCu7B9sL1?si=jcag9qvwTKyhxGousQbFKw',
        youtube: 'https://youtu.be/8s6AyIEjsfk',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000771985730',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/0oEiUDbeNTA17AClFESaBX?si=r6z8YZcJTfm8t1pLII7GOw',
        youtube: 'https://youtu.be/OJuRDrasjEk',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000772050133',
      },
    },
    hasBundle: true,
  },
  {
    num: 2, slug: 'qu-yuan-and-dragon-boat-festival', season: 1, released: true,
    title: { en: 'Qu Yuan and Dragonboat Festival', simp: '屈原与端午节', trad: '屈原與端午節' },
    blurb: 'The poet-minister whose love for his country gave us dragon boats, sticky-rice zongzi, and the fifth day of the fifth month.',
    runtime: '12-14 min', pub: 'June 17, 2026', coverColor: '#5B5C9D',
    coverImage: '/img/covers/quyuan-cover-SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/2HmO8RFQUbkfe1Wg0YD2DE?si=DPIDHwGiSUqJ1oNq95jfNw',
        youtube: 'https://www.youtube.com/watch?v=1Bw1DFfr2Bg',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000773116189',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/6okkTEsR8UEqexXgUstrqB?si=1U-5xXDhRV2fp3DSRsqpMg',
        youtube: 'https://www.youtube.com/watch?v=Oy1jkMYKA6Q',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000773116220',
      },
    },
    hasBundle: true,
  },
  {
    num: 3, slug: 'mend-the-sheep-pen', season: 1, released: true,
    title: { en: 'Never Too Late to Mend the Sheep Pen', simp: '亡羊补牢', trad: '亡羊補牢' },
    blurb: 'A stubborn king ignores a loyal minister\'s warnings, only to discover that even after a costly mistake, it may not be too late to make things right.', 
    runtime: '9-10 min', pub: 'June 24, 2026', coverColor: '#C4994F', coverImage: '/img/covers/fix-sheep-pen_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/3Kl8xl2CSOP3FDiaAW9ZYI?si=sW6JPV2RTGOmFcNL2HQGKg',
        youtube: 'https://youtu.be/LpsB91gnwRc',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000774033253',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/7cUUIc96Pi8iWtyK01i1DN?si=CWk4xCTaQE2g9GZbtMsXsA',
        youtube: 'https://youtu.be/oLUP8qtdYRA',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000774033252',
      },
    },
    hasBundle: true,
  },
  {
    num: 4, slug: 'fox-borrows-the-tigers-might', season: 1, released: true,
    title: { en: "The Fox Borrows the Tiger's Might", simp: '狐假虎威', trad: '狐假虎威' },
    blurb: 'A clever little fox convinces a powerful tiger that all the animals fear him, when in fact they\'re running from the tiger right behind. A witty tale about appearances, confidence, and borrowed power.', 
    runtime: '11-13 min', pub: 'Jul 1, 2026', coverColor: '#A8513A', coverImage: '/img/covers/fox-tiger-might_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/5bn9vdRcIShQ88Ap9r1clA?si=xsMnLdkTQ0yrjqehYSWatw',
        youtube: 'https://youtu.be/ZnAAKKJeM_k',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000775005297',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/1S8TKmrnGXXvmD4JvXNScj?si=QkOmiRPHQMm7kq6S5w51AA',
        youtube: 'https://youtu.be/jBIRRBZjn8Y',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000775005254',
      },
    },
    hasBundle: true,
  },
  {
    num: 5, slug: 'ma-liang-magic-brush-1', season: 1, released: true, part: 1, parts: 2,
    title: { en: 'Ma Liang and the Magic Brush · Part 1', simp: '神笔马良', trad: '神筆馬良' },
    blurb: 'A poor orphan who dreams of drawing receives a magical paintbrush that brings everything he paints to life. But when a greedy landlord tries to steal its power, Ma Liang must use his wits to protect the gift meant to help others.', 
    runtime: '17-19 min', pub: 'Jul 8, 2026', coverColor: '#9B4761', coverImage: '/img/covers/MaLiangBrushP1_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/6sGBhw1q7mFy809vQuh5in?si=Pf0nWn3oRP2mLxL2sFU5rw',
        youtube: 'https://youtu.be/zGr1pspH3T8',
        apple: 'https://podcasts.apple.com/us/podcast/s1-ep9-eng-ma-liang-and-the-magic-brush-part-1-%E7%A5%9E%E7%AC%94%E9%A9%AC%E8%89%AF-%E7%A5%9E%E7%AD%86%E9%A6%AC%E8%89%AF-%E7%AC%AC%E4%B8%80%E9%9B%86/id1896903747?i=1000775952618',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/0fJxsNvymsaZYRHWIAChPy?si=pBx2yOdlSgOn-BEi0wCbLA',
        youtube: 'https://youtu.be/6TVJ3xxxowg',
        apple: 'https://podcasts.apple.com/us/podcast/s1-ep10-%E4%B8%AD%E6%96%87-%E7%A5%9E%E7%AC%94%E9%A9%AC%E8%89%AF-%E7%A5%9E%E7%AD%86%E9%A6%AC%E8%89%AF-%E7%AC%AC%E4%B8%80%E9%9B%86-ma-liang-and-the-magic-brush-part-1/id1896903747?i=1000775954793',
      },
    },
    hasBundle: true,
  },
  {
    num: 6, slug: 'ma-liang-magic-brush-2', season: 1, released: true, part: 2, parts: 2,
    title: { en: 'Ma Liang and the Magic Brush · Part 2', simp: '神笔马良', trad: '神筆馬良' },
    blurb: 'When a greedy emperor demands Ma Liang use his magic paintbrush to make him richer, the brave boy refuses. Instead, he hatches a clever plan that leads the emperor on a voyage he\'ll never forget.', 
    runtime: '13-15 min', pub: 'Jul 15, 2026', coverColor: '#7B324A', coverImage: '/img/covers/MaLiangBrushP2_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/0QevLf9VZ4igoAVuZrETBm?si=1P0H6rljTDC4dHqEfsZ1hw',
        youtube: 'https://youtu.be/nl2DfEEDLtA',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000776904820',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/59lA500ODdzC2CaPG0n8Yo?si=UGfgAFMnTnuevJkZ1XVcxQ',
        youtube: 'https://youtu.be/6ITVp59SvHQ',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000776904920',
      },
    },
    hasBundle: true,
  },
  {
    num: 7, slug: 'dragon-gets-its-eyes', season: 1, released: true,
    title: { en: 'When the Dragon Gets Its Eyes', simp: '画龙点睛', trad: '畫龍點睛' },
    blurb: 'When a famous painter leaves his dragons unfinished, a curious crowd insists he add the final touch—unaware of the magic it might unleash.', 
    runtime: '13-15 min', pub: 'Jul 22, 2026', coverColor: '#436641', coverImage: '/img/covers/dragon-gets-eyes_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/0rkWB6K1F2hsDTXmJi2b7l?si=PwJBqCg-SXieQ8tECG_ZMw',
        youtube: 'https://youtu.be/IH0p_ItqaMQ',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000777875789',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/1PM7hFHrne8gVtiXU5b9iS?si=UxkfltoJQX255SUj_1hpqw',
        youtube: 'https://youtu.be/qkaDf88g93M',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000777876362',
      },
    },
    hasBundle: true,
  },
  {
    num: 8, slug: 'adding-feet-on-a-snake', season: 1, released: true,
    title: { en: 'Adding Feet on a Snake', simp: '画蛇添足', trad: '畫蛇添足' },
    blurb: 'A talented artist wins a jug of wine by drawing the fastest snake—but one unnecessary finishing touch costs him everything.', 
    runtime: '12-15 min', pub: 'Jul 29, 2026', coverColor: '#5C8358', coverImage: '/img/covers/snake-feet_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/55079XhjThmohQTxt2pXyR?si=frGk_LiYTdGuer0sHnTjOA',
        youtube: 'https://youtu.be/TYtNcr9u-70',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000778896702',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/3QmRRoga0idxRllwWlCcqi?si=j5Vlfd6WTI-ghMCmTnEsRw',
        youtube: 'https://youtu.be/BXDCVPfBMoA',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000778897803',
      },
    },
    hasBundle: true,
  },
  {
    num: 9, slug: 'three-morning-four-night', season: 1, released: true,
    title: { en: 'Three in the Morning, Four at Night', simp: '朝三暮四', trad: '朝三暮四' },
    blurb: 'Three acorns in the morning and four at night—or four in the morning and three at night? A troop of monkeys learns that the way something is presented isn\'t always the whole story.', 
    runtime: '10-11 min', pub: 'Aug 5, 2026', coverColor: '#8B7355', coverImage: '/img/covers/three-morn-four-night_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/06nqbx6EqVBWnSVSHOfITY?si=9c13a7ee33954fc7',
        youtube: 'https://youtu.be/Q9C0Mo7j31A',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000780100332',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/28fU1wi6c8EDMeLRUmhUxE?si=afa01df201e4420b',
        youtube: 'https://youtu.be/WRIEGDfJJqE',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000780100171',
      },
    },
    hasBundle: true,
  },
  {
    num: 10, slug: 'cowherd-and-weaver-girl-1', season: 1, released: true, part: 1, parts: 2,
    title: { en: 'The Cowherd and Weaver Girl · Part 1', simp: '牛郎织女 第一集', trad: '牛郎織女 第一集' },
    blurb: 'When a faithful old ox reveals a magical secret, a lonely cowherd meets the Weaver Girl—and a love story unlike any other begins.', 
    runtime: '9-10 min', pub: 'Aug 12, 2026', coverColor: '#5B5C9D', coverImage: '/img/covers/cowherd-weavergirl-p1_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/406YHN8Hqw3hQj5u28lPcH?si=RIqJitr5RMehPGXKiwm0pA',
        youtube: 'https://youtu.be/Pj1opEm47WE',
        apple: 'https://podcasts.apple.com/us/podcast/s1-ep19-eng-the-cowherd-and-the-weaver-girl-part-1-%E7%89%9B%E9%83%8E%E7%BB%87%E5%A5%B3-%E7%89%9B%E9%83%8E%E7%B9%94%E5%A5%B3/id1896903747?i=1000782954915',  
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/0S5GplDRydRHRYYCXbEJQK?si=_bnpql2tQEKQCAD1kVHX6g',
        youtube: 'https://youtu.be/B_Ek7iI2xAA',
        apple: 'https://podcasts.apple.com/us/podcast/s1-ep20-%E4%B8%AD%E6%96%87-%E7%89%9B%E9%83%8E%E7%BB%87%E5%A5%B3-%E7%AC%AC%E4%B8%80%E9%9B%86-%E7%9B%B8%E9%81%87-the-cowherd-and-the-weaver-girl-part-1/id1896903747?i=1000782956876',
      },
    },
    hasBundle: true,
  },
  {
    num: 11, slug: 'cowherd-and-weaver-girl-2', season: 1, released: true, part: 2, parts: 2,
    title: { en: 'The Cowherd and Weaver Girl · Part 2', simp: '牛郎织女 第二集', trad: '牛郎織女 第二集' },
    blurb: 'When the Cowherd races into the heavens to find the Weaver Girl, a river of stars and a bridge of magpies become symbols of a love that endures across the sky.', 
    runtime: '9 min', pub: 'Aug 19, 2026', coverColor: '#43447F', coverImage: '/img/covers/cowherd-weavergirl-p2_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/0PFt6eKpEnz4bEVpuupson?si=IEFzJ_WiRvmZ5ZiAxbdIjQ',
        youtube: 'https://youtu.be/HMhoHpncKeU',
        apple: 'https://podcasts.apple.com/us/podcast/s1-ep21-eng-the-cowherd-and-the-weaver-girl-part-2-%E7%89%9B%E9%83%8E%E7%BB%87%E5%A5%B3-%E7%89%9B%E9%83%8E%E7%B9%94%E5%A5%B3/id1896903747?i=1000784340800',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/6nIjy8Y3FVzvqGBm1WiiHh?si=M4nN2ew5QZSfH6_7QeQTUg',
        youtube: 'https://youtu.be/1hphCC5C5KU',
        apple: 'https://podcasts.apple.com/us/podcast/s1-ep22-%E4%B8%AD%E6%96%87-%E7%89%9B%E9%83%8E%E7%BB%87%E5%A5%B3-%E7%AC%AC%E4%BA%8C%E9%9B%86-%E9%B9%8A%E6%A1%A5%E7%9B%B8%E4%BC%9A-the-cowherd-and-the-weaver-girl-part-2/id1896903747?i=1000784342562',
      },
    },
    hasBundle: true,
  },
  {
    num: 12, slug: 'farmer-who-waited-for-the-rabbit', season: 1, released: true,
    title: { en: 'The Farmer Who Waited for the Rabbit', simp: '守株待兔', trad: '守株待兔' },
    blurb: 'A hardworking farmer gets lucky when a rabbit runs into a tree stump—but waiting for the next one may cost him everything.', 
    runtime: '13-14 min', pub: 'Aug 26, 2026', coverColor: '#A8513A', coverImage: '/img/covers/farmer-rabbit_SQ.png',
    audio: {
      en: {
        spotify: 'https://open.spotify.com/episode/1vOpNWacCxIUvddnUnxJS9?si=63uPInebRqaDLbfcPcIyyA',
        youtube: 'https://youtu.be/L3ruaj3kit4',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000786046705',
      },
      zh: {
        spotify: 'https://open.spotify.com/episode/5LKwGy39eSm2j5GFFplB1D?si=0nSRQ_I3Q5qpRmhwuI0Wsg',
        youtube: 'https://youtu.be/eYODzDhIz48',
        apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000786049500',
      },
    },
    hasBundle: true,
  },

   /* ── Season 2 ── */
  {
    num: 13, slug: 'hou-yi-shoots-nine-suns', season: 2, released: true, part: 1, parts: 2,
    title: { en: "Legend of the Mid-Autumn Festival P1: Hou Yi Shoots Nine Suns", simp: '中秋节传说 P1：后羿射日', trad: '中秋節傳說 P1：后羿射日' },
    blurb: 'When ten suns refuse to come down, heaven sends its finest archer with a red bow and one strict instruction.',
    runtime: '10-12 min', pub: 'Sep 16, 2026', coverColor: '#9B4761', coverImage: '/img/covers/story-covers-s2_SQ-1.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/4nmXoKb0a0v5twgNmImiZX?si=CQ8cOsvGTpyy-CrudD1S-g', youtube: 'https://youtu.be/dvFPf0E5pr0', apple: 'https://podcasts.apple.com/us/podcast/s2-ep1-eng-hou-yi-shoots-nine-suns-%E4%B8%AD%E7%A7%8B%E8%8A%82%E4%BC%A0%E8%AF%B4-%E7%AC%AC%E4%B8%80%E9%9B%86-%E5%90%8E%E7%BE%BF%E5%B0%84%E6%97%A5-%E4%B8%AD%E7%A7%8B%E7%AF%80%E5%82%B3%E8%AA%AA/id1896903747?i=1000790025427' },
      zh: { spotify: 'https://open.spotify.com/episode/27lgItsv8ICEOS5uKAlpqP?si=RlycKaJuTNuh5VoKdjq3xQ', youtube: 'https://youtu.be/ijzr0W-bR64', apple: 'https://podcasts.apple.com/us/podcast/s2-ep2-%E4%B8%AD%E6%96%87-%E4%B8%AD%E7%A7%8B%E8%8A%82%E4%BC%A0%E8%AF%B4-%E7%AC%AC%E4%B8%80%E9%9B%86-%E5%90%8E%E7%BE%BF%E5%B0%84%E6%97%A5-%E4%B8%AD%E7%A7%8B%E7%AF%80%E5%82%B3%E8%AA%AA-%E7%AC%AC%E4%B8%80%E9%9B%86-%E5%90%8E%E7%BE%BF%E5%B0%84%E6%97%A5-hou-yi-shoots-nine-suns/id1896903747?i=1000790025985' },
    },
    hasBundle: true,
  },
  {
    num: 14, slug: 'changer-flies-to-the-moon', season: 2, released: true, part: 2, parts: 2,
    title: { en: "Legend of the Mid-Autumn Festival P2: Chang'er Flies to the Moon", simp: '中秋节传说 P2：嫦娥奔月', trad: '中秋節傳說 P2：嫦娥奔月' },
    blurb: 'Why do we look up at the moon and eat mooncakes every Mid-Autumn Festival? The answer begins with a pill and a promise.',
    runtime: '11 min', pub: 'Sep 23, 2026', coverColor: '#7B324A', coverImage: '/img/covers/story-covers-s2_SQ-2.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/0li9i7WzBWlBG96vz0d5G6?si=gkRf0yMfR7S0fUHK9R9UXg', youtube: 'https://youtu.be/VffRSNxzkro', apple: 'https://podcasts.apple.com/us/podcast/s2-ep3-eng-change-flies-to-the-moon-%E4%B8%AD%E7%A7%8B%E8%8A%82%E4%BC%A0%E8%AF%B4-%E7%AC%AC%E4%BA%8C%E9%9B%86-%E5%AB%A6%E5%A8%A5%E5%A5%94%E6%9C%88/id1896903747?i=1000791281247' },
      zh: { spotify: 'https://open.spotify.com/episode/4DknFrCWOsKx7YqCL4sLNH?si=Fr-HBTfWTOqU69M_ONMc2A', youtube: 'https://youtu.be/g8gw6jo8qis', apple: 'https://podcasts.apple.com/us/podcast/s2-ep4-%E4%B8%AD%E6%96%87-%E4%B8%AD%E7%A7%8B%E8%8A%82%E4%BC%A0%E8%AF%B4-%E7%AC%AC%E4%BA%8C%E9%9B%86-%E5%AB%A6%E5%A8%A5%E5%A5%94%E6%9C%88-%E4%B8%AD%E7%A7%8B%E7%AF%80%E5%82%B3%E8%AA%AA-%E7%AC%AC%E4%BA%8C%E9%9B%86-%E5%AB%A6%E5%A8%A5%E5%A5%94%E6%9C%88-change-flies/id1896903747?i=1000791282225' },
    },
    hasBundle: true,
  },
  {
    num: 15, slug: 'marriage-of-the-mouses-daughter', season: 2, released: true,
    title: { en: "The Marriage of the Mouse's Daughter", simp: '老鼠嫁女儿', trad: '老鼠嫁女兒' },
    blurb: 'Who is the greatest in all the world? A tiny mouse is determined to find the mightiest husband for his daughter.',
    runtime: '13-14 min', pub: 'Sep 30, 2026', coverColor: '#436641', coverImage: '/img/covers/story-covers-s2_SQ-3.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/0Gk0fGjtI7Gp1Wu4EcKxpv?si=AvtUAeOlRXWGFIlTYOJx3g', youtube: 'https://youtu.be/hvfFcBcKbkY', apple: 'https://podcasts.apple.com/us/podcast/s2-ep5-eng-the-marriage-of-the-mouses-daughter-%E8%80%81%E9%BC%A0%E5%AB%81%E5%A5%B3%E5%84%BF-%E8%80%81%E9%BC%A0%E5%AB%81%E5%A5%B3%E5%85%92/id1896903747?i=1000792382602' },
      zh: { spotify: 'https://open.spotify.com/episode/76wZT9pEeqP6vbN5wLmImR?si=exhZp84vRhyqmAllYC-Llg', youtube: 'https://youtu.be/AOrYl57qzWs', apple: 'https://podcasts.apple.com/us/podcast/s2-ep6-%E4%B8%AD%E6%96%87-%E8%80%81%E9%BC%A0%E5%AB%81%E5%A5%B3%E5%84%BF-%E8%80%81%E9%BC%A0%E5%AB%81%E5%A5%B3%E5%85%92-the-marriage-of-the-mouses-daughter/id1896903747?i=1000792383674' },
    },
    hasBundle: true,
  },
  {
    num: 16, slug: 'stealing-a-bell-with-covered-ears', season: 2, released: true,
    title: { en: 'Stealing a Bell with Covered Ears', simp: '掩耳盗铃', trad: '掩耳盜鈴' },
    blurb: 'A young man wants the beautiful doorbell for himself, and he is certain no one has ever thought of a cleverer plan to steal it.',
    runtime: '9-10 min', pub: 'Oct 7, 2026', coverColor: '#8B7355', coverImage: '/img/covers/story-covers-s2_SQ-4.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/1qkkYt3Q5o4j9W2H9l2oax?si=O55y6q87S_CPm5qVve3xBQ', youtube: 'https://youtu.be/pY2lnoK7YgM', apple: 'https://podcasts.apple.com/us/podcast/s2-ep7-eng-stealing-a-bell-with-covered-ears-%E6%8E%A9%E8%80%B3%E7%9B%97%E9%93%83-%E6%8E%A9%E8%80%B3%E7%9B%9C%E9%88%B4/id1896903747?i=1000793655753' },
      zh: { spotify: 'https://open.spotify.com/episode/5Cduqqx0E7jAH9hE7l3TzK?si=vXSV6yrFSjekw6kjjA2qBg', youtube: 'https://youtu.be/-qsUCHjAm6I', apple: 'https://podcasts.apple.com/us/podcast/s2-ep8-%E4%B8%AD%E6%96%87-%E6%8E%A9%E8%80%B3%E7%9B%97%E9%93%83-%E6%8E%A9%E8%80%B3%E7%9B%9C%E9%88%B4-stealing-a-bell-with-covered-ears/id1896903747?i=1000793658267' },
    },
    hasBundle: true,
  },
  {
    num: 17, slug: 'bed-of-a-hundred-birds', season: 2, released: true,
    title: { en: 'The Bed of a Hundred Birds', simp: '百鸟床', trad: '百鳥床' },
    blurb: 'One small kindness on a mountain path, and every bird in the sky comes to repay it.',
    runtime: '12-14 min', pub: 'Oct 14, 2026', coverColor: '#43447F', coverImage: '/img/covers/story-covers-s2_SQ-5.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/713gcMa3HKEK748cyhMQPj?si=YQkWjE7dTV6OeZ4E-kXamg', youtube: 'https://youtu.be/ceqqjFlSlmk', apple: 'https://podcasts.apple.com/us/podcast/s2-ep9-eng-the-bed-of-a-hundred-birds-%E7%99%BE%E9%B8%9F%E5%BA%8A-%E7%99%BE%E9%B3%A5%E5%BA%8A/id1896903747?i=1000796304592' },
      zh: { spotify: 'https://open.spotify.com/episode/5LW6ZRTnGzjpJYimTeF7cP?si=g9GRYVO8QJO0u9_uePfj5A', youtube: 'https://youtu.be/FG8zbAeb23g', apple: 'https://podcasts.apple.com/us/podcast/s2-ep10-%E4%B8%AD%E6%96%87-%E7%99%BE%E9%B8%9F%E5%BA%8A-%E7%99%BE%E9%B3%A5%E5%BA%8A-the-bed-of-a-hundred-birds/id1896903747?i=1000796307045' },
    },
    hasBundle: true,
  },
  {
    num: 18, slug: 'blind-men-and-the-elephant', season: 2, released: true,
    title: { en: 'The Blind Men and the Elephant', simp: '盲人摸象', trad: '盲人摸象' },
    blurb: 'Five friends reach out to touch an elephant, and come away with five very different answers.',
    runtime: '10-11 min', pub: 'Oct 21, 2026', coverColor: '#5C8358', coverImage: '/img/covers/story-covers-s2_SQ-6.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/7qcSKWxvNgtenqsFetkoZS?si=JogRtyDTShGCTI2lJWwwVg', youtube: 'https://youtu.be/uASjfxyIUEI', apple: 'https://podcasts.apple.com/us/podcast/s2-ep11-eng-the-blind-men-and-the-elephant-%E7%9B%B2%E4%BA%BA%E6%91%B8%E8%B1%A1/id1896903747?i=1000797435001' },
      zh: { spotify: 'https://open.spotify.com/episode/1zeJyP2VSMK0znIfGS6qUt?si=pHU8qwvkQiyMBbgZwNRi_A', youtube: 'https://youtu.be/yvOb8BII1hY', apple: 'https://podcasts.apple.com/us/podcast/s2-ep12-%E4%B8%AD%E6%96%87-%E7%9B%B2%E4%BA%BA%E6%91%B8%E8%B1%A1-the-blind-men-and-the-elephant/id1896903747?i=1000797436419' },
    },
    hasBundle: true,
  },
  {
    num: 19, slug: 'auntie-tiger', season: 2, released: true,
    title: { en: 'Auntie Tiger', simp: '虎姑婆', trad: '虎姑婆' },
    blurb: 'Never open the door after dark. A folktale about the night when two sisters did.',
    runtime: '15-17 min', pub: 'Oct 28, 2026', coverColor: '#5B5C9D', coverImage: '/img/covers/story-covers-s2_SQ-7.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/6ZypyPFsdN1956ibAwEPkt?si=iyG_ljfARQyXMglUDmmWXQ', youtube: 'https://youtu.be/5ZChATqeYac', apple: 'https://podcasts.apple.com/us/podcast/s2-ep13-eng-auntie-tiger-%E8%99%8E%E5%A7%91%E5%A9%86/id1896903747?i=1000798520461' },
      zh: { spotify: 'https://open.spotify.com/episode/00xAh5hWiiIICiymqvchpc?si=eQtCFhIDTa-SVam1hE6Bdg', youtube: 'https://youtu.be/r2-_9mz1owU', apple: 'https://podcasts.apple.com/us/podcast/s2-ep14-%E4%B8%AD%E6%96%87-%E8%99%8E%E5%A7%91%E5%A9%86-auntie-tiger/id1896903747?i=1000798522527' },
    },
    hasBundle: true,
  },
  {
    num: 20, slug: 'legend-of-lady-meng-jiangnu', season: 2, released: true,
    title: { en: 'Legend of Lady Meng Jiangnu', simp: '孟姜女传说', trad: '孟姜女傳說' },
    blurb: "The Great Wall built by thousands of men came crashing down because of one woman's tears and longing.",
    runtime: '13-14 min', pub: 'Nov 4, 2026', coverColor: '#C4994F', coverImage: '/img/covers/story-covers-s2_SQ-8.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/2aKHY7djw4LdA2pdy5fvl7?si=R_7_YiPvSbaM7rH0gQfo4A', youtube: 'https://youtu.be/XnG8WrIJsno', apple: 'https://podcasts.apple.com/us/podcast/s2-ep15-eng-the-legend-of-lady-meng-jiangnu-%E5%AD%9F%E5%A7%9C%E5%A5%B3%E4%BC%A0%E8%AF%B4-%E5%AD%9F%E5%A7%9C%E5%A5%B3%E5%82%B3%E8%AA%AA/id1896903747?i=1000799809037' },
      zh: { spotify: 'https://open.spotify.com/episode/1kTIkpK6mui27iKGZ1TtLg?si=OpYFYaNJSvWi6RQlo_cKKg', youtube: 'https://youtu.be/mY6BdV_mFRE', apple: 'https://podcasts.apple.com/us/podcast/s2-ep16-%E4%B8%AD%E6%96%87-%E5%AD%9F%E5%A7%9C%E5%A5%B3%E4%BC%A0%E8%AF%B4-%E5%AD%9F%E5%A7%9C%E5%A5%B3%E5%82%B3%E8%AA%AA-the-legend-of-lady-meng-jiangnu/id1896903747?i=1000799811332' },
    },
    hasBundle: true,
  },
  {
    num: 21, slug: 'ah-qiao-and-the-silkworms', season: 2, released: true,
    title: { en: 'Ah Qiao and the Silkworms', simp: '阿巧养蚕', trad: '阿巧養蠶' },
    blurb: 'How did the first silkworms come down to the human world? A nine-year-old girl carried them home.',
    runtime: '12 min', pub: 'Nov 11, 2026', coverColor: '#A8513A', coverImage: '/img/covers/story-covers-s2_SQ-9.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/15udYGIKhFHUt5BjXxiXTK?si=jMQfU48CR-qUf4v3T47Baw', youtube: 'https://youtu.be/IkCTCTmM_Zs', apple: 'https://podcasts.apple.com/us/podcast/s2-ep17-eng-ah-qiao-and-the-silkworms-%E9%98%BF%E5%B7%A7%E5%85%BB%E8%9A%95-%E9%98%BF%E5%B7%A7%E9%A4%8A%E8%A0%B6/id1896903747?i=1000801215130' },
      zh: { spotify: 'https://open.spotify.com/episode/1ucgJIRbjzsKtnH5YtZQWw?si=nCaOh9-HQfe6gn6_5xPvGA', youtube: 'https://youtu.be/4QsOjPFMiqQ', apple: 'https://podcasts.apple.com/us/podcast/s2-ep18-%E4%B8%AD%E6%96%87-%E9%98%BF%E5%B7%A7%E5%85%BB%E8%9A%95-%E9%98%BF%E5%B7%A7%E9%A4%8A%E8%A0%B6-ah-qiao-and-the-silkworms/id1896903747?i=1000801217613' },
    },
    hasBundle: true,
  },
  {
    num: 22, slug: 'silkworm-goddess', season: 2, released: true,
    title: { en: 'The Silkworm Goddess', simp: '蚕花娘娘', trad: '蠶花娘娘' },
    blurb: 'A lonely girl makes a promise to her white horse, never thinking he might hold her to it.',
    runtime: '10-11 min', pub: 'Nov 18, 2026', coverColor: '#9B4761', coverImage: '/img/covers/story-covers-s2_SQ-10.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/0fQkUh0YxuQNy4Q3KGBFLB?si=c34f326ba38745ef', youtube: 'https://youtu.be/sffhoRZA0EE', apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000802707459' },
      zh: { spotify: 'https://open.spotify.com/episode/7JJN3TpCy9bxYTuXa5XeWf?si=ef6eae42947945c2', youtube: 'https://youtu.be/Ke2meh-p7j4', apple: 'https://podcasts.apple.com/us/podcast/the-round-door/id1896903747?i=1000802709811' },
    },
    hasBundle: true,
  },
  {
    num: 23, slug: 'nuwa-creates-people', season: 2, released: true, part: 1, parts: 2,
    title: { en: 'The Story of Nüwa P1: Nüwa Creates People', simp: '女娲故事 P1：女娲造人', trad: '女媧故事 P1：女媧造人' },
    blurb: 'The world is new and beautiful, and still one goddess cannot shake the feeling that something is missing. A Chinese mythology about the creation of people.',
    runtime: '10 min', pub: 'Nov 25, 2026', coverColor: '#7B324A', coverImage: '/img/covers/story-covers-s2_SQ-11.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/50SeacSeFneOihc7P53CwD?si=4rQMn8YLSPSNDoUT2nnMKA', youtube: 'https://youtu.be/ltczaaGH8y8', apple: 'https://podcasts.apple.com/us/podcast/s2-ep21-eng-n%C3%BCwa-creates-people-%E5%A5%B3%E5%A8%B2%E9%80%A0%E4%BA%BA-%E5%A5%B3%E5%AA%A7%E9%80%A0%E4%BA%BA/id1896903747?i=1000803988958' },
      zh: { spotify: 'https://open.spotify.com/episode/2UOGN6KVeToDxx2cmnxFuY?si=5x0Xma3sSy2d1fEDDxXfiQ', youtube: 'https://youtu.be/8gRKOGNgW_g', apple: 'https://podcasts.apple.com/us/podcast/s2-ep22-%E4%B8%AD%E6%96%87-%E5%A5%B3%E5%A8%B2%E9%80%A0%E4%BA%BA-%E5%A5%B3%E5%AA%A7%E9%80%A0%E4%BA%BA-n%C3%BCwa-creates-people/id1896903747?i=1000803991585' },
    },
    hasBundle: true,
  },
  {
    num: 24, slug: 'nuwa-mends-the-sky', season: 2, released: true, part: 2, parts: 2,
    title: { en: 'The Story of Nüwa P2: Nüwa Mends the Sky', simp: '女娲故事 P2：女娲补天', trad: '女媧故事 P2：女媧補天' },
    blurb: 'One goddess on a mission to fix the hole in the sky to save her children.',
    runtime: '9-10 min', pub: 'Dec 2, 2026', coverColor: '#436641', coverImage: '/img/covers/story-covers-s2_SQ-12.png',
    audio: {
      en: { spotify: 'https://open.spotify.com/episode/7rRz9M1RX5Br9ey9nbHe06?si=WCkDcgVeTMqklgnYFHMyDA', youtube: 'https://youtu.be/urE9z9zUFfg', apple: 'https://podcasts.apple.com/us/podcast/s2-ep23-eng-n%C3%BCwa-mends-the-sky-%E5%A5%B3%E5%A8%B2%E8%A1%A5%E5%A4%A9-%E5%A5%B3%E5%AA%A7%E8%A3%9C%E5%A4%A9/id1896903747?i=1000805261638' },
      zh: { spotify: 'https://open.spotify.com/episode/26l47WPlZJVPYdy909gCAa?si=l4asqFmvS9q7_aZKUPRphQ', youtube: 'https://youtu.be/B46Xqnfrd2c', apple: 'https://podcasts.apple.com/us/podcast/s2-ep24-%E4%B8%AD%E6%96%87-%E5%A5%B3%E5%A8%B2%E8%A1%A5%E5%A4%A9-%E5%A5%B3%E5%AA%A7%E8%A3%9C%E5%A4%A9-n%C3%BCwa-mends-the-sky/id1896903747?i=1000805264114' },
    },
    hasBundle: true,
  },
];

export function getStoryBySlug(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}

export function getReleasedStories(): Story[] {
  return STORIES.filter((s) => s.released);
}

export function getLatestReleasedStory(): Story | undefined {
  return getReleasedStories().sort((a, b) => (b.season - a.season) || (b.num - a.num))[0];
}

export function padNum(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/* ── Podcast episode numbers ──────────────────────────────────────────────────
   Each story produces two podcast episodes:
     English → odd  (num * 2 - 1)
     Mandarin → even (num * 2)
   e.g. Story 1 → podcast ep 1 (EN) + ep 2 (ZH)
        Story 2 → podcast ep 3 (EN) + ep 4 (ZH)
   ─────────────────────────────────────────────────────────────────────────── */
export function podcastEpEn(story: Story): number {
  return story.num * 2 - 1;
}

export function podcastEpZh(story: Story): number {
  return story.num * 2;
}
