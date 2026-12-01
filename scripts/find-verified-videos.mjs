#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const OUT_FILE = path.join(process.cwd(), 'src', 'data', 'verifiedVideos.ts');
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const BRAND_CANDIDATES = [
  {
    brandId: 'ferrari',
    caption1: 'Watch Ferrari’s plug-in hybrid SF90 Stradale tear up the track with twin-turbo V8 + 3 electric motors.',
    highlights1: ['See 986 HP hybrid acceleration in action', 'Spot Ferrari’s wind-tunnel aero sculpting'],
    caption2: 'Hear the legendary twin-turbo Ferrari F40 in motion — the first road car past 200 mph!',
    highlights2: ['Classic pop-up headlights and Kevlar body', 'Raw twin-turbo V8 exhaust note'],
    directIds: ['MvVXL-vBQs0', 'daMfGYh3qck'],
    redirectUrls: [],
  },
  {
    brandId: 'toyota',
    caption1: 'Peek inside Toyota & JAXA’s pressurized Fuel-Cell Lunar Cruiser designed to drive astronauts across the Moon!',
    highlights1: ['See airless tires built for Moon craters', 'Learn how Hydrogen Fuel Cells power astronauts'],
    caption2: 'See how Toyota’s planetary gearset blends gas and electric power seamlessly!',
    highlights2: ['Watch EV Stealth mode switch to Hybrid Boost', 'See regenerative braking refill the battery'],
    directIds: ['6MGtkzYMWsM', 'RKd1u5445KU'],
    redirectUrls: [],
  },
  {
    brandId: 'mercedes',
    caption1: 'Watch the Mercedes-Benz Unimog crawl over massive rocks with its portal axles and diff locks!',
    highlights1: ['See portal axles lift the truck belly high over boulders', 'Watch 4-Low crawler gears climb steep grades'],
    caption2: 'See the sci-fi Mercedes Vision AVTR concept crab-walk sideways with glowing bionic flaps!',
    highlights2: ['Watch spherical wheels steer sideways', 'See the 33 moving bionic scales on the rear deck'],
    directIds: ['eJeOf9NK18E', 'k1gzilFv0B4', '_K2cvfmFioU', 'gKE-DTbge_g'],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGz2QmUetnlzqPCO3tTpoKFg9iu1dbdftRtKcfqvLm4zkTCXnqUkldsOSxT-1cVMQYlcBga-whZXitihUV5yoA_SaIh6bqe3n4IqBvonGjmnf4Ro6J3S6uGmUwyDXXEhHZa',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG4nQruCJi389u4K-nXQZxDQ5hziFD1-AOhCk-DzeiglCmNdgW41u3Rpx2sQcf2CW0J8QKCbmvAtjvOyenoHNrrUf_RqSy1Xnu6SrlGsJkXEYxAwPnsEhS-W8Xhe4Ybk-Os',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHRaK_yKNiXD68MZldp2-ylTsahd6YrIHiJu8wF7k4hvfUgojcjyihSFCrunzcQ_1XZinvdP4FAgT-H1qMbxJ4ucm5kyAPWvgqX0Sx7CkaXAV6Ww3p80bO9Bq35hCPc2DP4',
    ],
  },
  {
    brandId: 'porsche',
    caption1: 'See how Porsche’s 911 GT3 RS uses an F1-style active wing and 9,000 RPM flat-6!',
    highlights1: ['Watch the giant rear wing flatten and tilt on track', 'Hear the 9,000 RPM flat-6 scream'],
    caption2: 'Watch Porsche’s 1,000+ HP electric Taycan Turbo GT rocket around the track!',
    highlights2: ['See instant 0-RPM electric launch', 'Watch record-setting track cornering speed'],
    directIds: ['F3sJakKxXqs', 'XndGhIgqXh4', 'wcHcwsCwCr8', 'V0CIkSm_xTU', '9UTcNiqv56g'],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF8PZbFzkNoQaqfof-Y5QsovEv8L_g0YiMjmq6ICMvP2jxTxv2mzSTw7Ov1bajjHZVkXxEV_yCRmrHBqebHbpZi2OKqbI4Z1KWjG_9_Ham7Cu3tZNpvjqcmxOiuYigHB3Xh',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGzADKtd6fF0ATkOm-qcjSfA71Bg4kZACFAu1r44p5BNzOpD7e7V8-Ss4BxUq3i1AtYO2CPaGNM3hPalS4_HMGs6h1dJNEaqD-lUG_n9VnGecJwXReBalNNk9zKxPPSYqM=',
    ],
  },
  {
    brandId: 'lamborghini',
    caption1: 'Explore Lamborghini’s V12 supercar lineup — from classic Countach to the 1,001 HP hybrid Revuelto!',
    highlights1: ['Hear the screaming V12 engines side by side', 'Spot upward-swinging scissor doors and Y-shaped lights'],
    caption2: 'See Lamborghini’s 1,001 HP V12 Plug-In Hybrid Revuelto pushed to the limit!',
    highlights2: ['Watch three electric motors fill every shift', 'Check out stealth-fighter hexagon styling'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFIddq0fhcvYE69HUdGf3rzH3bwn4aQfgXCzAJOeeizpis3LTUBs8AwRzIuaYJLHQx9hUwY2nhZcCwf4pQuapUGkQoTA_5Rgxr3T-7bGDYoEJLtyiKjAi_WnqyAjM_7-1Wa',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHN0UDTwSwpldpC_vLBInluz3Q4Kb5XzbdHXwtDhAH4x8-zhqBTlndfSpCobTChn9T3nCYvezat1gBcT7ryhu3DqM5-x5c_4MuafAnayP7NVvtUR52i6x5ScVM13wQ69cQK',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGRignu9W7y5fbDVV6SCmH92y0bdQw14Ki3SKTJGnL17qYvNO1vwDG0Rgt8c7WiZh5VPLGlFpaXyqAEgbeak-LFBBPFrJ0RsO1xTkKjEcvAiIinIlDn7tN7YlMzWQFwVuJa',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHFjqX5G59qeOYR0Yc1EqBiNgF8C98uBMUZ7ZibBP9tuhJU0mhBOZ9AhfUVT3BUTDAWU17rx-SrPZlQRJ_vXDzYUcb-dyAi1bViwtYsKZrYjvD-xbVjEB2NUAaxhcQZW5x5',
    ],
  },
  {
    brandId: 'jeep',
    caption1: 'Watch the Plug-In Hybrid Jeep Wrangler 4xe tackle rugged red-rock Moab trails!',
    highlights1: ['See solid axles stretch over steep rocks', 'Hear quiet electric trail crawling'],
    caption2: 'Compare the 1941 Willys MB classic against the modern Jeep Wrangler off-road!',
    highlights2: ['Spot the famous 7-slot grille and flat hood', 'Watch lightweight 4x4 mud and rock climbing'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHa74ZdI2C3R1zDapl-bnIywRQ0MSpVpQC1mep2jlN1Voujj_jS4QwDNZnLwM7Xgdl-4WburPedx3Jmmt_1LF8sNf96Mc0mqXaa3-CWU5P55KrVOwL4wrQQZqKSArZjmjwp',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEOyFs-3_Y7OTkAYm64BwSv9hidmn-MTCyOHaUtni4m9koChJwct3e8hLrOt9VqbAY357B1sifaCe8azb_xJpjR_KXL8jOQ84ToqFZoc5X_xTFfh5VT2yCgE8X4wXevEnQA',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF7Aq5_zJ_FgXAoVfdb9o0Ce2eus8bEkHbnHVzdSqiy2sJB_RHJyqR-tsUNqLUGuGtJkJLlku-BF08K-nwzHZnKmQa8zq_zpej0TQKxNm9enUJxb6DacMlwl_fgTZXKm6sp',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHk3WFMlxI8j6DYOzN1KExI6wm6wf6EBQjYUkdxQtcomaB8na12vsgN42FFzXQ2GNfIvNyukcdoRbsD_xz1SCnWc0i_6hVgCOPjib5z7B3IEKZTzU-O1qlEHWzXK6nxRy4=',
    ],
  },
  {
    brandId: 'byd',
    caption1: 'Watch the 1,287 HP electric Yangwang U9 hop over obstacles with active suspension!',
    highlights1: ['See active DiSus-X suspension jump clear off the road', 'Watch four independent electric motors in action'],
    caption2: 'See BYD’s famous Blade Battery nail-penetration safety test live!',
    highlights2: ['Watch the steel nail safety test', 'See why long flat LFP blade cells stay cool'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEbvlVT52UbDnYefzdHShjyBrvmRmEsu5J3FwrH4NTsIzUePCPTEdZs09TipkVVgZRdSaDRCcj4DaePHc7fUpzlHyOFFWouIDU5vYo3DQ5umf3J6dIbhT_kmLkvJpRF6qWi',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFZxykn8HJmJnR4sq5_auTQohuCDqjCrWWLGi55HgOVmS2JJdMlFv6inN5tZQT3kCJMJZNs-jeEuAi0GtskqXvdVS7Vd8hASbf8K23szyKyfQ5C9vKh0ZgE1jiVEEa_-fQ=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHab1bhMhEPH34LIkhsGRRquwzXtaUdt_ZIASu1CbgWnd10CFKjNECpzcLq9Gw56kM_En9v7rYfRwmK15FctxX5F_HeklOWqgs_iqqpVEyyPzd--w7pgRmSDI-GrYxIBbQ=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG_mtztjyhdhBZoLCZ2GL2psKWDJFdGrZUCKt07EGp7Y9ypOa7sKK98G47XzGTXS0wnEigzbR209jAWHl_X7KS8EgO9ELyDeWenYo8GRkb85N_wM4K18MWrYHhlxscEAnxE',
    ],
  },
  {
    brandId: 'hongqi',
    caption1: 'Tour the giant Hongqi E-HS9 electric flagship with its glowing red-flag hood crest!',
    highlights1: ['Spot the illuminated red flag LED strip', 'See the seven-screen luxury cabin'],
    caption2: 'Step back in time to inspect China’s historic Hongqi CA770 state limousine!',
    highlights2: ['See the folding-fan grille and lantern taillights', 'Spot the golden sunflower steering wheel badge'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHLyMUBgr8w0ScQFAVpzb1zioIaH71QSq4SoThgRdM6bgc4zY_ZwOYtdVKcicxxJFYoP326DjquNE9IgBTA5Ep-ZS9zRkWmLOIpw6KnITeRgMd0oPLP7wiAAq_o55h-ISU=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFOAJBDlMeg6L70zziyMrr-lHx1MVABSIcgCJniI8NMnLtAqsWBrt2RLYHhGOv0T01xtSrgXwaa3mhVAdNFWsYjt8aP81VOWeAy44hnuXwoDCJctE8fyxKQf8fGcLsPIw==',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHtt7imjIVR92Zy_f5SF4BaKC1IrzJxWJmMpgztd7ivdKo-kfYEAhJlScxVmQr2ZqWVBzm6Xt83C54Y5XQYrJtb-GF46wGhQX4Ab4My0VIDBjvcN0j_VX0mbIOIhM7XArA=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHl65AzpmdQfrwuGvbK57GhMGTKw0FLUPlRXuMqimpr9C_Uw21cQtZAj6-27gDcUCIIWcfTJsNAYKtx95T_ogOeMz0dXeR_fAK4a7VDEJxTta_IFld_qTrORDGP3vIdji4=',
    ],
  },
  {
    brandId: 'tata',
    caption1: 'Watch massive 5-ton Tata Prima diesel semi-trucks race wheel-to-wheel on a Grand Prix circuit!',
    highlights1: ['See giant cargo trucks drift through corners', 'Feel massive diesel torque in action'],
    caption2: 'Explore Tata’s futuristic butterfly-door Avinya electric concept!',
    highlights2: ['See the wide lounge cabin with calm clean styling', 'Check out ultra-fast EV architecture'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEQ2UkSGFl1fXAeKBTE1k7YPatkA4-QuWUzYpcq3jUR4TaQO85AjxOEVjaAkD5CjbrPflCyHFqjOLRRcrINg7uE1kGcGHxwhJiyOp65QDM6v0Jydo5esNOHz0TbGGZpb4J6',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH13GHiHffMONt9_5fFBFIq5BcQRHdW0g19kBFHnxoCBYAu4rzNliMMk5H2pi20VkGPPxBGRcygcAiNASUMp39DV30pe85_YpnILUgTe8r5guWFjRu2wV6fDM5euWDo5QKq',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHfsLHfnuLyni9z4Q_STYYKgz1bk2_QGUWHcvD8EFCDfhzi69x21qZqwQefI-7v6DVecryrYe4dJCI1wOs-ciSY3A1OK5_Hpa7ZARsodkDc46jtAxxwAir6rVvxErvvb2lP',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGCfIqwX8kCwZY8-Qhq9iE9kjozBfg9bCCiqt3DTKZ1iWKZKEJ5nSnijYGQdYXrLiXmiNUk3hR0zSvieqqNx5o53JPXdaPVPThYTo6Q0ccaxRYvcHZC0PRKeDL1l-dCMhSR',
    ],
  },
  {
    brandId: 'scania',
    caption1: 'Hear the deep Swedish V8 rumble of Scania’s 770 HP flagship heavy hauler!',
    highlights1: ['Listen to the 16.4-liter V8 diesel torque', 'See the flat-floor Highline sleeper cab'],
    caption2: 'Watch Scania’s cabless AXL robot mining truck drive itself using radar and LiDAR!',
    highlights2: ['Notice there is no windshield or steering wheel', 'See autonomous quarry navigation'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHPEeuOCxBeftkHW1UhQuxyxyhPWWjpdTL40PQXe3LDfrvXKigL01asltM_J3vusU0RrNNX2I4NuZcN-R0IDwfJ9dvPCf7-doXW0RjOQSHYw-yyIeimcM1t10_JKXfRXdJ4',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE2oTGemxsGOTV2jNyDGv4qf3lNdN5fnpjfSkgVcxd-7yDH8_Vjd5srWt_xF9balf8jNg7xbJ9fN2n8Gtenx9j0CJcQAz-z0lgBKQrXMSe_UogdEhV0r1maCDwsy6phaJ_p',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFU4WJJkK41DFq-rbpf5VNBhN37ijQF8keIJndAwhiYU_eqkO0UBJdZCUAelgmL3Ue6NMlq-SQYkeiMhPnByryGdPb-rQ5wYYxxJIZM_snsBDsgfYJxvxrWqHJSRdtDExpu',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGIRAUNyeplmRYnD83NxgbuMeIAr2F3QuBGQ-PxsyrjIiXVINFt3f4aD0adIs5A7dgL1JIn0gRQvtfB7CrWgyK0SETuYlFkO_hppOasAr4CTMyw51KW_3l6qX-D1LD7ZP-8',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEzUCYYSA_aRgHCQyLswwgoT7muWXteQAxPFYNULbCOJmnKl93gNl8JxtinSX0LVVB20fwKgydmFN3oEYfaqjoaQv864Ap53bwY11jMJ3TcGxKQ_NYxkfvEDm591b9Do_dA',
    ],
  },
  {
    brandId: 'volvo',
    caption1: 'Watch a stock Volvo FH16 heavy truck pull a 750-ton 40-container train from a standstill!',
    highlights1: ['See extreme crawler gear ratios multiply torque', 'Watch 750 metric tons roll forward'],
    caption2: 'Learn how Volvo’s 1959 open-patent seatbelt invention saved over one million lives!',
    highlights2: ['See why Volvo gave the patent away free', 'Explore Volvo’s crash-safety story'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHz91LzK69-Aui07YvbHcHqLoAC8_f6bmgiD2giNwWoJfIRhZVp22Y5-1Y679yg7NIg26zmlYi-75Uft13TpH4AfKMO1df5kJKTpeXfUGlA0sa-S1q_lXbxCmmdawv4-9o=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHEUJhG_X50Evbu7JnQIgh695Y5a3fo-zhGh0TB5Msz28o7LrQlRua94QtzcPwKhcuiw7Js7G4xh3yMReL7dnEm4fmYWcXdI1U_Ez12OUHUUaCj5jlZbX4dEJZ9XV09m2w=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEU4u3yPRlR_wDSWl91V_CYffC_y6yTXyJ53yqBLfjCUlTP6u87_9ETIRbo1fQDvT-2v1kNwfwXCSvwjAzD3N6rykjaZ1B6AFPKJ_PU4mUmbvq7O7_lTGE-Y5d7JiFaac4s',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHayDmR21qmThstvfAk-61jDY-qfks3kU-n_lqd9DRInf3ephIcFW2TNa8NsQ1PxFCo8pJ6hNUTN5rGlJdzrM1Bn1yqWgLxPatVTcAMMQXxVH9z8XY3pZMn0tTFcjlyA7U=',
    ],
  },
  {
    brandId: 'pontiac',
    caption1: 'Take a close look at the legendary Pontiac GTO — the car that kicked off the Muscle Car era!',
    highlights1: ['Hear classic American V8 rumble', 'Spot the hood-mounted tachometer and split grille'],
    caption2: 'Discover the full story of Pontiac from 1926 glory to its 2010 retirement into Time Capsule history!',
    highlights2: ['See classic Trans Ams and Fieros', 'Understand why brands sometimes retire'],
    directIds: [],
    redirectUrls: [
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFdN8K0HNlMC-1UdXCoovpqkk0-LCvHmTz0qQSvBm2JiHcV3MHSQ5AXb-Fc6jw5kCzDXzIEGhLOU6tdqbs3_SbgjSz8RDY-pwPUP2FEfl5fKEa2KM0mCEDpsCls-h4HksY=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF3krktJ_4aIFfXb7MNAN7zTSquIadXzG3XPRZi-K71Rns73sFSRll8AdfrL1GHrW9bzoUKdgjl3pJQCeO-FXDleHTtbgRysPr8b8q0Z-KrF4VeB3WRvKCmjTGo7hmqmYxN-3cEI2P5pAk=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFub13t1sUcw6ijeNsdh3A7UMmASnZeVbvo-HpRGeG0xa925Z18hBZF4smkb4P8pd_LdlJqKgJac1BRnqfuGPYyOz3wX0TgjXXBvdW3Avh6Up--cE0KHOP7ObS2nhfMxAI=',
      'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE4HrP8NBKeirz2Z-Vls_cdBtJ8594V4ainftt5EwE4qpiKxwMqaKqWrfKz6_MclkK_3oxNqYUDwErdK7XE7F8Tu49EvnNhNA2SQLkXM64oP9lTrlRDVbq9X5df8B_IDek=',
    ],
  },
];

