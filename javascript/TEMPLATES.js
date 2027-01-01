export const templates = Object.freeze({
    JSON_LD: {
        HOME: `{
            "@context": "https://schema.org",
            "@type": "{TYPE}",
            "@id": "https://hunterreborn.crecraftstudios.com/#software",
            "name": "{NAME}",
            "alternateName": [
                "Hunter Reborn theHunter Classic",
                "theHunter Reborn",
                "HR",
                "theHunter Classic Revival",
                "theHunter Revival"
            ],
            "url": "{URL}",
            "logo": "https://hunterreborn.crecraftstudios.com/images/icon.png",
            "description": "{DESCRIPTION}",
            "disambiguatingDescription": "{DIS-DESCRIPTION}",
            "publisher": {
                "@type": "Organization",
                "name": "CreCraft Studios"
            },
            "applicationCategory": "GameApplication",
            "operatingSystem": "Windows"
        }`,
        OTHER: `{
            "@context": "https://schema.org",
            "@type": "{TYPE}",
            "@id": "{URL}#webpage",
            "name": "{NAME}",
            "url": "{URL}",
            "description": "{DESCRIPTION}",
            "inLanguage": "en-AU",
            "isPartOf": {
                "@type": "WebSite",
                "name": "Hunter Reborn",
                "url": "https://hunterreborn.crecraftstudios.com/"
            }
        }`,
        NEWS_ARTICLE: `{
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "@id": "{URL}#article",
            "headline": "{NAME}",
            "description": "{DESCRIPTION}",
            "datePublished": "{PUBLISH-DATE}",
            "dateModified": "{PUBLISH-DATE}",
            "inLanguage": "en-AU",
            "author": {
                "@type": "Organization",
                "name": "CreCraft Studios"
            },
            "publisher": {
                "@type": "Organization",
                "name": "CreCraft Studios",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://hunterreborn.crecraftstudios.com/images/icon.png"
                }
            },
            "url": "{URL}",
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "{URL}"
            },
            "isPartOf": {
                "@type": "WebSite",
                "name": "Hunter Reborn",
                "url": "https://hunterreborn.crecraftstudios.com/"
            }
        }`
    },

    FEED: `<div class="container">
                <div style="overflow: hidden; width: 100%; height: 551px; z-index: 999; position: relative;">
                    <div class="menu-main-title">
                        <h1 class="hr-title hc-colour">Hunter Reborn</h1>
                        <a href="/hunt" data-redirect-url="https://github.com/CreCraft-Studios/HunterRebornLauncher/releases" data-needs-launcher="true" data-account-required="true">
                            <button type="button" class="btn btn-custom btn-start-game hc-btn-colour"
                                style="width: 200px; font-size: 15pt;" id="btn-play">
                                Play
                            </button>
                        </a>
                        <p>Keep the hunt alive</p>
                    </div>
                    <video playsinline autoplay muted loop>
                        <source src="https://static-hr.crecraftstudios.com/static/img/landing_page_video.webm"
                            type="video/webm">
                    </video>
                </div>
                <div class="feed-txt">
                    <br>
                    <br>
                    <h1>Welcome to Hunter Reborn – Keep the Hunt Alive!</h1>

                    <p>
                        <strong>Hunter Reborn is a community-driven project dedicated to preserving and continuing the classic hunting experience of theHunter Classic.</strong>
                        Developed independently by CreCraft Studios, Hunter Reborn brings the familiar world of classic hunting back to life, giving players the opportunity to explore, hunt, and enjoy the wilderness once again.
                    </p>

                    <p>
                        Development began in July 2026, with Hunter Reborn officially launching on <strong>13 November 2026</strong>.
                        Built from the ground up, this unofficial project aims to preserve the spirit of the original game while providing a platform for future improvements, new features, and community-driven development.
                    </p>

                    <br>
                    <h2>Explore the World of theHunter Classic</h2>

                    <p>
                        Step into the wilderness and experience a variety of hunting environments across <strong>12 huntable reserves and 51 huntable species</strong>.
                        From tracking deer through dense forests to pursuing bears and other wildlife, there's always something waiting to be discovered.
                    </p>

                    <p>
                        Hunter Reborn offers several ways to experience the hunt. Explore the reserves on foot, travel through the wilderness in a drivable Jeep, or find the perfect vantage point using a tree stand.
                        Set up a tent or ground blind, prepare your equipment, and wait for the perfect opportunity.
                    </p>

                    <p>
                        Whether you're a seasoned hunter or just getting started, there's plenty to discover.
                    </p>

                    <br>
                    <h2>Hunting Equipment, Weapons &amp; Ammunition</h2>

                    <p>
                        Choosing the right equipment is an important part of every successful hunt.
                        Hunter Reborn features an in-game store where you can explore available weapons, ammunition, optics, hunting equipment, and other items.
                    </p>

                    <p>
                        Not sure which ammunition works with your rifle, or which species can be hunted with a particular weapon?
                        Our store provides useful compatibility information to help you make informed equipment choices before heading into the wilderness.
                    </p>

                    <br>
                    <h2>Hunter Reborn Features</h2>

                    <ul>
                        <li><strong>12 Huntable Reserves</strong> – Explore a variety of hunting environments.</li>
                        <li><strong>51 Huntable Species</strong> – Discover a diverse selection of wildlife.</li>
                        <li><strong>Drivable Vehicles</strong> – Take a Jeep into the wilderness and explore the reserves.</li>
                        <li><strong>Bird Hunting</strong> – Experience hunting beyond traditional big-game species.</li>
                        <li><strong>Deer Hunting</strong> – Track and pursue a variety of deer species.</li>
                        <li><strong>Bear Hunting</strong> – Head into the wilderness in search of bears.</li>
                        <li><strong>Hunting Equipment</strong> – Use tents, tree stands, and ground blinds to prepare for your hunts.</li>
                        <li><strong>Singleplayer Gameplay</strong> – Enjoy the hunting experience at your own pace.</li>
                    </ul>

                    <br>
                    <h2>Store Prices &amp; Harvest Rewards</h2>

                    <p>
                        Hunter Reborn features an adjusted in-game economy to make progression work without the original game's premium currency and mission reward systems.
                    </p>

                    <p>
                        All original em$ prices have been removed, with store prices converted from em$ to gm$ at a rate of <strong>1 em$ = 10 gm$</strong>.
                    </p>

                    <p>
                        Harvest rewards have also been adjusted. Current payouts are calculated using <strong>CSS × 2.5</strong>, helping compensate for the absence of missions and their associated rewards.
                    </p>

                    <p>
                        When missions are introduced in a future update, this increased harvest payout multiplier will be removed, and harvest rewards will return to their normal CSS values.
                    </p>

                    <br>
                    <h2>An Unofficial Community Preservation Project</h2>

                    <p>
                        Hunter Reborn is independently developed by CreCraft Studios and is not affiliated with, endorsed by, or associated with the original developers or publishers of theHunter Classic.
                    </p>

                    <p>
                        Our mission is simple: keep the classic hunting experience accessible, preserve what made the original game special, and continue building upon it for the future.
                    </p>

                    <p>
                        <strong>The hunt doesn't have to end. Welcome to Hunter Reborn!</strong>
                    </p>
                </div>
            </div>`,

    NEWS: `<h1 class="hr-menu-title" id="news-title-main">LATEST NEWS</h1>
            <div class="container">
                <div id="container-news">
                    <div style="display: flex; justify-content: center;">
                        <div class="spinner-border" style="width: 100px; height: 100px; color:#f9370d;"></div>
                    </div>
                </div>
            </div>`,

    NEWS_WORKER_LATEST: `<h1 class="hr-menu-title" id="news-title-main">LATEST NEWS</h1>
            <div class="container">
                <div id="container-news" class="pre-loaded">
                    {CONTENT}
                </div>
            </div>`,

    NEWS_WORKER_ARTICLE: `<h1 class="hr-menu-title news-title news" id="news-title-main">{TITLE}</h1>
            <div class="container">
                <div id="container-news" class="pre-loaded">
                    {CONTENT}
                </div>
            </div>`,


    STORE: `<h3 class="hr-menu-title">STORE</h3>
            <div class="store-layout">
                <div class="row">
                    <div class="toolbar" id="store-sidebar"></div>
                    <div class="store-content" id="store-catalog">
                        <div id="store-items"></div>
                        <div class="btn-toolbar" style="justify-content: center !important;" role="toolbar">
                            <div class="btn-group me-2" role="group" id="store-btn-group"></div>
                        </div>
                    </div>
                    <div class="store-content" id="store-item-display">
                        <div class="item-display">
                            <div class="item-display-inner">
                                <div class="item-display-img-holder">
                                    <img src="" class="item-display-img">
                                    <div class="item-display-btn">
                                        <button type="button" style="margin: 0;" class="btn btn-primary store-btn-buy hc-btn-colour"
                                            data-item-id="">BUY</button>
                                    </div>
                                </div>
                                <h1 class="item-display-name"></h1>
                                <div class="item-display-var"></div>
                                <p class="item-display-count" style="color: #f9370d;"></p>
                                <div class="item-price-container">
                                    <div class="item-price">
                                    </div>
                                </div>
                                <div class="item-display-data" data-bs-tooltip="tooltip" data-bs-placement="left"
                                    data-bs-title="An item's capacity cost indicates how much space it takes up in your inventory when you equip it"
                                    style="display: none;"></div>
                                <div class="item-display-des-holder">
                                    <p></p>
                                </div>
                                <div class="item-display-fits-info">
                                    <div class="container text-center" id="item-display-fits">
                                        <div class="row">
                                            <div class="col" id="item-display-fits-left"></div>
                                            <div class="col" id="item-display-fits-right"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`,

    HUNT: `<div style="padding: 10px; margin: 5px;">
                <h3 style="color: white !important;">CREATE SINGLE PLAYER GAME</h3>
                <p>Choose where to start your hunting session from. Click on one of the 12 reserve logos below to see a
                    map of the corresponding reserve, and click on the lodges (the house symbols) to learn what species
                    can be found in that area. You can also browse the world's map by clicking and dragging on it and
                    zoom in and out using the mouse wheel.</p>
                <p>Some of the world's most magnificent natural environments as well as 45 different species of animals
                    are waiting for you, happy hunting!</p>
                <div>
                    <button class="reserves" data-reserve-id="1" data-idx="0"></button>
                    <button class="reserves" data-reserve-id="2" data-idx="1"></button>
                    <button class="reserves" data-reserve-id="3" data-idx="2"></button>
                    <button class="reserves" data-reserve-id="4" data-idx="3"></button>
                    <button class="reserves" data-reserve-id="5" data-idx="4"></button>
                    <button class="reserves" data-reserve-id="6" data-idx="5"></button>
                    <button class="reserves" data-reserve-id="7" data-idx="6"></button>
                    <button class="reserves" data-reserve-id="8" data-idx="7"></button>
                    <button class="reserves" data-reserve-id="9" data-idx="8"></button>
                    <button class="reserves" data-reserve-id="10" data-idx="9"></button>
                    <button class="reserves" data-reserve-id="11" data-idx="10"></button>
                    <button class="reserves" data-reserve-id="12" data-idx="11"></button>
                </div>
                <div class="container" style="background-color: #1e1e1e !important; height: 100%;">
                    <div class="row" style="min-height: 530px;">
                        <div class="col-2">
                            <p style="margin-top: 5px; margin-bottom: 5px;">Start Time:</p>
                            <select id="drp-start-time" class="form-select hunt-time" aria-label="Select start time">
                                <!--<option value="0" disabled>0:00</option>
                                    <option value="1" disabled>1:00</option>
                                    <option value="2" disabled>2:00</option>
                                    <option value="3" disabled>3:00</option>
                                    <option value="4" disabled>4:00</option>-->
                                <option value="5">5:00</option>
                                <option value="6">6:00</option>
                                <option value="7">7:00</option>
                                <option value="8">8:00</option>
                                <option selected value="9">9:00</option>
                                <option value="10">10:00</option>
                                <option value="11">11:00</option>
                                <option value="12">12:00</option>
                                <option value="13">13:00</option>
                                <option value="14">14:00</option>
                                <option value="15">15:00</option>
                                <option value="16">16:00</option>
                                <option value="17">17:00</option>
                                <option value="18">18:00</option>
                            </select>
                            <button type="button" class="btn btn-custom btn-start-game" id="btn-start-game">
                                <span>Start Game</span>
                            </button>
                            <h5 id="reserve-title" style="margin-bottom: 20px;">Whitehart Island</h5>
                            <div class="d-flex align-items-center">
                                <div class="gfx-lodge gfx-icon"></div>
                                <p class="mb-0 ms-2">Lodges:</p>
                            </div>
                            <div>
                                <div class="row">
                                    <div class="col hunt-lodge-selected">
                                        <p class="hunt-lodge-name hc-btn-colour" id="hunt-lodge-0" data-lodge="0">{Lodge Name 1}</p>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col">
                                        <p class="hunt-lodge-name hc-btn-colour" id="hunt-lodge-1" data-lodge="1">{Lodge Name 2}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="d-flex align-items-center">
                                <div class="gfx-tent gfx-icon"></div>
                                <p class="mb-0 ms-2">Tents:</p>
                            </div>
                            <div id="tent_holder"></div>
                            <p id="tent_text">You don't have any tents in this reserve. Tents that you place in a reserve act as
                                portable spawn points and inventory access points. Get your tents at <a
                                    href="/store/30" style="color:#f9370d; text-decoration-line: none;">the store</a>
                            </p>
                            <div>
                            </div>
                        </div>
                        <div class="col" style="padding-right: 0px;">
                            <div id="map-container"></div>
                        </div>
                    </div>
                </div>
            </div>`,

    TERMS: `<div class="container">
                <h3 class="hr-menu-title">Terms of Use</h3>
                <div class="container">
                    <p><strong>Updated on:</strong> 15 December 2026</p>

                    <h2>1. Acceptance of Terms</h2>
                    <p>By accessing or using Hunter Reborn, you agree to these Terms of Use. If you do not agree, you
                        must not use the service.</p>
                    <p>Hunter Reborn is a free, unofficial game preservation project operated by CreCraft Studios.</p>

                    <h2>2. Accounts</h2>
                    <p>Users must register an account to access Hunter Reborn. Account registration may use third-party
                        authentication providers, such as Google.</p>
                    <p>You are responsible for maintaining the security of your account.</p>
                    <p>You must not share, sell, transfer or allow other individuals to use your account.</p>

                    <h2>3. Rules of Conduct</h2>
                    <p>The following activities are prohibited:</p>
                    <ul>
                        <li>Using cheats, hacks or unauthorised tools.</li>
                        <li>Using modified or unauthorised game clients.</li>
                        <li>Exploiting bugs or glitches to gain an unfair advantage.</li>
                        <li>Deliberately abusing bugs or vulnerabilities.</li>
                        <li>Attempting to compromise, disrupt or gain unauthorised access to our servers or
                            infrastructure.</li>
                        <li>Interfering with the normal operation of Hunter Reborn.</li>
                    </ul>
                    <p>Violations may result in account suspension or permanent termination.</p>

                    <h2>4. Accounts and Game Progress</h2>
                    <p>CreCraft Studios reserves the right to suspend or permanently terminate accounts that violate
                        these Terms.</p>
                    <p>We may also modify, reset or remove accounts, game progress, inventory and other in-game data
                        when necessary.</p>
                    <p>We do not guarantee that your account or game progress will be permanently retained.</p>

                    <h2>5. Intellectual Property</h2>
                    <p>Hunter Reborn's original source code and software are the intellectual property of CreCraft Studios. Copyright ownership remains with CreCraft Studios and its respective contributors.</p>
                    <p>The Hunter Reborn source code is publicly available and distributed under the <strong>GNU Affero General Public License v3.0 (AGPL-3.0)</strong>. This licence grants users the right to use, study, modify and redistribute the software, subject to the terms and conditions of the licence.</p>
                    <p>Nothing in these Terms is intended to restrict rights expressly granted under the AGPL-3.0.</p>
                    <p>The Hunter Reborn name, branding, logos and other original intellectual property remain the property of CreCraft Studios, unless otherwise stated.</p>
                    <p>All original theHunter Classic assets, artwork, images, models, audio, trademarks and other
                        copyrighted materials remain the property of their respective owners, including Expansive Worlds
                        and Avalanche Studios Group.</p>
                    <p>Hunter Reborn is an unofficial preservation project and is not affiliated with, endorsed by or
                        officially associated with Expansive Worlds or Avalanche Studios Group.</p>

                    <h2>6. Service Availability</h2>
                    <p>Hunter Reborn is provided free of charge and on an "AS IS" basis.</p>
                    <p>We do not guarantee that the service will always be available, uninterrupted or free of errors.
                    </p>
                    <p>CreCraft Studios reserves the right to modify, suspend or permanently discontinue Hunter Reborn
                        at any time.</p>
                    <p>We are not obligated to maintain or continue operating the service indefinitely.</p>

                    <h2>7. Limitation of Liability</h2>
                    <p>To the maximum extent permitted by applicable law, CreCraft Studios is not responsible for losses
                        or damages arising from the use or inability to use Hunter Reborn.</p>
                    <p>This includes, but is not limited to:</p>
                    <ul>
                        <li>Lost accounts or game progress.</li>
                        <li>Lost inventory or in-game items.</li>
                        <li>Server outages or service interruptions.</li>
                        <li>Data loss or corruption.</li>
                        <li>Software errors or technical problems.</li>
                        <li>Discontinuation of the project.</li>
                    </ul>
                    <p>You use Hunter Reborn at your own risk.</p>
                    <p>Nothing in these Terms excludes rights or guarantees that cannot legally be excluded under
                        applicable law, including the Australian Consumer Law.</p>

                    <h2>8. Changes to These Terms</h2>
                    <p>CreCraft Studios reserves the right to update these Terms at any time.</p>
                    <p>Updated Terms will be published through official Hunter Reborn channels. Continued use of Hunter
                        Reborn following changes constitutes acceptance of the updated Terms, where legally permitted.
                    </p>

                    <h2>9. Governing Law</h2>
                    <p>These Terms are governed by the laws of Victoria, Australia, subject to applicable Commonwealth
                        laws and mandatory consumer protections.</p>
                </div>
            </div>`,

    PRIVACY: `<div class="container">
                <h3 class="hr-menu-title">Privacy Policy</h3>
                <div class="container">
                    <p><strong>Updated on:</strong> 14 December 2026</p>

                    <h2>1. Introduction</h2>

                    <p>This Privacy Policy explains how CreCraft Studios collects, uses, stores and protects information
                        when you use Hunter Reborn.</p>

                    <p>Hunter Reborn is an unofficial, fan-made preservation project and is not affiliated with or
                        endorsed by Expansive Worlds or Avalanche Studios Group.</p>

                    <p>By using Hunter Reborn, you acknowledge this Privacy Policy.</p>

                    <h2>2. Information We Collect</h2>

                    <p>Hunter Reborn collects and stores the following information:</p>

                    <ul>
                        <li><strong>Account Information:</strong> When you sign in using a third-party provider such as
                            Google, we receive and store your unique Google account identifier (SUB). We do not receive
                            or store your Google email address, real name or profile picture.</li>
                        <li><strong>IP Addresses and Server Logs:</strong> Your IP address may be recorded by Cloudflare
                            and our own servers as part of normal network operations, security and troubleshooting.</li>
                        <li><strong>Game Data:</strong> We store information required to operate the game, including
                            your progress, statistics, inventory, equipment, purchases and other account-related data.
                        </li>
                    </ul>

                    <h2>3. How We Use Your Information</h2>

                    <p>The information we collect is used to:</p>

                    <ul>
                        <li>Authenticate users and manage accounts.</li>
                        <li>Operate Hunter Reborn and provide its gameplay features.</li>
                        <li>Save and maintain game progress, inventory and statistics.</li>
                        <li>Process and maintain records of in-game purchases.</li>
                        <li>Maintain server security and prevent cheating, abuse and unauthorised access.</li>
                        <li>Investigate bugs, troubleshoot problems and maintain the service.</li>
                    </ul>

                    <p>We do not use this information for advertising or sell it to third parties.</p>

                    <h2>4. Third-Party Services</h2>

                    <p>Hunter Reborn relies on third-party services to operate.</p>

                    <p>These currently include:</p>

                    <ul>
                        <li><strong>Google:</strong> Used for account authentication. We receive and store your unique
                            Google account identifier (SUB).</li>
                        <li><strong>Cloudflare:</strong> Used for network infrastructure and security. Cloudflare may
                            process and log IP addresses and other technical information when you connect to Hunter
                            Reborn.</li>
                    </ul>

                    <p>These services may process information in accordance with their own privacy policies.</p>

                    <p>We do not otherwise share users' information with unrelated third parties.</p>

                    <h2>5. Data Storage and Retention</h2>

                    <p>Information is stored on infrastructure operated or managed by CreCraft Studios and its service
                        providers.</p>

                    <p>Server and network logs are retained for approximately 30 days.</p>

                    <p>Account information and game data may be retained for as long as necessary to operate Hunter
                        Reborn and maintain user accounts.</p>

                    <h2>6. Account Identification and Personal Information</h2>

                    <p>Hunter Reborn does not collect or store users' real names or email addresses as part of account
                        registration. Accounts are identified using a unique Google account identifier (SUB).</p>

                    <p>Because we do not store a connection between this identifier and a user's real-world identity, we
                        cannot search for or identify an account using a person's name or email address alone. This also
                        applies to manually searching our databases and server logs.</p>

                    <p>We therefore may be unable to locate information associated with an individual unless sufficient
                        account-identifying information is available.</p>

                    <h3>6.1 Account deletion</h3>
                    <p>
                    Hunter Reborn allows users to delete their accounts directly through the game.
                        <br>
                        <br>
                    When you submit an account deletion request, the backend automatically deletes all of your account data from our database. This happens immediately and does not require any manual action or approval from our staff.
                        <br>
                        <br>
                    This includes, but is not limited to:</p>
                    <ul>
                    <li>Profile data</li>
                    <li>Trophy shots</li>
                    <li>Past hunts</li>
                    <li>Game progress, inventory and statistics</li>
                    <li>Account information</li>
                    <li>Identifier Retention</li>
                    </ul>
                    <p>
                    Your account identifier (such as your Google SUB) will also be deleted unless your account is currently banned.
<br>
<br>
                    If your account is currently banned, we will retain your account identifier solely for the purpose of enforcing the ban and preventing you from bypassing it by creating a new account.
<br>
<br>
                    If your account is not banned, your account identifier will be deleted along with all other account data.
                        <br>
                        <br>
                    Once an account has been deleted, the action cannot be undone. If you wish to play Hunter Reborn again, you will need to create a new account.
                    </p>
                    <h2>7. Data Security</h2>

                    <p>CreCraft Studios takes reasonable steps to protect information stored and processed by Hunter
                        Reborn.</p>

                    <p>However, no online service or storage system can be guaranteed to be completely secure. We cannot
                        guarantee that information will never be accessed, lost or disclosed through circumstances
                        beyond our reasonable control.</p>

                    <h2>8. Changes to This Privacy Policy</h2>

                    <p>CreCraft Studios may update this Privacy Policy from time to time.</p>

                    <p>Any changes will be published on the Hunter Reborn website. Continued use of Hunter Reborn after
                        changes are published constitutes acknowledgement of the updated policy.</p>
                </div>
            </div>`,

    PROFILE_SETTINGS: `<h3 class="hr-menu-title">Account Settings</h3>
            <div class="container">
                <div class="row" id="profile-settings-holder">
                    <div class="col-auto">
                        <div class="ps-toolbar profile-settings">
                            <div>
                                <ul class="ps-sub-cat">
                                    <li><a class="ps-toolbar-button ps-avatar" role="button" href="/profile-settings/avatar">Avatar</a></li>
                                    <li><a class="ps-toolbar-button ps-delete" role="button" href="/profile-settings/delete">Delete Account</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="col">
                        <div class="ps-holder avatar" style="display: none;">
                            <h3 class="hr-menu-title">Avatar</h3>
                            <p>This feature is yet to be implemented</p>
                        </div>
                        <div class="ps-holder delete" style="display: none;">
                            <h3 class="hr-menu-title">Delete Account</h3>
                            <p>This will permanently delete your <strong>Hunter Reborn</strong> account.
                                <br>
                                Once confirmed, all of your account data will be immediately and permanently removed from our database, including your harvest, profile, items, and all other associated data.
                                <br>
                                <strong style="color: red;">THIS ACTION CANNOT BE UNDONE OR REVERSED.</strong>
                                <br>
                                <br>
                                <strong>Important:</strong> If your account is currently banned, your account provider information may still be retained in our database for ban enforcement purposes, even after requesting account deletion.
                                <br>
                                But your other details such as profile, harvest, hunts, etc. will be deleted.
                                <hr>
                                <button class="btn btn-danger" type="button" data-bs-toggle="modal" data-bs-target="#modDeleteAccount"><i class="bi bi-trash"></i> Delete Account</button>
                        </div>
                    </div>
                </div>
            </div>`
});

export const description = Object.freeze({
    NEWS: "The latest news, announcements, updates and development progress from Hunter Reborn.",
    FEED: "Rediscover theHunter Classic with Hunter Reborn, an unofficial community project keeping the classic hunting experience alive. Explore wildlife, hunting reserves and more.",
    TERMS: "Read the Hunter Reborn Terms of Use outlining the rules, conditions and requirements for accessing and using Hunter Reborn.",
    PRIVACY: "Read the Hunter Reborn Privacy Policy to understand how personal information is collected, used, stored and protected."
});