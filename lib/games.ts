export type Game = {
  slug: string; title: string; genre: string; platform: string; access: string;
  description: string; year: string; size: string; requirements: string[];
  cover: string; screenshots: string[]; featured?: boolean; category: string;
  /** Official Steam store listing, when a verified Steam app ID is available. */
  storeUrl?: string;
};

// Discovery catalogue. Add publisher/store-approved access URLs when ready.
// Steam library artwork is used where a Steam app ID is available.
const steamCover = (id: string) => `https://cdn.akamai.steamstatic.com/steam/apps/${id}/library_600x900_2x.jpg`;
const steamShot = (id: string) => `https://cdn.akamai.steamstatic.com/steam/apps/${id}/library_hero.jpg`;
const fallbackCover = 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&q=85';
const makeGame = (slug:string,title:string,genre:string,year:string,appId:string,category='Action',platform='PC',access='Paid · official store'):Game => {
  const cover = appId ? steamCover(appId) : fallbackCover;
  const shot = appId ? steamShot(appId) : cover;
  return { slug,title,genre,year,platform,category,access,cover,screenshots:[shot,cover,shot],storeUrl:appId ? `https://store.steampowered.com/app/${appId}/` : undefined,size:'Varies by edition',requirements:['Check the publisher’s official system requirements','Requirements vary by edition and updates','Use the official store listing for current details'],description:`Discover ${title}, a ${genre.toLowerCase()} game. Explore its gameplay, screenshots and key details. Check the publisher or official store for current editions, system requirements, pricing and legitimate access options.` };
};