function extractVideoIdFromUrl(u) {
  if (!u) return null;
  const m1 = u.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (m1) return m1[1];
  const m2 = u.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (m2) return m2[1];
  const m3 = u.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (m3) return m3[1];
  const m4 = u.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
  if (m4) return m4[1];
  return null;
}

async function resolveRedirectToVideoId(redirectUrl) {
  try {
    let curr = redirectUrl;
    for (let hop = 0; hop < 4; hop++) {
      const res = await fetch(curr, {
        method: 'GET',
        redirect: 'manual',
        headers: { 'User-Agent': UA },
      });
      const loc = res.headers.get('location');
      if (!loc) break;
      const nextUrl = new URL(loc, curr).toString();
      const id = extractVideoIdFromUrl(nextUrl);
      if (id) return id;
      curr = nextUrl;
    }
  } catch {
    // ignore resolution error
  }
  return null;
}

async function verifyEmbeddableVideo(videoId) {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    const oeRes = await fetch(oembedUrl, {
      headers: { 'User-Agent': UA, Connection: 'close' },
    });
    if (!oeRes.ok) return null;
    const oeData = await oeRes.json();

    const embedRes = await fetch(`https://www.youtube.com/embed/${videoId}`, {
      headers: {
        'User-Agent': UA,
        'Accept-Language': 'en-US,en;q=0.9',
        Connection: 'close',
      },
    });
    if (!embedRes.ok) return null;
    const html = await embedRes.text();
    const blocked =
      html.includes('Video unavailable') ||
      html.includes('Playback on other websites has been disabled') ||
      html.includes('"status":"UNPLAYABLE"') ||
      html.includes('"status":"LOGIN_REQUIRED"');
    if (blocked) return null;

    const thumbRes = await fetch(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`, {
      method: 'HEAD',
      headers: { 'User-Agent': UA, Connection: 'close' },
    });
    if (!thumbRes.ok) return null;

    return {
      youtubeId: videoId,
      title: oeData.title || 'Featured Engineering Clip',
      authorName: oeData.author_name || 'YouTube',
    };
  } catch {
    return null;
  }
}

async function main() {
  const out = {};
  for (const b of BRAND_CANDIDATES) {
    const candidateIds = [...b.directIds];
    for (const rUrl of b.redirectUrls) {
      const id = await resolveRedirectToVideoId(rUrl);
      if (id && !candidateIds.includes(id)) {
        candidateIds.push(id);
      }
    }

    const verifiedList = [];
    for (const vid of candidateIds) {
      if (verifiedList.length >= 2) break;
      const verified = await verifyEmbeddableVideo(vid);
      if (verified) {
        const idx = verifiedList.length;
        verifiedList.push({
          ...verified,
          caption: idx === 0 ? b.caption1 : b.caption2,
          highlights: idx === 0 ? b.highlights1 : b.highlights2,
        });
      }
    }

    out[b.brandId] = verifiedList;
    console.log(
      `[${b.brandId}] Verified ${verifiedList.length}/2 clips:`,
      verifiedList.map((v) => `${v.youtubeId} (${v.title})`).join(' | ')
    );
  }

  const lines = [
    'export interface VerifiedVideoEntry {',
    '  youtubeId: string;',
    '  title: string;',
    '  authorName: string;',
    '  caption: string;',
    '  highlights: string[];',
    '}',
    '',
    `export const VERIFIED_VIDEOS: Record<string, VerifiedVideoEntry[]> = ${JSON.stringify(out, null, 2)};`,
    '',
  ];
  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');
  console.log('\nWrote verified videos to src/data/verifiedVideos.ts');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
