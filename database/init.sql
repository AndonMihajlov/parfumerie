DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS perfumes;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id            SERIAL PRIMARY KEY,
    full_name     VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role          VARCHAR(50)  NOT NULL DEFAULT 'customer',
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE perfumes (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(255)   NOT NULL,
    brand           VARCHAR(255)   NOT NULL,
    price           NUMERIC(10, 2) NOT NULL,
    category        VARCHAR(100)   NOT NULL,
    description     TEXT,
    image_url       TEXT,
    in_stock        BOOLEAN        NOT NULL DEFAULT TRUE,
    rating          NUMERIC(3, 1)  NOT NULL DEFAULT 4.5,
    volume_ml       INTEGER        NOT NULL DEFAULT 100,
    fragrance_notes TEXT,
    is_on_sale      BOOLEAN        NOT NULL DEFAULT FALSE,
    original_price  NUMERIC(10, 2),
    scent_family    VARCHAR(100),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE reviews (
    id            SERIAL PRIMARY KEY,
    perfume_id    INTEGER NOT NULL REFERENCES perfumes(id) ON DELETE CASCADE,
    reviewer_name VARCHAR(255) NOT NULL,
    rating        INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment       TEXT NOT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
--  SEED USERS
-- ============================================================
INSERT INTO users (full_name, email, password_hash, role) VALUES
('Admin',    'admin@parfumerie.com',    '$2b$10$HFiLziMYQ6ksMz1d5Y9Sgu0jLF3WzU8NwLTYYMDfc973BFwl5saFS', 'admin'),
('John Doe', 'customer@parfumerie.com', '$2b$10$DXxHxdqK9Z8SBcdDZN2MhOz0HpU300Gl./ekyHRRHKS9yP5AL28Ym', 'customer');

-- ============================================================
--  SEED PERFUMES  (40 items – local image paths)
-- ============================================================
INSERT INTO perfumes
  (name, brand, price, category, description, image_url, in_stock, rating, volume_ml,
   fragrance_notes, is_on_sale, original_price, scent_family)
VALUES

-- 1
('Chanel No.5', 'Chanel', 180.00, 'Women',
 'Chanel No.5 is the world''s most iconic fragrance, an enduring symbol of luxury and femininity since its creation in 1921. Composed by legendary perfumer Ernest Beaux, it features a revolutionary use of aldehydes to lift and amplify a radiant heart of rose and jasmine. Its clean, powdery warmth and timeless elegance have made it the best-selling perfume in history, beloved by generations of women worldwide.',
 '/images/parfemi/chanel-no5.jpg',
 TRUE, 4.9, 50,
 '{"top":"aldehyde, neroli, ylang-ylang","middle":"rose, jasmine, iris","base":"sandalwood, vetiver, musk"}',
 FALSE, NULL, 'Floral'),

-- 2
('Bleu de Chanel', 'Chanel', 135.00, 'Men',
 'Bleu de Chanel is a radically fresh and powerfully sensual woody aromatic fragrance that embodies absolute freedom for the modern man. Crafted by master perfumer Jacques Polge, it opens with a burst of citrus and dries down to a distinctive cedar and sandalwood base. Its bold yet refined character has made it one of the most celebrated masculine fragrances of the past two decades.',
 '/images/parfemi/bleu-de-chanel.jpg',
 TRUE, 4.7, 100,
 '{"top":"grapefruit, lemon, bergamot","middle":"ginger, nutmeg, jasmine","base":"sandalwood, patchouli, amber"}',
 FALSE, NULL, 'Woody'),

-- 3
('Coco Mademoiselle', 'Chanel', 118.00, 'Women',
 'Coco Mademoiselle is a free-spirited, daring fragrance that reveals a sophisticated woman who plays by her own rules. Created by Jacques Polge, it opens with bright orange and bergamot before blooming into a lush heart of rose and jasmine. A woody patchouli base gives it modern, sensual depth that lasts all day.',
 '/images/parfemi/coco-mademoiselle.jpg',
 TRUE, 4.8, 100,
 '{"top":"orange, bergamot, mandarin","middle":"rose, jasmine, mimosa","base":"patchouli, vetiver, musk"}',
 TRUE, 145.00, 'Oriental'),

-- 4
('Chance', 'Chanel', 150.00, 'Women',
 'Chanel Chance is a playful, spontaneous fragrance that captures the unexpected encounter with a happy coincidence. A burst of fresh pineapple and citrus opens this luminous floral, leading to a heart of pink pepper and hyacinth that is simultaneously modern and deeply romantic. The warm sandalwood and patchouli base anchors its exuberant spirit with an effortlessly luxurious, long-lasting sensuality.',
 '/images/parfemi/chanel-chance.jpg',
 TRUE, 4.6, 100,
 '{"top":"pineapple, bergamot, pink pepper","middle":"hyacinth, iris, jasmine","base":"patchouli, sandalwood, amber"}',
 FALSE, NULL, 'Floral'),

-- 5
('Sauvage', 'Dior', 145.00, 'Men',
 'Dior Sauvage is inspired by wide-open rocky desert landscapes and the raw, noble beauty they evoke. Created by François Demachy, it is built on Calabrian bergamot and a powerful Ambroxan base that creates a radically fresh and powerfully masculine trail. Since its 2015 launch it has become one of the most successful fragrances in the world.',
 '/images/parfemi/dior-sauvage.jpg',
 TRUE, 4.8, 100,
 '{"top":"bergamot, pepper","middle":"lavender, pink pepper, Sichuan pepper","base":"ambroxan, cedar, vetiver"}',
 FALSE, NULL, 'Fresh'),

-- 6
('J''adore', 'Dior', 130.00, 'Women',
 'Dior J''adore is an absolute floral fragrance — a luminous affirmation of femininity and desire since its iconic 1999 launch. Created by Calice Becker, it opens with a fresh fruity accord of melon and pear that blossoms into a radiant jasmine and rose heart. Its warm, sensual musky base creates a magnificent, long-lasting trail that has kept it a global bestseller for decades.',
 '/images/parfemi/dior-jadore.jpg',
 TRUE, 4.7, 100,
 '{"top":"bergamot, pear, melon","middle":"orchid, rose, jasmine","base":"blackberry, musk, amber"}',
 FALSE, NULL, 'Floral'),

-- 7
('Miss Dior', 'Dior', 95.00, 'Women',
 'Miss Dior is a radiant bouquet of feminine strength and grace, reimagined for a new generation while honoring its 75-year legacy. The fragrance opens with sparkling citrus and fresh strawberry before revealing a stunning floral heart of peony and rose. A warm base of musk and patchouli lingers delicately on the skin like a beautiful whispered secret.',
 '/images/parfemi/dior-miss-dior.jpg',
 TRUE, 4.6, 50,
 '{"top":"blood orange, strawberry, bergamot","middle":"peony, rose, lily of the valley","base":"musk, patchouli, sandalwood"}',
 TRUE, 120.00, 'Floral'),

-- 8
('Dior Homme', 'Dior', 115.00, 'Men',
 'Dior Homme is a revolutionary masculine fragrance that challenged every convention with its bold use of iris, a note traditionally considered feminine. Created by Olivier Polge, its powdery iris core is balanced by violet and lavender for a composition that is simultaneously gentle and deeply sophisticated. The patchouli and vetiver base gives it a quietly authoritative presence that commands respect without demanding attention.',
 '/images/parfemi/dior-homme.jpg',
 TRUE, 4.5, 100,
 '{"top":"bergamot, sage, lemon","middle":"iris, violet, lavender","base":"patchouli, vetiver, amber"}',
 FALSE, NULL, 'Woody'),

-- 9
('Black Orchid', 'Tom Ford', 220.00, 'Unisex',
 'Tom Ford Black Orchid is a luxurious and sensual fragrance of rich dark accords and an alluring forbidden floral heart. The dark and seductive combination of black truffle, ylang-ylang, and black orchid creates an intensely opulent experience unlike anything else. This groundbreaking fragrance represents the bold, boundary-pushing vision that defines Tom Ford''s approach to true luxury.',
 '/images/parfemi/tom-ford-black-orchid.jpg',
 TRUE, 4.8, 100,
 '{"top":"black truffle, ylang-ylang, bergamot","middle":"black orchid, lotus, dark chocolate","base":"patchouli, sandalwood, balsam"}',
 FALSE, NULL, 'Oriental'),

-- 10
('Oud Wood', 'Tom Ford', 280.00, 'Unisex',
 'Tom Ford Oud Wood is a seamless blend of rare oud wood, sandalwood, and vetiver smoothed with cardamom and warm tonka bean from the prestigious Private Blend collection. This sophisticated fragrance is built on the world''s most precious wood, creating a warm smoky signature that is utterly distinctive and deeply personal. The rarity of its ingredients and masterful composition make it one of the most coveted fragrances in the world.',
 '/images/parfemi/tom-ford-oud-wood.jpg',
 TRUE, 4.9, 50,
 '{"top":"cardamom, rosewood, Sichuan pepper","middle":"oud wood, sandalwood, vetiver","base":"tonka bean, amber, musk"}',
 FALSE, NULL, 'Woody'),

-- 11
('Lost Cherry', 'Tom Ford', 250.00, 'Unisex',
 'Tom Ford Lost Cherry is an intoxicating gourmand fragrance built around the forbidden allure of a ripe, lusty cherry wrapped in almond and tonka. An opening of dark cherry liqueur and bitter almond creates an immediate sense of delicious temptation, while a heart of Turkish rose and jasmine adds unexpected floral depth. The dry-down of sandalwood, peru balsam, and vanilla makes it impossibly addictive and dangerously memorable.',
 '/images/parfemi/tom-ford-lost-cherry.jpg',
 TRUE, 4.8, 50,
 '{"top":"cherry, bitter almond, liqueur","middle":"Turkish rose, jasmine, clove","base":"peru balsam, sandalwood, vanilla, tonka"}',
 FALSE, NULL, 'Oriental'),

-- 12
('Eros', 'Versace', 95.00, 'Men',
 'Versace Eros is an exhilarating fusion of fresh mint, Italian lemon zest, and green apple, igniting a mythic masculine adventure inspired by the Greek god of love. Its tonka bean, geranium, and vanilla heart evokes the warmth and sensuality of a Mediterranean summer night that never ends. The cedarwood and vetiver base give it a bold, long-lasting trail that ensures a powerful and unforgettable impression wherever you go.',
 '/images/parfemi/versace-eros.jpg',
 TRUE, 4.5, 100,
 '{"top":"mint, green apple, Italian lemon","middle":"tonka bean, ambroxan, geranium","base":"sandalwood, vanilla, vetiver"}',
 FALSE, NULL, 'Woody'),

-- 13
('Bright Crystal', 'Versace', 64.00, 'Women',
 'Versace Bright Crystal is a precious jewel of a fragrance, as luminous and multifaceted as a crystal gleaming in sunlight. Its delicate floral composition opens with refreshing yuzu and pomegranate, leading to a powdery magnolia and peony heart that captures the essence of radiant femininity. The warm woody amber base gives it a long-lasting, intimate warmth that is unmistakably Versace.',
 '/images/parfemi/versace-bright-crystal.jpg',
 TRUE, 4.4, 90,
 '{"top":"yuzu, pomegranate, frosted accord","middle":"peony, magnolia, lotus","base":"mahogany, amber, musk"}',
 TRUE, 80.00, 'Fresh'),

-- 14
('Dylan Blue', 'Versace', 100.00, 'Men',
 'Versace Dylan Blue is a vibrant and sensual aquatic fragrance that captures the bold, adventurous spirit of the Versace man in a Mediterranean seaside setting. An electrifying opening of grapefruit, fig leaves, and aquatic notes gives way to a heart of violet, papyrus, and patchouli that is simultaneously fresh and deeply masculine. The powerful musky base anchors this dynamic fragrance with an authoritative, sophisticated depth.',
 '/images/parfemi/versace-dylan-blue.jpg',
 TRUE, 4.4, 100,
 '{"top":"grapefruit, fig leaves, aquatic notes","middle":"violet, papyrus, patchouli","base":"incense, musks, saffron"}',
 FALSE, NULL, 'Fresh'),

-- 15
('Bloom', 'Gucci', 100.00, 'Women',
 'Gucci Bloom is an opulent floral fragrance that captures the rich, intoxicating scent of a garden overflowing in full bloom. Created by perfumer Alberto Morillas, it is built around a unique accord of tuberose, jasmine, and Rangoon creeper that feels simultaneously natural and sophisticated. The fragrance is bold, luminous, and unmistakably modern — a white floral statement for the free-spirited, confident woman.',
 '/images/parfemi/gucci-bloom.jpg',
 TRUE, 4.6, 100,
 '{"top":"neroli, ranunculus","middle":"jasmine, tuberose, rose","base":"Rangoon creeper, sandalwood, musk"}',
 FALSE, NULL, 'Floral'),

-- 16
('Guilty', 'Gucci', 84.00, 'Unisex',
 'Gucci Guilty is a fragrance for the fearless and free-spirited, those who live boldly by their own rules. It opens with a zesty combination of mandarin orange and pink pepper that creates an immediate sense of electric energy and excitement. A deep patchouli and amber base seals its seductive, unforgettable golden signature.',
 '/images/parfemi/gucci-guilty.jpg',
 TRUE, 4.4, 75,
 '{"top":"mandarin orange, pink pepper","middle":"geranium, lilac, lavender","base":"patchouli, amber, musk"}',
 TRUE, 105.00, 'Oriental'),

-- 17
('Flora Gorgeous Gardenia', 'Gucci', 110.00, 'Women',
 'Gucci Flora Gorgeous Gardenia is a luminous, joyful fragrance inspired by the timeless Gucci Flora motif and the intoxicating beauty of gardenia in full bloom. Its fresh, sparkling opening of red berries and pear gives way to a heart of white gardenia and freesia that is simultaneously innocent and alluring. The warm woody base of patchouli and sandalwood gives it a lasting, sophisticated sensuality perfectly suited to any occasion.',
 '/images/parfemi/gucci-flora-gorgeous-gardenia.jpg',
 TRUE, 4.5, 100,
 '{"top":"red berries, pear","middle":"white gardenia, freesia","base":"patchouli, sandalwood, musk"}',
 FALSE, NULL, 'Floral'),

-- 18
('1 Million', 'Paco Rabanne', 100.00, 'Men',
 'Paco Rabanne 1 Million is an opulent spicy fragrance that celebrates luxury, success, and the intoxicating thrill of seduction. Packaged in its iconic gold bar bottle, it opens with a fresh burst of blood mandarin and mint before revealing a warm heart of rose and cinnamon. Its leather and amber base gives it an undeniable masculine power that makes every entrance unforgettable.',
 '/images/parfemi/paco-rabanne-1-million.jpg',
 TRUE, 4.6, 100,
 '{"top":"blood mandarin, mint, grapefruit","middle":"rose, cinnamon, spices","base":"leather, patchouli, amber"}',
 FALSE, NULL, 'Oriental'),

-- 19
('Olympea', 'Paco Rabanne', 95.00, 'Women',
 'Paco Rabanne Olympea is a fragrance for the modern goddess — bold, sensual, and powerfully magnetic in every way. Inspired by Paco Rabanne''s futuristic vision of femininity, it combines fresh green mandarin with cashmere and vanilla for a surprising yet harmonious result. The white floral and jasmine heart creates an irresistible trail of sensuality and supreme confidence.',
 '/images/parfemi/paco-rabanne-olympea.jpg',
 TRUE, 4.5, 80,
 '{"top":"green mandarin, ginger","middle":"jasmine, white floral","base":"ambergris, cashmere, vanilla"}',
 FALSE, NULL, 'Oriental'),

-- 20
('Invictus', 'Paco Rabanne', 95.00, 'Men',
 'Paco Rabanne Invictus is a victorious, energizing fragrance that celebrates the unstoppable power and competitive spirit of the modern hero. Its electrifying opening of fresh grapefruit and sea notes immediately evokes the rush of athletic triumph and masculine confidence. The warm base of guaiac wood, patchouli, and ambergris gives it a surprisingly sophisticated depth that endures long after the race is won.',
 '/images/parfemi/paco-rabanne-invictus.jpg',
 TRUE, 4.4, 100,
 '{"top":"grapefruit, marine accord","middle":"bay laurel, jasmine hedione","base":"guaiac wood, patchouli, ambergris"}',
 FALSE, NULL, 'Fresh'),

-- 21
('Flowerbomb', 'Viktor&Rolf', 155.00, 'Women',
 'Viktor&Rolf Flowerbomb is a literal explosion of flowers — a feminine, sunny, and deeply addictive floral fragrance that has captivated millions since its legendary 2005 launch. Its opening tea and bergamot accord creates a sense of warmth and joyful anticipation before a lush heart of jasmine, rose, and freesia blooms magnificently. The lingering patchouli and vanilla base makes it one of the most long-lasting and recognizable fragrances ever created.',
 '/images/parfemi/viktor-rolf-flowerbomb.jpg',
 TRUE, 4.7, 100,
 '{"top":"bergamot, tea, osmanthus","middle":"jasmine, rose, freesia, orchid","base":"patchouli, musk, vanilla"}',
 FALSE, NULL, 'Floral'),

-- 22
('Spicebomb Extreme', 'Viktor&Rolf', 120.00, 'Men',
 'Viktor&Rolf Spicebomb Extreme is the bold, sensual evolution of the original Spicebomb, intensified with warmer and richer notes for an even more explosive impact. The opening of warm cinnamon and saffron is bold and commanding, setting the stage for a deep heart of tobacco and vanilla that is simultaneously rugged and deeply seductive. Its smoky vetiver and leather base creates a raw, masculine dry-down that becomes more complex and captivating as it evolves on warm skin throughout the day.',
 '/images/parfemi/viktor-rolf-spicebomb-extreme.jpg',
 TRUE, 4.6, 90,
 '{"top":"cinnamon, saffron, pepper","middle":"tobacco, vanilla, chili","base":"leather, vetiver, woody notes"}',
 FALSE, NULL, 'Woody'),

-- 23
('Black Opium', 'Yves Saint Laurent', 112.00, 'Women',
 'Yves Saint Laurent Black Opium is an addictive floral coffee fragrance that is intensely bold and rock at its very core. The intoxicating combination of black coffee and sweet vanilla creates a bold, unexpected accord that is instantly recognizable and utterly addictive from the first spray. White floral notes of jasmine add a feminine elegance that perfectly balances the intensity of the coffee and pepper opening.',
 '/images/parfemi/black-opium.jpg',
 TRUE, 4.7, 90,
 '{"top":"pink pepper, pear, bergamot","middle":"coffee, jasmine, bitter almond","base":"vanilla, patchouli, cedar"}',
 FALSE, NULL, 'Oriental'),

-- 24
('Libre', 'Yves Saint Laurent', 125.00, 'Women',
 'Yves Saint Laurent Libre celebrates the freedom to be oneself — bold, contradictory, and beautifully unexpected. Created by dueling perfumers to embody the tension between Parisian femininity and Moroccan masculinity, the result is a lavender and orange blossom accord that is simultaneously structured and deeply sensual. The cedar and vanilla base gives it a modern, sophisticated warmth that lingers magnificently on the skin.',
 '/images/parfemi/yves-saint-laurent-libre.jpg',
 TRUE, 4.6, 90,
 '{"top":"mandarin, petitgrain, bergamot","middle":"orange blossom, jasmine, lavender","base":"vanilla, cedar, ambergris"}',
 FALSE, NULL, 'Floral'),

-- 25
('L''Homme', 'Yves Saint Laurent', 72.00, 'Men',
 'Yves Saint Laurent L''Homme is the quintessential signature masculine fragrance — sophisticated, subtle, and undeniably chic. A refreshing blend of bergamot, ginger, and white pepper opens with a freshness that quickly reveals a violet and basil heart that is both romantic and strong. The cedar and vetiver base creates a clean, woody foundation that is approachable yet distinctly masculine.',
 '/images/parfemi/yves-saint-laurent-lhomme.jpg',
 TRUE, 4.4, 100,
 '{"top":"bergamot, ginger, white pepper","middle":"violet, basil, sage","base":"cedar, vetiver, tonka bean"}',
 TRUE, 90.00, 'Woody'),

-- 26
('Mon Paris', 'Yves Saint Laurent', 115.00, 'Women',
 'Yves Saint Laurent Mon Paris is a passionate, sensual floral fragrance that captures the intoxicating rush of falling in love in the City of Light. A tumultuous cascade of white flowers — peonies, datura, and orange blossom — creates an exhilarating, romantic opening full of irresistible contrasts. The patchouli and musk base gives it a warm, lasting sensuality that perfectly embodies the YSL woman''s bold, romantic spirit.',
 '/images/parfemi/mon-paris.jpg',
 TRUE, 4.5, 90,
 '{"top":"raspberry, strawberry, pear","middle":"peony, datura, orange blossom","base":"patchouli, ambrette, white musk"}',
 FALSE, NULL, 'Floral'),

-- 27
('Light Blue', 'Dolce&Gabbana', 65.00, 'Men',
 'Dolce & Gabbana Light Blue pour Homme is a fresh and vibrant Italian fragrance that captures the spirit of the Mediterranean. Its crisp opening of Sicilian mandarin and juniper evokes sun, sea and open air, while a clean musk and woody base give it a confident, masculine finish.',
 '/images/parfemi/dolce-gabbana-light-blue.jpg',
 TRUE, 4.5, 100,
 '{"top":"Sicilian lemon, apple, cedar","middle":"bamboo, jasmine, white rose","base":"cedar, musk, amber"}',
 TRUE, 80.00, 'Fresh'),

-- 28
('The One', 'Dolce&Gabbana', 95.00, 'Men',
 'Dolce & Gabbana The One is a rich, sensual oriental fragrance that perfectly captures the spirit of the sophisticated, self-assured modern man. The blend of grapefruit, coriander, and basil creates an elegant Mediterranean opening that is both bold and refined. A warm amber, cedar, and tobacco base gives it a timeless, deeply masculine character with a memorable, long-lasting trail.',
 '/images/parfemi/dolce-gabbana-the-one.jpg',
 TRUE, 4.5, 100,
 '{"top":"grapefruit, coriander, basil","middle":"ginger, orange blossom, cardamom","base":"amber, cedar, tobacco"}',
 FALSE, NULL, 'Oriental'),

-- 29
('K', 'Dolce&Gabbana', 90.00, 'Men',
 'Dolce & Gabbana K is a bold, earthy fragrance that captures the rugged beauty of Mediterranean nature and the unyielding power of the modern king. The opening of cardamom and juniper creates an aromatic, resinous character that is immediately masculine and commanding. A cedarwood and vetiver base rooted in the Italian landscape gives it an authoritative, lasting presence.',
 '/images/parfemi/dolce-gabbana-k.jpg',
 FALSE, 4.3, 100,
 '{"top":"cardamom, juniper, bergamot","middle":"geranium, sage, leather","base":"cedarwood, vetiver, labdanum"}',
 FALSE, NULL, 'Woody'),

-- 30
('Armani Code', 'Giorgio Armani', 100.00, 'Men',
 'Giorgio Armani Code is a seductive and sophisticated fragrance that perfectly embodies the Armani vision of powerful modern masculinity. Its elegant combination of bergamot, lemon, and star anise creates a compelling opening that evolves into an intimate olive blossom heart. The tonka bean and labdanum base gives it a warm, deeply addictive depth that has made it one of Armani''s most beloved fragrances for over twenty years.',
 '/images/parfemi/giorgio-armani-armani-code.jpg',
 TRUE, 4.6, 110,
 '{"top":"bergamot, lemon, star anise","middle":"sage, olive blossom","base":"tonka bean, Virginia cedar, labdanum"}',
 FALSE, NULL, 'Oriental'),

-- 31
('Sì', 'Giorgio Armani', 110.00, 'Women',
 'Giorgio Armani Sì is a luminous and thoroughly modern fragrance that celebrates the Italian woman''s inner strength, elegance, and boundless grace. Created by Christine Nagel and Loc Dong, it opens with an unexpected combination of blackcurrant and orange blossom that is simultaneously crisp and opulent. Its cashmere wood and vanilla base gives it a warm, enveloping quality that feels like the softest luxury fabric against warm skin.',
 '/images/parfemi/armani-si.jpg',
 FALSE, 4.7, 100,
 '{"top":"blackcurrant, raspberry","middle":"freesia, rose, mandarin","base":"vanilla, amber, cashmere wood"}',
 FALSE, NULL, 'Floral'),

-- 32
('Acqua di Giò', 'Giorgio Armani', 115.00, 'Men',
 'Giorgio Armani Acqua di Giò is an undisputed icon of fresh marine masculinity, inspired by the azure waters and lush nature of the Mediterranean island of Pantelleria. Since its landmark 1996 launch, its seamless blend of bergamot, neroli, and jasmine has made it one of the most universally beloved fragrances ever created for men. The patchouli and cedar base gives it a subtle earthy depth that perfectly balances its bright, aquatic, sun-drenched character.',
 '/images/parfemi/armani-acqua-di-gio.jpg',
 TRUE, 4.6, 100,
 '{"top":"bergamot, neroli, green tangerine","middle":"jasmine, rosemary, persimmon","base":"patchouli, cedar, musk"}',
 FALSE, NULL, 'Fresh'),

-- 33
('Privé Rose d''Arabie', 'Giorgio Armani', 240.00, 'Unisex',
 'Giorgio Armani Privé Rose d''Arabie is an exceptional fragrance from the prestigious Privé collection, inspired by the timeless beauty of the Arabian rose and the warm, opulent spirit of the Middle East. It opens with a magnificent accord of rose absolute and oud that is simultaneously traditional and strikingly modern in its execution. The warm base of benzoin, amber, and musk creates a deeply sensual and richly complex signature that lingers on the skin for hours.',
 '/images/parfemi/prive-rose-d''arabie.jpg',
 TRUE, 4.8, 100,
 '{"top":"rose absolute, pink pepper","middle":"oud, Bulgarian rose","base":"benzoin, amber, musk"}',
 FALSE, NULL, 'Floral'),

-- 34
('Eternity', 'Calvin Klein', 60.00, 'Unisex',
 'Calvin Klein Eternity is a clean, fresh, and deeply romantic fragrance that has been a symbol of timeless love since its beautiful creation in 1988. Inspired by a diamond ring found by Calvin Klein in an antique store, it embodies the eternal nature of love, commitment, and partnership. Its harmonious blend of green notes, white florals, and warm sandalwood creates a fragrance that is simultaneously romantic and effortlessly modern.',
 '/images/parfemi/calvin-klein-eternity.jpg',
 TRUE, 4.3, 100,
 '{"top":"green notes, mandarin, freesia","middle":"white lily, muguet, carnation","base":"sandalwood, amber, musk"}',
 TRUE, 75.00, 'Floral'),

-- 35
('CK One', 'Calvin Klein', 65.00, 'Unisex',
 'Calvin Klein CK One is the groundbreaking unisex fragrance that defined a generation and changed the fragrance industry forever when it launched in 1994. Its revolutionary concept of a shared fragrance for men and women captured the democratic, free-spirited zeitgeist of the 1990s, and its clean citrus freshness has never lost its appeal. The simple yet brilliant approach to shared luxury makes it as relevant and compelling today as it was three decades ago.',
 '/images/parfemi/calvin-klein-one.jpg',
 TRUE, 4.3, 100,
 '{"top":"bergamot, pineapple, cardamom","middle":"jasmine, violet, lily of the valley","base":"sandalwood, musk, amber"}',
 FALSE, NULL, 'Citrus'),

-- 36
('Obsession', 'Calvin Klein', 78.00, 'Men',
 'Calvin Klein Obsession for Men is a bold and commanding oriental fragrance built on a deep, aromatic core. Its powerful opening of mandarin and spices gives way to a rich heart, while the base of vanilla, sandalwood, and musk delivers an intensely warm and long-lasting finish.',
 '/images/parfemi/calvin-klein-obsession.jpg',
 FALSE, 4.2, 100,
 '{"top":"mandarin, aldehydes, bergamot","middle":"jasmine, rose, spices","base":"vanilla, sandalwood, musk, amber"}',
 FALSE, NULL, 'Oriental'),

-- 37
('Her', 'Burberry', 90.00, 'Women',
 'Burberry Her is a vibrant, utterly contemporary fragrance that perfectly captures the bold, unconventional spirit of London''s young, modern women. Created by master perfumer Francis Kurkdjian, it opens with an unexpected burst of berry and blackcurrant that is fresh, exciting, and unmistakably London. The violet and jasmine heart gives it a feminine sophistication, while the ambergris and musk base provides a warm, lasting sensuality.',
 '/images/parfemi/burberry-her.jpg',
 TRUE, 4.4, 100,
 '{"top":"blueberry, blackberry, strawberry","middle":"jasmine, violet, freesia","base":"musk, amber, ambergris"}',
 FALSE, NULL, 'Floral'),

-- 38
('Mr. Burberry', 'Burberry', 68.00, 'Men',
 'Burberry Mr. Burberry is an aromatic woody fragrance that celebrates the unconventional spirit and authentic British masculinity of the modern man. The unexpected pairing of spearmint and elderflower in the opening creates a fascinating, genuinely distinctive character that evolves beautifully on the skin. A sophisticated base of cedar and sandalwood rooted in the earthy British landscape gives it a lasting, distinguished quality that is quintessentially Burberry.',
 '/images/parfemi/mr-burberry.jpg',
 TRUE, 4.3, 100,
 '{"top":"spearmint, elderflower, cardamom","middle":"birch, geranium, marjoram","base":"cedar, sandalwood, guaiac wood"}',
 TRUE, 85.00, 'Woody'),

-- 39
('La Vie Est Belle', 'Lancôme', 98.00, 'Women',
 'Lancôme La Vie Est Belle — life is beautiful — is an iris gourmand fragrance that celebrates the beauty of everyday life with extraordinary joy, optimism, and sensuality. Its unique iris praline accord combines the refined sophistication of precious iris with the comforting sweetness of praline for a surprisingly elegant and entirely original result. The patchouli and vanilla base gives it a warmth and exceptional persistence that makes every single day feel like a special occasion.',
 '/images/parfemi/la-vie-est-belle.jpg',
 TRUE, 4.6, 75,
 '{"top":"blackcurrant, pear","middle":"iris, jasmine, orange blossom","base":"praline, vanilla, patchouli"}',
 FALSE, NULL, 'Floral'),

-- 40
('For Her', 'Narciso Rodriguez', 110.00, 'Women',
 'Narciso Rodriguez For Her is a deeply sensual and quietly revolutionary fragrance that created the skin-close musk genre when it launched in 2003. The unique combination of clean, intimate musk with an orange flower and rose heart creates a fragrance that smells subtly different on every person''s skin — personal, addictive, and impossible to forget. Its sophisticated restraint and quiet, magnetic power make it one of the most genuinely influential fragrances of the modern era.',
 '/images/parfemi/narciso-rodriguez-for-her.jpg',
 TRUE, 4.5, 100,
 '{"top":"rose, peach, osmanthus","middle":"musk, orange flower","base":"sandalwood, amber, vanilla, oakmoss"}',
 FALSE, NULL, 'Floral');


-- ============================================================
--  REVIEWS  (3 per perfume, IDs 1–40)
-- ============================================================
INSERT INTO reviews (perfume_id, reviewer_name, rating, comment, created_at) VALUES
(1,'Emma L.',5,'The most iconic fragrance ever created. A single spray transports me to another era of glamour and refinement.',NOW()-INTERVAL'45 days'),
(1,'Sophie W.',5,'My grandmother wore this and now I do too. A thread connecting generations — pure timeless luxury.',NOW()-INTERVAL'20 days'),
(1,'Marie B.',4,'Absolutely classic. It took a few wearings to fully appreciate its depth, but now I''m completely addicted.',NOW()-INTERVAL'7 days'),
(2,'James R.',5,'The freshest, most refined mens fragrance I have ever smelled. I get compliments every single time I wear it.',NOW()-INTERVAL'60 days'),
(2,'Lucas M.',5,'Bought this on a whim and it completely replaced my entire collection. Cedar and citrus in perfect harmony.',NOW()-INTERVAL'30 days'),
(2,'Noah T.',4,'A true classic for men. Longevity could be slightly better on my skin but the scent itself is extraordinary.',NOW()-INTERVAL'10 days'),
(3,'Olivia H.',5,'This is pure sophistication in a bottle. I wear it daily and have received more compliments than with any other fragrance.',NOW()-INTERVAL'55 days'),
(3,'Charlotte D.',5,'The opening citrus blast gives way to the most beautiful rose and jasmine heart. Absolutely stunning on the skin.',NOW()-INTERVAL'25 days'),
(3,'Ava S.',4,'Elegant, feminine and long-lasting. On sale this is an absolute steal — stock up while you can!',NOW()-INTERVAL'3 days'),
(4,'Isabella P.',5,'Chance is joyful, fresh and impossibly chic. I wear it for dates and it always sparks a conversation.',NOW()-INTERVAL'50 days'),
(4,'Mia C.',4,'The pineapple and bergamot opening is delightful and unlike anything else I own. Very uplifting and sunny.',NOW()-INTERVAL'22 days'),
(4,'Layla F.',5,'Beautifully balanced. The dry-down is warm and comforting. Worth every penny for a true Chanel experience.',NOW()-INTERVAL'8 days'),
(5,'Ethan K.',5,'Sauvage is the definitive modern masculinity in a bottle. Wild, fresh, powerful, and impossibly addictive.',NOW()-INTERVAL'70 days'),
(5,'Mason G.',5,'I have gone through four bottles. The bergamot opening is electrifying and the ambroxan dry-down is pure magnetism.',NOW()-INTERVAL'35 days'),
(5,'Oliver B.',4,'Incredibly versatile. Equally at home in a board meeting or on a night out. A true modern icon.',NOW()-INTERVAL'12 days'),
(6,'Amelia V.',5,'J''adore is the gold standard for feminine florals. Its radiant, luminous trail makes me feel genuinely beautiful.',NOW()-INTERVAL'65 days'),
(6,'Harper W.',5,'A fragrance that genuinely lives up to its name. Silage is incredible and it lasts all day.',NOW()-INTERVAL'28 days'),
(6,'Evelyn R.',4,'Classic, feminine, and effortlessly elegant. The jasmine heart is breathtaking. A bottle I will always have.',NOW()-INTERVAL'6 days'),
(7,'Grace T.',5,'Miss Dior is the perfect fragrance for a young, modern woman — fresh and flirty yet undeniably chic.',NOW()-INTERVAL'40 days'),
(7,'Nora J.',5,'The strawberry and peony opening is absolutely gorgeous. Light enough for daily wear but memorable for special occasions.',NOW()-INTERVAL'18 days'),
(7,'Abigail M.',4,'Feminine and vibrant. On sale this is extraordinary value for such a prestigious Dior fragrance.',NOW()-INTERVAL'4 days'),
(8,'Daniel H.',5,'Revolutionary. The iris heart is genuinely unlike any other masculine fragrance. Elegant yet completely unmistakable.',NOW()-INTERVAL'58 days'),
(8,'Matthew L.',4,'Sophisticated and understated. Perfect for formal occasions where you want to smell distinctive without being loud.',NOW()-INTERVAL'27 days'),
(8,'Elijah C.',5,'Dior Homme changed how I think about fragrance. Challenging, beautiful, and deeply memorable.',NOW()-INTERVAL'9 days'),
(9,'Aria N.',5,'Dark, mysterious and impossibly glamorous. Black Orchid is a statement fragrance that turns heads everywhere.',NOW()-INTERVAL'75 days'),
(9,'Riley S.',5,'A true collector''s piece. The complexity — dark chocolate, orchid, incense — is endlessly fascinating.',NOW()-INTERVAL'32 days'),
(9,'Eleanor F.',4,'Rich and opulent. Best worn in cooler months when the warmth of the notes can really unfurl beautifully.',NOW()-INTERVAL'11 days'),
(10,'Samuel K.',5,'The absolute pinnacle of luxury fragrance. Oud Wood is worth every penny — smooth, smoky, and utterly unique.',NOW()-INTERVAL'80 days'),
(10,'Joseph A.',5,'I have tried many oud fragrances and this remains the benchmark. Complex, warm and incredibly long-lasting.',NOW()-INTERVAL'40 days'),
(10,'Hannah B.',4,'Stunning craftsmanship. It starts woody and smoky and evolves into something warm and deeply personal.',NOW()-INTERVAL'14 days'),
(11,'Zoe L.',5,'Dangerously addictive. The cherry and almond accord is absolutely intoxicating without ever being too sweet.',NOW()-INTERVAL'48 days'),
(11,'Emma W.',5,'Lost Cherry is the most complimented fragrance I own. Rich, playful, and impossibly beautiful on the skin.',NOW()-INTERVAL'21 days'),
(11,'Sophia R.',4,'Stunning gourmand fragrance. Perfect for cold evenings when you want to smell like dessert and luxury combined.',NOW()-INTERVAL'5 days'),
(12,'Liam F.',5,'Eros is a powerhouse. The fresh mint opening over vanilla and sandalwood is irresistible. A modern classic.',NOW()-INTERVAL'62 days'),
(12,'Aiden P.',4,'Great sillage and longevity. My girlfriend says this is her favourite scent on me — that''s the highest praise.',NOW()-INTERVAL'29 days'),
(12,'Logan D.',5,'Bold, fresh and masculine without being aggressive. Versace has created something truly special here.',NOW()-INTERVAL'10 days'),
(13,'Mia T.',5,'Bright Crystal is the most wearable, universally loved fragrance I own. Fresh, feminine and effortlessly pretty.',NOW()-INTERVAL'52 days'),
(13,'Charlotte K.',4,'Light and sparkling — perfect for warm days and casual occasions. Great value on sale too!',NOW()-INTERVAL'24 days'),
(13,'Olivia J.',5,'The yuzu and peony opening is simply gorgeous. Feminine without being overpowering, and very long-lasting.',NOW()-INTERVAL'7 days'),
(14,'Noah A.',5,'Dylan Blue is the best value aquatic fragrance available. Fresh, masculine and incredibly versatile.',NOW()-INTERVAL'58 days'),
(14,'James H.',4,'The violet and fig leaf combination is really distinctive. Stands out from typical aquatics in the best possible way.',NOW()-INTERVAL'26 days'),
(14,'Lucas B.',5,'A daily driver I keep returning to. The incense and musk base elevates it above the typical fresh category.',NOW()-INTERVAL'9 days'),
(15,'Isabella W.',5,'The most beautiful white floral fragrance I have ever smelled. Gucci Bloom feels like walking through a living garden.',NOW()-INTERVAL'55 days'),
(15,'Ava L.',5,'Rich, opulent and completely unique. The tuberose note is stunning — heady but never overwhelming.',NOW()-INTERVAL'23 days'),
(15,'Grace C.',4,'A luxurious floral statement. Lasts beautifully on my skin throughout the entire day with no need to reapply.',NOW()-INTERVAL'8 days'),
(16,'Harper M.',5,'Guilty is everything its name promises — bold, seductive and completely unapologetic. Wonderful on sale.',NOW()-INTERVAL'44 days'),
(16,'Evelyn S.',4,'The mandarin and patchouli combo is beautifully balanced. A versatile fragrance that works from day to evening.',NOW()-INTERVAL'19 days'),
(16,'Amelia G.',5,'My go-to evening fragrance. The amber base lingers magnificently and the sillage is impressive.',NOW()-INTERVAL'6 days'),
(17,'Nora P.',5,'Flora Gorgeous Gardenia is fresh, feminine and effortlessly pretty. The gardenia note is rendered beautifully.',NOW()-INTERVAL'50 days'),
(17,'Abigail H.',4,'Light and sparkling with lovely longevity. I layer it with the matching body lotion for an incredible all-day result.',NOW()-INTERVAL'22 days'),
(17,'Aria K.',5,'Perfectly captures the spirit of the Gucci Flora motif — delicate, feminine and full of sunny Italian joy.',NOW()-INTERVAL'7 days'),
(18,'Ethan W.',5,'1 Million is one of the sexiest fragrances for men ever created. The leather and amber dry-down is magnetic.',NOW()-INTERVAL'68 days'),
(18,'Mason T.',4,'A classic for a reason. The cinnamon and mandarin opening is bold and the dry-down is long-lasting and impressive.',NOW()-INTERVAL'31 days'),
(18,'Oliver J.',5,'Every time I wear this I receive compliments. The gold bar bottle is iconic and the juice inside matches it.',NOW()-INTERVAL'12 days'),
(19,'Riley W.',5,'Olympea is the fragrance of a goddess — warm, magnetic and completely addictive from first spray to dry-down.',NOW()-INTERVAL'47 days'),
(19,'Eleanor D.',5,'The vanilla and ambergris combination is absolutely gorgeous. A truly modern oriental that wears beautifully.',NOW()-INTERVAL'20 days'),
(19,'Zoe B.',4,'Sensual and feminine with incredible longevity. The mandarin opening is fresh but the base is where it really shines.',NOW()-INTERVAL'5 days'),
(20,'Samuel R.',5,'Invictus smells like victory — fresh, energizing and unmistakably masculine. Perfect before or after the gym.',NOW()-INTERVAL'60 days'),
(20,'Joseph L.',4,'The grapefruit and marine opening is invigorating and the guaiac wood base gives it real staying power.',NOW()-INTERVAL'27 days'),
(20,'Daniel M.',5,'A surprisingly sophisticated sports fragrance. The dry-down has real depth and complexity. Excellent value.',NOW()-INTERVAL'9 days'),
(21,'Layla S.',5,'Flowerbomb deserves every bit of its legendary status. The most compliment-worthy fragrance I have ever owned.',NOW()-INTERVAL'72 days'),
(21,'Emma P.',5,'It genuinely explodes in a beautiful burst of florals. The patchouli base gives it incredible longevity.',NOW()-INTERVAL'34 days'),
(21,'Sophie A.',4,'Rich, lush, and intoxicating. Best worn in cooler months when the warmth really amplifies the floral heart.',NOW()-INTERVAL'11 days'),
(22,'James V.',5,'Spicebomb Extreme is the ultimate autumn/winter fragrance for men. Warm, spicy, and dangerously seductive.',NOW()-INTERVAL'58 days'),
(22,'Lucas N.',5,'The tobacco and vanilla core is executed brilliantly. It evolves beautifully over hours into something truly special.',NOW()-INTERVAL'25 days'),
(22,'Noah W.',4,'Perfect for cold evenings. The saffron and cinnamon opening is bold and the leather dry-down is gorgeous.',NOW()-INTERVAL'8 days'),
(23,'Isabella T.',5,'Black Opium is the most addictive fragrance I own. That coffee and vanilla accord is absolutely intoxicating.',NOW()-INTERVAL'65 days'),
(23,'Mia H.',5,'Bold, edgy, and completely irresistible. I have lost count of how many bottles I have gone through.',NOW()-INTERVAL'30 days'),
(23,'Charlotte R.',4,'Incredibly unique and memorable. The coffee note is unexpected but it works brilliantly with the white florals.',NOW()-INTERVAL'10 days'),
(24,'Ava N.',5,'Libre is a masterpiece of modern perfumery. The lavender-orange blossom accord is revolutionary and stunning.',NOW()-INTERVAL'55 days'),
(24,'Grace L.',5,'Strong, confident and effortlessly chic — just like the YSL woman it represents. Excellent longevity.',NOW()-INTERVAL'23 days'),
(24,'Harper B.',4,'The cedar and ambergris base anchors it beautifully. A bold statement fragrance that rewards the confident wearer.',NOW()-INTERVAL'7 days'),
(25,'Ethan D.',5,'L''Homme is the benchmark masculine fragrance for a reason. Sophisticated, versatile and timelessly elegant.',NOW()-INTERVAL'70 days'),
(25,'Mason A.',4,'The bergamot and cedar combination is clean and refined. On sale this is exceptional value for a YSL classic.',NOW()-INTERVAL'32 days'),
(25,'Oliver R.',5,'Perfect for work and formal occasions. Never overdone, always impeccably stylish. A gentleman''s fragrance.',NOW()-INTERVAL'11 days'),
(26,'Evelyn K.',5,'Mon Paris is romance bottled. The raspberry and peony opening is gorgeous and the patchouli base is deeply sensual.',NOW()-INTERVAL'48 days'),
(26,'Amelia F.',5,'This fragrance tells a love story from first spray to dry-down. Incredibly romantic and beautifully long-lasting.',NOW()-INTERVAL'21 days'),
(26,'Nora C.',4,'Flirty, feminine and full of beautiful contrasts. Perfect for date nights and special evenings out.',NOW()-INTERVAL'6 days'),
(27,'Riley M.',5,'Light Blue is liquid sunshine. The Sicilian lemon opening is incredibly fresh and it lasts surprisingly well.',NOW()-INTERVAL'62 days'),
(27,'Eleanor T.',5,'My summer fragrance ritual for fifteen years. Nothing captures Mediterranean warmth like Light Blue.',NOW()-INTERVAL'28 days'),
(27,'Zoe W.',4,'Fresh, clean and universally appealing. On sale this is an absolute bargain for such an iconic fragrance.',NOW()-INTERVAL'9 days'),
(28,'Samuel S.',5,'The One truly deserves its name. Rich, sensual and sophisticated — a masterclass in masculine oriental fragrance.',NOW()-INTERVAL'60 days'),
(28,'Joseph P.',5,'That tobacco and amber dry-down is simply extraordinary. Long-lasting, warm, and incredibly seductive.',NOW()-INTERVAL'26 days'),
(28,'Daniel K.',4,'A grown-up, complex fragrance for the man who has outgrown basic aquatics. Rewarding and genuinely unique.',NOW()-INTERVAL'8 days'),
(29,'Liam H.',5,'K is bold and earthy with a beautifully distinctive character. The cardamom and vetiver combination is stunning.',NOW()-INTERVAL'55 days'),
(29,'Aiden W.',4,'Powerful and masculine with real depth. Excellent silage and longevity — it announces your presence impressively.',NOW()-INTERVAL'24 days'),
(29,'Logan T.',4,'Distinctive and bold without being aggressive. A great choice for men who want something genuinely different.',NOW()-INTERVAL'7 days'),
(30,'James C.',5,'Armani Code is the definitive seduction fragrance. The olive blossom and tonka dry-down is impossibly attractive.',NOW()-INTERVAL'68 days'),
(30,'Lucas G.',5,'I have worn this for over a decade and never grown tired of it. A timeless masculine classic.',NOW()-INTERVAL'33 days'),
(30,'Noah K.',4,'Sophisticated, long-lasting and universally appealing. The bergamot and star anise opening is uniquely distinctive.',NOW()-INTERVAL'10 days'),
(31,'Isabella A.',5,'Sì is the most beautiful cashmere woody floral I have ever experienced. Effortlessly elegant in every way.',NOW()-INTERVAL'58 days'),
(31,'Mia L.',5,'The blackcurrant note is unexpectedly gorgeous. It gives this a freshness that elevates it above typical florals.',NOW()-INTERVAL'27 days'),
(31,'Charlotte N.',4,'Worth the premium price completely. The vanilla and cashmere base is the most comforting, luxurious dry-down.',NOW()-INTERVAL'9 days'),
(32,'Ethan S.',5,'The most versatile masculine fragrance ever made. Acqua di Gio belongs in every man''s collection without question.',NOW()-INTERVAL'75 days'),
(32,'Mason B.',5,'A quarter century old and still absolutely unmatched in the aquatic category. Fresh, clean and deeply satisfying.',NOW()-INTERVAL'38 days'),
(32,'Oliver H.',4,'The marine accord and bergamot is a genuinely transportive combination. I smell the Mediterranean every time.',NOW()-INTERVAL'13 days'),
(33,'Aria T.',5,'Rose d''Arabie is extraordinary — the rose and oud combination is opulent, complex and deeply beautiful.',NOW()-INTERVAL'52 days'),
(33,'Riley N.',5,'The most luxurious fragrance I own. This Privé gem justifies every penny with its stunning raw materials.',NOW()-INTERVAL'22 days'),
(33,'Eleanor B.',4,'Rich, deep and beautifully complex. Remarkable longevity and a sillage that fills a room elegantly.',NOW()-INTERVAL'7 days'),
(34,'Zoe M.',5,'Eternity smells like the concept of love itself — clean, bright, romantic and completely timeless.',NOW()-INTERVAL'65 days'),
(34,'Emma K.',4,'On sale this is phenomenal value for such a classic. The white florals and sandalwood make a beautiful pairing.',NOW()-INTERVAL'29 days'),
(34,'Sophie T.',4,'Fresh, green and endlessly wearable. Perfect for everyday use and especially lovely in spring.',NOW()-INTERVAL'10 days'),
(35,'Samuel D.',5,'CK One is a cultural landmark and still smells incredible. Nothing captures that 90s freedom quite like this.',NOW()-INTERVAL'70 days'),
(35,'Joseph W.',4,'The bergamot and cardamom opening is vibrant and the clean musk dry-down is as satisfying as ever.',NOW()-INTERVAL'33 days'),
(35,'Daniel G.',4,'Timeless unisex freshness. Light, clean and completely inoffensive yet somehow still completely distinctive.',NOW()-INTERVAL'11 days'),
(36,'Layla A.',4,'Obsession is a bold 80s classic that has genuinely stood the test of time. Rich, warm and deeply feminine.',NOW()-INTERVAL'60 days'),
(36,'Emma H.',4,'The vanilla and sandalwood base is indulgent and long-lasting. A vintage feel that remains surprisingly modern.',NOW()-INTERVAL'25 days'),
(36,'Sophie B.',3,'Very strong — a little goes a long way. Best for evening wear in cold weather when you want maximum impact.',NOW()-INTERVAL'8 days'),
(37,'Charlotte T.',5,'Burberry Her is London in a bottle — quirky, vibrant and completely unique. The berry opening is stunning.',NOW()-INTERVAL'55 days'),
(37,'Ava B.',5,'I adore the blueberry note — completely unexpected and utterly delightful. A truly modern British fragrance.',NOW()-INTERVAL'24 days'),
(37,'Grace S.',4,'Feminine, playful and surprisingly complex. The ambergris base gives it a beautiful warmth.',NOW()-INTERVAL'7 days'),
(38,'Liam K.',5,'Mr. Burberry is a quiet statement of effortless British style. The spearmint and elder flower opening is genius.',NOW()-INTERVAL'62 days'),
(38,'Aiden F.',5,'On sale this is exceptional value. Classic, wearable and unmistakably British in the best possible way.',NOW()-INTERVAL'28 days'),
(38,'Logan R.',4,'The cedar and sandalwood base is warm and lasting. A fragrance for the man who dresses well but doesn''t shout.',NOW()-INTERVAL'9 days'),
(39,'Isabella S.',5,'La Vie Est Belle truly makes life beautiful. The iris praline is the most comforting, joyful accord imaginable.',NOW()-INTERVAL'70 days'),
(39,'Mia G.',5,'My signature fragrance for three years. I get stopped and asked what I''m wearing almost every week.',NOW()-INTERVAL'35 days'),
(39,'Charlotte B.',4,'Warm, sweet and deeply feminine. The patchouli base stops it from being too sugary — perfectly balanced.',NOW()-INTERVAL'12 days'),
(40,'Ava J.',5,'For Her is the most intimate, skin-like fragrance I have ever encountered. It genuinely smells like a better version of me.',NOW()-INTERVAL'55 days'),
(40,'Grace R.',5,'The musk is clean, personal and absolutely addictive. I have worn this for seven years without ever tiring of it.',NOW()-INTERVAL'22 days'),
(40,'Harper K.',4,'Quietly revolutionary. The orange flower and musk pairing is minimalist but endlessly sophisticated.',NOW()-INTERVAL'6 days');