export const games: Game[] = [
  {...makeGame('grand-theft-auto-v','Grand Theft Auto V','Action · Open World','2013','271590','Action'),featured:true},
  makeGame('red-dead-redemption-2','Red Dead Redemption 2','Action · Adventure · Open World','2019','1174180','Adventure'),
  makeGame('cyberpunk-2077','Cyberpunk 2077','RPG · Open World','2020','1091500','RPG'),
  makeGame('elden-ring','Elden Ring','Action RPG','2022','1245620','RPG'),
  makeGame('hogwarts-legacy','Hogwarts Legacy','Action · Adventure','2023','990080','Adventure'),
  makeGame('god-of-war','God of War','Action · Adventure','2022','1593500','Action'),
  makeGame('god-of-war-ragnarok','God of War Ragnarök','Action · Adventure','2024','2322010','Action'),
  makeGame('marvels-spider-man-remastered','Marvel’s Spider-Man Remastered','Action · Adventure','2022','1817070','Action'),
  makeGame('marvels-spider-man-2','Marvel’s Spider-Man 2','Action · Adventure','2025','2651280','Action'),
  makeGame('ghost-of-tsushima-directors-cut','Ghost of Tsushima Director’s Cut','Action · Adventure','2024','2215430','Action'),
  makeGame('assassins-creed-valhalla','Assassin’s Creed Valhalla','Action · RPG · Open World','2022','','Adventure'),
  makeGame('assassins-creed-shadows','Assassin’s Creed Shadows','Action · Adventure','2025','3159330','Adventure'),
  makeGame('the-witcher-3-wild-hunt','The Witcher 3: Wild Hunt','RPG · Open World','2015','292030','RPG'),
  makeGame('horizon-forbidden-west','Horizon Forbidden West','Action · RPG','2024','2420110','Adventure'),
  makeGame('days-gone','Days Gone','Action · Survival','2021','1259420','Survival'),
  makeGame('call-of-duty-modern-warfare-iii','Call of Duty: Modern Warfare III','FPS · Shooter','2023','2519060','Shooter'),
  makeGame('call-of-duty-black-ops-6','Call of Duty: Black Ops 6','FPS · Shooter','2024','2933620','Shooter'),
  makeGame('call-of-duty-black-ops-7','Call of Duty: Black Ops 7','FPS · Shooter','2025','','Shooter'),
  makeGame('battlefield-2042','Battlefield 2042','FPS · Shooter','2021','1517290','Shooter'),
  makeGame('battlefield-6','Battlefield 6','FPS · Shooter','2025','2807960','Shooter'),
  makeGame('ready-or-not','Ready or Not','Tactical FPS','2023','1144200','Shooter'),
  makeGame('escape-from-tarkov','Escape from Tarkov','Extraction Shooter','2017','','Shooter'),
  makeGame('bodycam','Bodycam','Tactical FPS','2024','2406770','Shooter'),
  makeGame('insurgency-sandstorm','Insurgency: Sandstorm','Tactical FPS','2018','581320','Shooter'),
  makeGame('squad','Squad','Tactical FPS · Multiplayer','2020','393380','Shooter'),
  makeGame('hunt-showdown-1896','Hunt: Showdown 1896','Extraction Shooter','2019','594650','Shooter'),
  makeGame('hell-let-loose','Hell Let Loose','WWII · Tactical Shooter','2021','686810','Shooter'),
  makeGame('doom-eternal','DOOM Eternal','FPS · Action','2020','782330','Shooter'),
  makeGame('titanfall-2','Titanfall 2','FPS · Sci-Fi','2016','1237970','Shooter'),
  makeGame('metro-exodus','Metro Exodus','FPS · Survival','2019','412020','Shooter'),
  makeGame('forza-horizon-5','Forza Horizon 5','Open-World Racing','2021','1551360','Racing'),
  makeGame('forza-motorsport','Forza Motorsport','Racing · Simulation','2023','2440510','Racing'),
  makeGame('need-for-speed-unbound','Need for Speed Unbound','Street Racing','2022','1846380','Racing'),
  makeGame('need-for-speed-heat','Need for Speed Heat','Street Racing','2019','1222680','Racing'),
  makeGame('the-crew-motorfest','The Crew Motorfest','Open-World Racing','2023','2698940','Racing'),
  makeGame('assetto-corsa-competizione','Assetto Corsa Competizione','Racing · Simulation','2019','805550','Racing'),
  makeGame('f1-25','F1 25','Formula Racing','2025','3059520','Racing'),
  makeGame('beamng-drive','BeamNG.drive','Driving · Simulation','2015','284160','Simulation'),
  makeGame('euro-truck-simulator-2','Euro Truck Simulator 2','Truck · Simulation','2012','227300','Simulation'),
  makeGame('american-truck-simulator','American Truck Simulator','Truck · Simulation','2016','270880','Simulation'),
  makeGame('resident-evil-4-remake','Resident Evil 4 Remake','Horror · Action','2023','2050650','Horror'),
  makeGame('resident-evil-village','Resident Evil Village','Survival Horror','2021','1196590','Horror'),
  makeGame('silent-hill-2-remake','Silent Hill 2 Remake','Psychological Horror','2024','2124490','Horror'),
  makeGame('the-last-of-us-part-i','The Last of Us Part I','Action · Survival','2023','1888930','Adventure'),
  makeGame('dying-light-2-stay-human','Dying Light 2 Stay Human','Action · Survival Horror','2022','534380','Horror'),
  makeGame('dead-space-remake','Dead Space Remake','Sci-Fi Survival Horror','2023','1693980','Horror'),
  makeGame('the-outlast-trials','The Outlast Trials','Co-op Survival Horror','2024','1304930','Horror'),
  makeGame('phasmaphobia','Phasmophobia','Co-op Horror','2020','739630','Horror'),
  makeGame('sons-of-the-forest','Sons of the Forest','Survival Horror','2024','1326470','Survival'),
  makeGame('the-forest','The Forest','Survival Horror','2018','242760','Survival'),
  makeGame('dead-by-daylight','Dead by Daylight','Asymmetric Multiplayer Horror','2016','381210','Horror'),
  makeGame('ark-survival-ascended','ARK: Survival Ascended','Survival · Adventure','2023','2399830','Survival'),
  makeGame('the-sims-4','The Sims 4','Life Simulation','2014','1222670','Simulation','PC','Free to play · official base game'),
  makeGame('microsoft-flight-simulator-2024','Microsoft Flight Simulator 2024','Flight Simulation','2024','2537590','Simulation'),
  makeGame('cities-skylines-ii','Cities: Skylines II','City Builder · Simulation','2023','949230','Strategy'),
  makeGame('planet-zoo','Planet Zoo','Zoo · Management Simulation','2019','703080','Simulation'),
  makeGame('crusader-kings-iii','Crusader Kings III','Grand Strategy · RPG','2020','1158310','Strategy'),
  makeGame('civilization-vii','Civilization VII','Turn-Based Strategy','2025','1295660','Strategy'),
  makeGame('baldurs-gate-3','Baldur’s Gate 3','RPG · Turn-Based','2023','1086940','RPG'),
  makeGame('black-myth-wukong','Black Myth: Wukong','Action RPG','2024','2358720','RPG'),
  makeGame('monster-hunter-wilds','Monster Hunter Wilds','Action RPG · Hunting','2025','2246340','RPG'),
  makeGame('palworld','Palworld','Survival · Creature Collection','2024','1623730','Survival'),
  makeGame('rust','Rust','Multiplayer · Survival','2018','252490','Survival'),
  makeGame('project-zomboid','Project Zomboid','Zombie · Survival Simulation','2013','108600','Survival'),
  makeGame('mount-blade-ii-bannerlord','Mount & Blade II: Bannerlord','Action RPG · Strategy','2022','261550','Strategy')
];

export const categories = ['All','Action','Adventure','RPG','Shooter','Racing','Horror','Survival','Simulation','Strategy'];
