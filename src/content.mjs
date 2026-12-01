// All words on the site live here, carried over from reanrahman.photography.
// Edit this file to change copy; run `npm run build` to regenerate the site.

export const site = {
  name: 'Rean Rahman',
  title: 'Rean Rahman | Toronto Wedding Photographer & Filmmaker',
  url: 'https://reanrahman.photography',
  description: 'Hey, I’m Rean Rahman. I’ve been photographing couples, families, weddings and businesses in and around Toronto since 2023.',
  tagline: 'Wedding · Elopements · Films · Portraits',
  email: 'reanrahman@gmail.com',
  phone: '+1 647-864-2945',
  phoneHref: 'tel:+16478642945',
  whatsapp: 'https://wa.link/nntyqj',
  instagram: 'https://www.instagram.com/reanrahman.photography/',
  instagramHandle: '@reanrahman.photography',
  instagramPersonal: 'https://www.instagram.com/rean.rahman_/',
  facebook: 'https://www.facebook.com/',
  vimeo: 'https://vimeo.com/reanrahman',
  area: 'Toronto & the GTA',
  flags: ['Bangladesh', 'Canada'],
  logo: '2025/03/Rean-Rahman-Logo-Main.png',
  favicon: '2025/04/Untitled-design-1.png',
};

export const nav = [
  { href: '/', label: 'Weddings' },
  { href: '/films/', label: 'Films' },
  { href: '/portraits/', label: 'Portraits' },
  { href: '/engagement/', label: 'Engagement' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/about/', label: 'About' },
];

export const testimonials = [
  { name: 'Nazzar Ahmed', role: 'Groom', quote: 'Rean was absolutely fantastic! He captured our wedding day beautifully, from candid moments to stunning portraits. Rean’s attention to detail and ability to blend into the background made us feel at ease. The final photos were breathtaking, and we received so many compliments from family and friends. Highly recommended for anyone looking for a talented and professional photographer!' },
  { name: 'Yanah Mumtanha', role: 'Bride', quote: 'Having Rean bhai on your wedding is mental support on a different level! Not only does he take great pictures but he also offers immense support during any wedding crisis that may occur. Blends in like he’s a part of the family!!! And the pictures are beautiful while capturing the natural beauty of the bride and groom and their chemistry!! Highly recommend it!!' },
  { name: 'Antora', role: 'First Birthday Shoot', quote: 'If you’re looking for someone who combines professionalism with artistic brilliance, I highly recommend Rean. Not only he is incredibly talented, he made the whole process of working with him seamless and enjoyable. He has a natural nag for capturing authentic emotions and we are especially thrilled with the outcomes of our recent photoshoot. You can also rely on him to be timely with deliverables.' },
  { name: 'Acura Sh', role: 'Anniversary Shoot', quote: 'Highly recommend Rean’s work. We had a family photoshoot with him and he directed each member of the family uniquely. It’s tough to work with kids but Rean was masterful in making them comfortable and getting the best out of them. Moreover he got the adults to emote and smile like there wasn’t a camera around. He was very attentive to what we wanted and incorporated it beautifully. The results were impeccable. Will work with him again.. and again.' },
  { name: 'Redwan Hossain', role: 'Fitness Portfolio Shoot', quote: 'I had the pleasure of working with Rehan Bhai for a gym photoshoot, and I couldn’t be happier with the results! His professionalism and talent behind the camera really shine through in every shot. He has an amazing eye for detail and knows exactly how to capture the right angles to showcase strength, form, and personality. If you’re looking for a photographer who delivers high-quality, dynamic shots, I highly recommend Rehan!' },
  { name: 'Tharsi Sunthar', role: 'Outdoor Family Shoot', quote: 'This review is long overdue but our family had the most amazing experience with Rean this summer when we did our son’s birthday shoot along with some family pictures. Rean went above and beyond for us by creating a birthday reel for our son which was made so beautifully. Our son had only turned 2 and when he watched the reel for the first time he got emotional which shocked us. I only wish I took a reaction video. His turn around time was quick and he delivered as promised. If you’re looking for someone who can capture your family in its authenticity I would highly recommend Rean. Thank you so much again!' },
];

const license = ['I retain copyright over the photos and videos and may use them for self-promotion.', 'You own unlimited rights to print, share, and distribute them for personal use.'];
const extension = ['Hours may be extended with mutual consent.', 'Additional hours should be discussed in advance (hourly rate applies).'];
const cancellation = ['50% non-refundable retainer at the time of booking.', 'The remainder is due before the photoshoot.'];
export const weddingPolicies = [
  { title: 'Payment policy', items: ['50% non-refundable retainer at booking.', '50% remainder due two weeks before your wedding.'] },
  { title: 'Cancellation policy', items: cancellation },
  { title: 'License policy', items: license },
  { title: 'Extension policy', items: extension },
];
export const portraitPolicies = [
  { title: 'Payment policy', items: ['50% non-refundable retainer at booking.', '50% remainder due two weeks before your wedding.', 'Payments accepted via credit card or e-transfer.'] },
  { title: 'Cancellation policy', items: cancellation },
  { title: 'License policy', items: license },
  { title: 'Extension policy', items: extension },
];

export const packages = {
  photo: {
    name: 'Full-day photo package', price: '$1,500', unit: 'per day',
    included: ['10 hours of photography by me', 'Pose, lighting, and location guidance throughout the day', 'No extra charge for after-hours'],
    delivery: ['Up to 1,000 curated RAW images', '400–500 edited images', 'Digital album delivered via Google Photos & Dropbox'],
  },
  video: {
    name: 'Full-day video package', price: '$1,500', unit: 'per day',
    included: ['10 hours of videography supervised by me', 'Key moments captured: getting ready, first look, event highlights, details, décor, family, events, and speeches'],
    delivery: ['30-minute RAW video (cut into separate files)', 'One social reel focusing on the couple (40–60 seconds)', 'One social reel highlighting the day (40–60 seconds)', 'One long wedding film (up to 10 minutes), beautifully edited, including speeches and highlights'],
  },
  note: 'Extra charges apply for coverage beyond 10 hours.',
};

export const home = {
  heroImage: '2025/04/4n2a6417.jpg',
  intro: {
    title: 'Hey, I’m Rean Rahman.',
    lead: 'I’ve been photographing couples, families, and businesses in and around Toronto since 2023.',
    body: ['I call myself a hybrid storyteller—a mix of documentary and direction. My inspiration comes from the streets. Every city I visit, every place I explore, I’m out there capturing people, their stories, their energy. You’ll see that same raw, unfiltered style throughout my work.'],
    image: '2025/04/Photo-2025-06-15-10-02-13-PM.jpg',
  },
  chapters: [
    { title: 'My approach to weddings', body: ['For me, weddings are 80% candid, 20% planned. While I’ll guide you and your family for the best shots, the moments you’ll cherish most? They’re the real, unscripted ones—when you’re just being yourselves, forgetting the camera is even there.', 'Most of my couples are like me—introverted, camera-shy—so I make sure the experience feels natural and easy. That’s why I always recommend a pre-wedding shoot. It’s a chance for us to meet, take photos, practice some poses, and just have fun. No pressure, no awkwardness—just getting comfortable before the big day.'], images: ['2025/04/img06126-2.jpg', '2025/04/4n2a8008.jpg'] },
    { title: 'Photo + video, done right', body: ['Beyond photography, I run a full video production company. My videographers and in-house editors work year-round on projects for brands, startups, and events. So when you book me for both photos and videos, you’re getting a team that knows what they’re doing—and I personally oversee everything.', 'I don’t take on more than three weddings a month because quality matters. I want every couple to get my full attention, from shooting to editing to delivery.'], images: ['2025/04/503B3968-scaled.jpg', '2025/04/503B8016-1.jpg'] },
  ],
  strip: ['2025/04/4n2a6054.jpg', '2025/04/4n2a0653.jpg', '2025/04/4N2A0672-scaled.jpg', '2025/04/4N2A0420-scaled.jpg'],
  banner: '2025/04/WhatsApp-Image-2025-04-16-at-02.02.00.jpeg',
};

export const about = {
  title: 'About me',
  hello: 'Hey, I’m Rean.',
  story: ['My journey didn’t start in wedding halls or studios—it started on the streets. I spent years chasing light and emotion through street photography, capturing fleeting glances, quiet moments, and the kind of raw beauty that can’t be staged. That’s where I fell in love with people’s stories—unfiltered, unscripted.', 'After a few solo exhibitions (which got a surprising amount of media love), people started asking me to take their portraits. And eventually, their weddings. But they didn’t want the usual. No stiff poses, no overdone trends. They just wanted to live their day—fully and freely—while someone quietly made it look magical.', 'That’s where I come in.'],
  workTitle: 'What it’s like to work with me',
  work: ['I’m not the loud photographer barking directions. I’m the calm, quietly observant guy blending into the background, guiding you gently when needed, and making sure you never feel awkward in front of the camera.', 'If you’re introverted, shy, or just don’t love being the center of attention—I get it. Most of my couples feel the same way at first. And by the end of the day, they tell me it felt like hanging out with a friend who just happened to have a camera.'],
  factsTitle: 'A few things about me',
  facts: ['Over 90% of what I shoot on wedding days is candid—real moments, real emotions.', 'For intimate events (under 100 guests), I often shoot both photo and video myself.', '95% of my couples hire me for both photography and video.', 'I’m married to the love of my life, and we’re raising three wild, wonderful boys together.', 'I’m genuinely passionate about both photography and video, and I give my all to tell each couple’s story the best way I can.', 'I work with a trusted crew—3 photographers and 4 videographers I’ve collaborated with for over 2 years.', 'I have an in-house video editing team and work on brand projects, concerts, commercials, and documentaries when I’m not shooting weddings.', 'I shoot with Canon—because it just feels right.', 'I don’t overbook. Three weddings a month max. That way, each couple gets the time and care they deserve.', 'I always share RAW files. No fuss, no gatekeeping. They’re yours.'],
  images: ['2025/04/photo-2024-02-16-11-17-32-pm-scaled.jpg', '2025/04/IMG_8065-scaled.jpg', '2025/04/4N2A8808-3-scaled.jpg', '2025/04/4N2A8746-2-scaled.jpg', '2025/04/4N2A8852-scaled.jpg'],
};

export const films = {
  kicker: 'Weddings · Business · Events · Cinematography',
  title: 'From passion to production',
  intro: ['Beyond photography, I run a full-scale video production setup with in-house videographers, editors, and animators. For weddings, I lead the photography while my full-time videographer handles the motion. For small events, I often manage both — capturing timeless stills and crafting cinematic after-movies that tell the full story.', 'Whether it’s your big day, your brand launch, or a buzzing concert — I don’t just shoot videos. I create stories designed to connect, convert, and stay with you long after the moment’s passed. Every edit is supervised by me, shaped with both an artistic eye and years of content marketing experience.'],
  showreel: '1076231972',
  services: [
    { id: 'weddings', title: 'Weddings', lead: 'Cinematic storytelling with an emotional core.', body: 'For couples who want the real moments — captured with elegance, style, and heart.', list: ['Full-day & half-day wedding films', 'Social media reels', 'Multi-day cultural events', 'Drone footage', 'Multiple feedback rounds', 'RAW video files included'], price: '$1,500', cta: { label: 'See wedding details', href: '/#packages' }, story: 'Dewan & Ayateena’s reception was a rollercoaster of joy, love, and energy — they wanted it all in one film, and we delivered.', videos: ['1076229067'] },
    { id: 'business', title: 'Corporate & small business videos', lead: 'From internal AVs to content that drives views — we bring ideas to life for businesses of all sizes.', list: ['Business launch videos', 'Founder testimonials & promos', 'Internal communication / training AVs', 'Panels, talks & event recaps', 'Product features / ad content', 'RAW footage + reels included'], price: '$850', story: 'Syncoria, one of North America’s top Odoo partners, had never tried video marketing before. After seeing the impact of our first video, they booked us for 3 more roadshows — Toronto, London, and Hamilton. Safe to say, they’re hooked.', videos: ['1076310377', '1076269913', '1076271158'] },
    { id: 'concerts', title: 'Concerts & live performances', lead: 'Multi-cam. Crystal audio. Cuts that feel like you’re reliving it.', list: ['Full-length concert coverage', 'Highlight reels & trailers', 'Artist BTS / tour diaries', 'Agency collaboration ready'], price: '$650', story: 'When Arbovirus — one of Bangladesh’s biggest rock bands — reunited after 17 years for a Toronto show, we didn’t just film an after-movie. We crafted a documentary capturing their legacy, evolution, and what’s next.', videos: ['1076268510'] },
    { id: 'family-events', title: 'Premium family events', lead: 'Anniversaries, birthdays, intimate cultural moments — beautifully documented, without being intrusive.', list: ['Full event coverage', 'Highlight films + one social reel', 'Guided shoots if required', 'RAW footage delivery included'], price: '$650', priceWord: 'Starting from', story: 'With a background in marketing and sales, I get what clicks with your audience. Whether it’s a promo video, reel, testimonial, or animation — we focus on crafting the right content to drive attention and results.', videos: ['1079846966', '1076222647', '1082415592'] },
  ],
  reel: {
    title: 'The reel focus',
    lead: 'In today’s scroll-fast world, your story deserves to be seen — not just stored.',
    body: 'Every project — whether it’s a wedding, business video, or personal shoot — includes:',
    list: ['One cinematic long-form film', 'One or more social media reels designed for reach', 'Personally supervised by me, leveraging years in content strategy', 'Custom-tailored to your platform: Instagram, YouTube, TikTok, LinkedIn'],
    note: 'Reels are part of the package only for projects we shoot ourselves. We don’t edit reels for third-party footage.',
  },
};

// Film library groups, in the order the old Video Gallery page showed them,
// followed by the extra titles from the old Reels and Aftermovie pages.
export const library = [
  { id: 'wedding-reels', label: 'Wedding reels', group: 'Weddings' },
  { id: 'wedding-films', label: 'Wedding films', group: 'Weddings' },
  { id: 'concert-reels', label: 'Concert reels', group: 'Concerts' },
  { id: 'concert-films', label: 'Concert after-movies', group: 'Concerts' },
  { id: 'business-reels', label: 'Business reels', group: 'Business' },
  { id: 'business-films', label: 'Business after-movies', group: 'Business' },
  { id: 'event-reels', label: 'Event reels', group: 'Private events' },
  { id: 'event-films', label: 'Event after-movies', group: 'Private events' },
];

export const portraits = {
  title: 'Portrait sessions',
  subtitle: 'Candid, calm, and unforgettable',
  cover: '2025/06/Portrait-RR-Cover-1.6.jpg',
  heroImage: '2025/06/4n2a8846-1.jpg',
  intro: ['These are some of my favourite shoots.', 'Portrait sessions are where we slow down, connect, laugh, and create something truly personal. No hurry, no pressure — just a relaxed experience that results in beautiful, meaningful photos you’ll actually want to print and frame.', 'I don’t believe in cookie-cutter poses or rigid formats. Every couple, every family, every person has their own chemistry and story — and that deserves to be captured with care.'],
  sections: [
    { title: 'Who it’s for', list: ['Couples looking for natural engagement photos', 'Families wanting to create a timeless album', 'Professionals building a personal brand with portraits for CVs, websites, or social media'], after: 'Whether it’s just the two of you, your family, or your next career move — this session is for anyone who wants to be captured in an honest, comfortable way.', images: ['2025/06/503b5837-1.jpg', '2025/06/503b3625-1.jpg'] },
    { title: 'Where we can shoot', before: 'The vibe depends on the place — and I’m open to what feels right for you:', list: ['At your home or around your neighbourhood', 'In your favourite Toronto park', 'Among classic architecture in downtown', 'Or in a calm, quiet studio where we control the light and flow'], after: 'Studio sessions are especially great if you’re camera-shy — more room to improvise, talk, and play around without distractions.', images: ['2025/06/4n2a0137-1-1.jpg', '2025/06/4N2A1409-1-scaled.jpg'] },
    { title: 'What it’s like to shoot with me', paras: ['I get it — posing can feel awkward. You don’t need to worry about that.', 'I’ll guide you the entire time, help you feel at ease, and suggest poses that feel natural. All I ask is that you bring your best energy — I’ll take care of the rest.'], images: ['2025/06/503b5123-1-1.jpg', '2025/06/4n2a7204-1-1.jpg'] },
  ],
  details: [
    { k: 'Ideal duration', v: '1.5 to 2.5 hours' },
    { k: 'Time per location', v: '~1 hour (excluding travel time)' },
    { k: 'Best locations', v: 'Indoors (public spaces or your home), parks, or downtown buildings/streets' },
  ],
  get: { per: 'For each hour of shooting', perList: ['100 RAW photos', '50 carefully edited images'], example: 'So if you book a 3-hour session across 2 locations, you’ll receive:', exampleList: ['At least 300 RAWs', 'Between 150–200 edited images'], after: 'All candid, guided, warm — ready for large prints, photo books, or portfolios.' },
  book: { lead: 'Reach out to me directly: DM me on Instagram or Facebook, message me on WhatsApp, or just fill in the form below.', list: ['Booking is confirmed with a deposit', 'Remainder is due on the day of the shoot', 'You can reschedule once (with notice), if weather or life gets in the way'] },
  delivery: [{ k: 'All RAWs', v: 'within 7 days (via Google Photos or Dropbox)' }, { k: 'Edited photos', v: 'delivered over the next 2 weekends (within 15–21 days)' }],
  price: { from: '$350', for: 'for a 1-hour session', note: 'Longer sessions and multi-location shoots are priced accordingly.' },
  wall: ['2025/06/503B1208-1-scaled.jpg', '2025/07/503B0636-1-1-scaled.jpg', '2025/06/503b0029-1-1-1-1-scaled.jpg', '2025/06/4N2A0010-1-scaled.jpg', '2025/06/503b9264-scaled.jpg', '2025/06/photo-nov-16-2024-4-26-47-pm-scaled.jpg'],
};

export const engagement = {
  title: 'Toronto engagement photographer & GTA engagement video',
  subtitle: 'Luxury engagement photography & cinematic films',
  storyTitle: 'Your engagement story, captured properly',
  story: ['As a Toronto engagement photographer and GTA engagement videographer, I’ve worked with couples who want more than just “nice photos.”', 'Some are traveling back home for a grand wedding and want timeless engagement portraits before they leave Canada.', 'Some need save-the-date visuals, teaser films, and prints for their upcoming celebration.', 'Most couples simply want one relaxed experience together — walking through their favorite Toronto streets, exploring iconic architecture, and documenting this chapter before the wedding day begins.', 'An engagement session should feel effortless. Intentional. Elevated. Not rushed.'],
  carousel: ['2026/02/4n2a6760-1-scaled.jpg', '2026/02/4n2a8846.jpg', '2026/02/4n2a8897.jpg', '2026/02/4n2a8908.jpg', '2026/02/503b9043.jpg', '2026/02/503b9268.jpg', '2026/02/503b9288.jpg', '2026/02/503b9337-scaled.jpg', '2026/02/503b9443.jpg', '2026/02/503b9455-scaled.jpg', '2026/02/503b9715-scaled.jpg', '2026/02/503b92731.jpg', '2026/02/Photo-Oct-18-2024-3-55-44-AM-scaled.jpg', '2026/02/Photo-Oct-16-2024-4-08-52-AM-scaled.jpg', '2026/02/Photo-Oct-16-2024-4-04-59-AM-scaled.jpg', '2026/02/Photo-Oct-16-2024-3-51-02-AM-scaled.jpg', '2026/02/Photo-Oct-16-2024-3-50-59-AM-scaled.jpg', '2026/02/IMG_9728.jpg', '2026/02/Photo-Oct-18-2024-4-06-49-AM-scaled.jpg', '2026/02/Photo-Oct-18-2024-4-23-33-AM-scaled.jpg', '2026/02/Photo-Oct-25-2024-1-34-58-PM-scaled.jpg', '2026/02/Photo-Oct-25-2024-3-36-57-PM-scaled.jpg', '2026/02/Photo-Oct-25-2024-4-39-33-PM-scaled.jpg', '2026/02/Photo-Oct-25-2024-6-13-57-PM-scaled.jpg'],
  sessionTitle: 'What a proper engagement session includes',
  session: ['A professional engagement photoshoot in Toronto — especially when combining photography and video — deserves time.', 'I recommend 2 to 3 hours for a complete experience.'],
  allows: ['Explore two meaningful locations', 'Style two outfits', 'Capture both editorial and candid moments', 'Create cinematic engagement video content', 'Move slowly and naturally'],
  allowsAfter: 'When there is no pressure, the images feel refined and authentic.',
  receive: ['300+ high-resolution RAW photos', '100 professionally edited engagement portraits', 'A 3–4 minute cinematic engagement highlight film (music-video style storytelling)', 'Full gallery delivery within 2 weeks'],
  receiveAfter: 'Every image is carefully color graded in my signature style — timeless, clean, and true to emotion.',
  locationsTitle: 'Engagement shoot locations in Toronto & GTA',
  locationsLead: 'As a Toronto engagement photographer, I often recommend mixing two distinct atmospheres:',
  locations: [{ name: 'City elegance', list: ['Union Station', 'Distillery District', 'Downtown Toronto streets', 'Rooftop skyline views'] }, { name: 'Natural & romantic', list: ['Scarborough Bluffs', 'Toronto waterfront', 'Garden estates', 'Seasonal cherry blossoms'] }],
  locationsAfter: ['For winter engagement sessions, we can incorporate a luxury photography studio in Toronto for a controlled, editorial look — then step outdoors briefly for contrast.', 'I’ll guide you through selecting locations that match your aesthetic and personality.'],
  investTitle: 'Investment: Toronto engagement photo & video',
  invest: { name: 'Luxury engagement photography & cinematic film', price: '$650', note: 'all-inclusive', list: ['2–3 hour guided session', 'Two outfits + two locations', '300+ RAW images', '100 edited high-resolution photos', '3–4 minute cinematic engagement video', 'Delivery within 14 days'], after: 'Clear pricing. No hidden fees.' },
  freeTitle: 'Complimentary engagement photography with wedding booking',
  freeLead: 'When you book your full wedding photography package with us, your engagement photography session is completely complimentary.',
  free: ['This isn’t just a bonus.', 'It builds comfort, confidence, and connection before your wedding day — which directly elevates your final wedding gallery and film.', 'Many couples tell me the engagement session is what made their wedding day feel effortless in front of the camera.'],
  planTitle: 'Let’s plan your engagement session in Toronto',
  planLead: 'If you’re searching for:',
  plan: ['A Toronto engagement photographer', 'GTA engagement video coverage', 'Cinematic pre-wedding storytelling', 'Editorial yet candid couple portraits'],
  planAfter: ['You’re in the right place.', 'Fill out the inquiry form below or DM me directly on Instagram to begin planning.', 'Let’s create something timeless — before the wedding day even begins.'],
};

// Gallery groups. Every photo from the old site appears here at least once.
export const gallery = [
  { id: 'weddings', label: 'Weddings', photos: ['2025/04/4n2a6417.jpg', '2025/04/4n2a6054.jpg', '2025/04/4n2a0653.jpg', '2025/04/img06126-2.jpg', '2025/04/4N2A0420-scaled.jpg', '2025/04/4N2A0672-scaled.jpg', '2025/04/503B3968-scaled.jpg', '2025/04/4n2a8008.jpg', '2025/04/503B8016-1.jpg', '2025/04/503B8016.jpg', '2025/04/Photo-2025-06-15-10-02-13-PM.jpg', '2025/04/4n2a6054.jpg'] },
  { id: 'engagement', label: 'Engagement & proposals', from: 'engagement' },
  { id: 'portraits', label: 'Portraits & couples', photos: ['2025/06/4N2A1409-1-scaled.jpg', '2025/06/photo-oct-25-2024-6-23-10-pm-1-scaled.jpg', '2025/06/503b3625-1-1.jpg', '2025/06/503b3625-1.jpg', '2025/06/503b0029-1-1-1-1-scaled.jpg', '2025/06/503b0029-1-1-1-scaled.jpg', '2025/06/photo-nov-16-2024-4-26-47-pm-scaled.jpg', '2025/06/503b9264-scaled.jpg', '2025/06/4N2A0010-1-scaled.jpg', '2025/06/503B1208-1-scaled.jpg', '2025/06/503B5597-1-scaled.jpg', '2025/06/503b0805.jpg', '2025/06/4n2a7204-1-1.jpg', '2025/06/4n2a0137-1-1.jpg', '2025/06/4n2a9075-1.jpg', '2025/06/503b5123-1-1.jpg', '2025/06/503b5837.jpg', '2025/06/503b5837-1.jpg', '2025/06/4n2a8846-1.jpg', '2025/07/503B0636-1-1-scaled.jpg', '2026/02/4n2a6459-scaled.jpg', '2026/02/503b9074-scaled.jpg', '2026/02/503b9540.jpg', '2026/02/503b9819.jpg'] },
  { id: 'family', label: 'Family & maternity', photos: ['2026/10/4N2A0429.jpg', '2026/10/4N2A0643.jpg', '2026/10/4N2A0761.jpg', '2026/10/4N2A4437.jpg', '2026/10/4N2A4693.jpg', '2026/10/4N2A6142.jpg', '2026/10/4N2A6163.jpg', '2026/10/4N2A6258.jpg', '2026/10/4N2A6593.jpg', '2026/10/4N2A6749.jpg', '2026/10/4N2A6885-2.jpg', '2026/10/4N2A6893.jpg', '2026/10/4N2A7686.jpg', '2026/10/4N2A7708.jpg', '2026/10/503B0664.jpg', '2026/10/503B0680.jpg', '2026/10/503B2298.jpg', '2026/10/503B2351.jpg', '2026/10/503B2447.jpg', '2026/10/503B3858.jpg', '2026/10/503B4868.jpg', '2026/10/503B4999.jpg', '2026/10/503B9357.jpg', '2026/10/503B9778.jpg', '2026/10/Caroline17.png', '2026/10/EK4A2369.jpg', '2026/10/EK4A2456.jpg', '2026/10/EK4A8997.jpg', '2026/10/EK4A9110.jpg', '2026/10/EK4A9216.jpg'] },
  { id: 'cherry-blossom', label: 'Cherry blossom sessions', photos: ['2026/04/Cherry-blossoms-and-family-in-Toronto.png', '2026/04/Romantic-embrace-under-cherry-blossoms.png', '2026/04/Romantic-moment-under-cherry-blossoms.png', '2026/04/Amoureux-sous-les-cerisiers-en-fleurs.png', '2026/04/Famille-sous-les-cerisiers-en-fleurs.png', '2026/04/Séances-photo-sous-les-cerisiers-en-fleurs-2.png'] },
  { id: 'collages', label: 'Collages', photos: ['2025/04/WhatsApp-Image-2025-04-16-at-02.02.00.jpeg', '2025/06/Portrait-RR-Cover-1.6.jpg'] },
  { id: 'behind', label: 'Behind the camera', photos: ['2025/04/4N2A8852-scaled.jpg', '2025/04/4N2A8746-2-scaled.jpg', '2025/04/4N2A8808-3-scaled.jpg', '2025/04/IMG_8065-scaled.jpg', '2025/04/photo-2024-02-16-11-17-32-pm-scaled.jpg'] },
];

// Recent Instagram posts that the old site's live feed showed (links only;
// Instagram's own images expire, so the new site links out instead).
export const instagramPosts = [
  ['https://www.instagram.com/p/Db4hmKnFeB0/', 'Happy Anniversary Rusha & Samin'],
  ['https://www.instagram.com/p/DbG-rSznzA5/', 'Bridal shoot at our studio'],
  ['https://www.instagram.com/p/Dai_0rulZAq/', 'Moeez & Javaira Nikah, and the perfect light'],
  ['https://www.instagram.com/p/DZ8hgcgFVyE/', 'Charmaine on her birthday at Edward Gardens'],
  ['https://www.instagram.com/p/DYyDfhyla6c/', 'Amer | Zohra'],
  ['https://www.instagram.com/p/DVQT4QHDoA8/', 'Ridham & Parth'],
];
