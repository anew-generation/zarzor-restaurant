
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // PREVENT DUPLICATE INITIALIZATION
    // =====================================

    if (document.documentElement.dataset.zarzorInitialized === "true") {
        return;
    }

    document.documentElement.dataset.zarzorInitialized = "true";

    let currentLanguage = "ar";


    // =====================================
    // TRANSLATIONS
    // =====================================

    const translations = {

        "الرئيسية": "Home",
        "قائمة الطعام": "Menu",
        "قصتنا": "Our Story",
        "اتصل بنا": "Contact Us",
        "موقعنا": "Our Location",

        "اكتشف قائمتنا": "Explore Our Menu",
        "من عام 1988": "Since 1988",
        "والجمر بعده حي": "The Fire Is Still Alive",

        "نكهات أصيلة... وشغف من عام 1988": "Authentic flavors... Passion since 1988",

        "الفطور الصباحي": "Breakfast",
        "المشويات": "Grills",
        "دجاج التنور": "Tandoor Chicken",
        "المناسف": "Mansaf",
        "الطبخ والطواجن": "Traditional Iraqi Dishes",
        "الشاورما": "Shawarma",
        "المشروبات": "Drinks",

        "يومكم يبدأ من عدنا": "Start Your Day With Us",
        "من 6:00 صباحاً إلى 11:00 صباحاً": "From 6:00 AM to 11:00 AM",

        "نفر كبة سراي": "Saray Kubba",
        "نفر مخلمة لحم": "Meat Makhlama",
        "نفر مخلمة بدون لحم": "Plain Makhlama",
        "نفر باقلاء بالدهن الحر": "Broad Beans with Ghee",
        "نفر بيض بالدهن": "Eggs with Ghee",
        "نفر بيض عيون": "Fried Eggs",
        "نفر شوربة عدس": "Lentil Soup",

        "على الجمر... الطعم الأصيل": "Grilled over charcoal... Authentic taste",
        "أنصاف نفر المشويات": "Half-portion Grills",
        "الشيش": "Skewers",

        "نص نفر كباب لحم": "Half Portion Meat Kebab",
        "نص نفر كباب دجاج": "Half Portion Chicken Kebab",
        "نص نفر تكة لحم": "Half Portion Meat Tikka",
        "نص نفر تكة دجاج": "Half Portion Chicken Tikka",
        "نص نفر معلاق": "Half Portion Mealaq",
        "نص نفر تشلاوي": "Half Portion Chalawi",
        "نص نفر قلب": "Half Portion Heart",
        "نص نفر ضلوع": "Half Portion Ribs",
        "نص نفر بيض غنم": "Half Portion Sheep Testicles",
        "نص نفر لية": "Half Portion Tail Fat",

        "شيش كباب لحم": "Meat Kebab Skewer",
        "شيش كباب دجاج": "Chicken Kebab Skewer",
        "شيش تكة لحم": "Meat Tikka Skewer",
        "شيش تكة دجاج": "Chicken Tikka Skewer",
        "شيش معلاق": "Mealaq Skewer",
        "شيش جلاوي": "Jalawi Skewer",
        "شيش بيض غنم": "Sheep Testicles Skewer",
        "شيش قلب": "Heart Skewer",
        "شيش لية": "Tail Fat Skewer",

        "شخص واحد:": "1 Person:",
        "شخصين:": "2 People:",

        "نكهة التنور الأصيلة": "The Authentic Taste of Tandoor",
        "دجاجة تنور - شخصين": "Whole Tandoor Chicken - 2 People",
        "دجاجة تنور - 3 أشخاص": "Whole Tandoor Chicken - 3 People",
        "نصف دجاجة تنور - شخص واحد": "Half Tandoor Chicken - 1 Person",
        "نصف دجاجة تنور - شخصين": "Half Tandoor Chicken - 2 People",

        "ولائم تجمع الأحباب": "Feasts That Bring People Together",
        "مناسف اللحم والدجاج": "Meat & Chicken Mansaf",
        "مناسف المندي": "Mandi Mansaf",

        "منسف قطعة لحم - شخصين": "Mansaf with 1 Piece of Meat - 2 People",
        "منسف قطعتين لحم - شخصين": "Mansaf with 2 Pieces of Meat - 2 People",
        "منسف 3 قطع لحم - 4 أشخاص": "Mansaf with 3 Pieces of Meat - 4 People",
        "منسف 4 قطع لحم": "Mansaf with 4 Pieces of Meat",
        "منسف 5 قطع لحم": "Mansaf with 5 Pieces of Meat",
        "منسف على دجاجة - 3 أشخاص": "Chicken Mansaf - 3 People",
        "منسف على نصف دجاجة - شخصين": "Half Chicken Mansaf - 2 People",

        "منسف مندي قطعة لحم - شخصين": "Mandi Mansaf with 1 Piece of Meat - 2 People",
        "منسف مندي قطعتين لحم - شخصين": "Mandi Mansaf with 2 Pieces of Meat - 2 People",
        "منسف مندي 3 قطع لحم - 4 أشخاص": "Mandi Mansaf with 3 Pieces of Meat - 4 People",
        "منسف مندي 4 قطع لحم": "Mandi Mansaf with 4 Pieces of Meat",
        "منسف مندي 5 قطع لحم": "Mandi Mansaf with 5 Pieces of Meat",
        "منسف مندي على دجاجة - 3 أشخاص": "Chicken Mandi Mansaf - 3 People",
        "منسف مندي على نصف دجاجة - شخصين": "Half Chicken Mandi Mansaf - 2 People",

        "يضاف 3,000 دينار عند وجود أشخاص إضافيين على الطلبات المحددة.":
            "An additional 3,000 IQD applies when extra people are added to selected orders.",

        "أطباق عراقية بطعم البيت": "Traditional Iraqi Dishes with Homemade Flavor",

        "قوزي على التمن": "Qoozi with Rice",
        "قوزي برياني لحم": "Meat Qoozi Biryani",
        "برياني دجاج": "Chicken Biryani",
        "دليمية لحم": "Meat Dulima",
        "دليمية دجاج": "Chicken Dulima",
        "تشريب لحم": "Meat Tashreeb",
        "تشريب دجاج": "Chicken Tashreeb",
        "تشريب قص": "Qis Tashreeb",
        "قص على التمن": "Qis with Rice",
        "مندي لحم": "Meat Mandi",
        "مندي دجاج": "Chicken Mandi",
        "نصف دجاج بالتنور على التمن": "Half Tandoor Chicken with Rice",
        "هبيط لحم": "Habeet Meat",
        "دولمة": "Dolma",
        "ضلوع على تمن ومرق": "Ribs with Rice and Stew",
        "سمك كاري بالتنور - كيلو": "Tandoor Curry Fish - 1 KG",

        "الإضافات": "Extras",
        "نفر تمن ومرق": "Rice and Stew",
        "تشريب بدون": "Tashreeb Without Meat",
        "دليمية بدون": "Dulima Without Meat",
        "ماعون تمن إضافي": "Extra Plate of Rice",

        "اختار وجبتك المفضلة": "Choose Your Favorite Meal",
        "شاورما اللحم": "Meat Shawarma",
        "شاورما الدجاج": "Chicken Shawarma",

        "نفر شاورما لحم - 4 أشخاص": "Meat Shawarma - 4 People",
        "نفر شاورما لحم - شخص واحد": "Meat Shawarma - 1 Person",
        "نص نفر شاورما لحم - شخصين": "Half Portion Meat Shawarma - 2 People",
        "نص نفر شاورما لحم - شخص واحد": "Half Portion Meat Shawarma - 1 Person",

        "نفر شاورما دجاج - 4 أشخاص": "Chicken Shawarma - 4 People",
        "نفر شاورما دجاج - شخص واحد": "Chicken Shawarma - 1 Person",
        "نص نفر شاورما دجاج - شخصين": "Half Portion Chicken Shawarma - 2 People",
        "نص نفر شاورما دجاج - شخص واحد": "Half Portion Chicken Shawarma - 1 Person",

        "تكمل متعة وجبتك": "Complete Your Meal",
        "بيبسي": "Pepsi",
        "سفن": "7UP",
        "لبن": "Yogurt Drink",
        "سودا": "Soda",
        "عصير": "Juice",
        "حسب سعر السوق": "Market Price",

        "حكاية زارزور": "The Story of ZARZOR",
        "تواصل معنا": "Get in Touch",
        "موقعنا": "Our Location",
        "زورونا في مطعم الزرزور - الفلوجة": "Visit ZARZOR Restaurant - Fallujah",
        "افتح موقعنا على Google Maps": "Find Us on Google Maps",

        "مطعم زارزور": "ZARZOR Restaurant"
    };


    // =====================================
    // TRANSLATION ENGINE
    // =====================================

    const reverseTranslations = {};

    Object.keys(translations).forEach(function (arabicText) {
        reverseTranslations[translations[arabicText]] = arabicText;
    });

    function translatePage(language) {

        const dictionary = language === "en"
            ? translations
            : reverseTranslations;

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            null
        );

        const textNodes = [];

        while (walker.nextNode()) {
            textNodes.push(walker.currentNode);
        }

        textNodes.forEach(function (node) {

            const originalText = node.nodeValue;
            const trimmedText = originalText.trim();

            if (!trimmedText) return;

            // Translate exact text while preserving spaces
            if (dictionary[trimmedText]) {

                const leadingSpaces = originalText.match(/^\s*/)[0];
                const trailingSpaces = originalText.match(/\s*$/)[0];

                node.nodeValue =
                    leadingSpaces +
                    dictionary[trimmedText] +
                    trailingSpaces;

                return;
            }

            // Translate currency label without changing the price
            if (language === "en") {
                node.nodeValue = originalText.replace(/د\.ع/g, "IQD");
            } else {
                node.nodeValue = originalText.replace(/\bIQD\b/g, "د.ع");
            }
        });


        // Update page direction and language
        document.documentElement.lang = language;
        document.documentElement.dir = language === "en" ? "ltr" : "rtl";

        // Update page title
        document.title = language === "en"
            ? "ZARZOR | Authentic Taste Since 1988"
            : "ZARZOR | زارزور";

        // Update description
        const description = document.querySelector('meta[name="description"]');

        if (description) {
            description.content = language === "en"
                ? "ZARZOR Restaurant - Fallujah. The fire is still alive since 1988."
                : "مطعم زارزور - الفلوجة. والجمر بعده حي من عام 1988.";
        }

        // Update language button
        const languageButton = document.getElementById("languageToggle");

        if (languageButton) {
            languageButton.textContent = language === "ar" ? "English" : "العربية";
        }

        currentLanguage = language;

        // Update dynamically generated contact buttons
        renderContactButtons();

        // Update footer
        const footer = document.querySelector("footer p");

        if (footer) {
            footer.textContent = language === "en"
                ? `© ${new Date().getFullYear()} ZARZOR. All Rights Reserved.`
                : `© ${new Date().getFullYear()} زارزور. جميع الحقوق محفوظة.`;
        }
    }


    // =====================================
    // LANGUAGE BUTTON
    // =====================================

    const languageButton = document.getElementById("languageToggle");

    if (languageButton) {
        languageButton.addEventListener("click", function () {

            const newLanguage = currentLanguage === "ar" ? "en" : "ar";

            translatePage(newLanguage);
        });
    }


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }


    // =====================================
    // MENU CATEGORY TABS
    // =====================================

    const menuTabs = document.querySelectorAll(".menu-tab");
    const menuPanels = document.querySelectorAll(".menu-panel");

    menuTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            const category = tab.dataset.category;

            menuTabs.forEach(item => item.classList.remove("active"));
            menuPanels.forEach(panel => panel.classList.remove("active"));

            tab.classList.add("active");

            const selectedPanel = document.querySelector(
                `[data-panel="${category}"]`
            );

            if (selectedPanel) {
                selectedPanel.classList.add("active");
            }
        });
    });


    // =====================================
    // MENU DISH IMAGES
    // =====================================

    const menuImages = {

        breakfast: [
            "breakfast-kubba-saray.jpg",
            "breakfast-meat-makhlama.jpg",
            "breakfast-plain-makhlama.jpg",
            "breakfast-broad-beans.jpg",
            "breakfast-eggs-ghee.jpg",
            "breakfast-fried-eggs.jpg",
            "breakfast-lentil-soup.jpg"
        ],

        grills: [
            "grill-half-meat-kebab.jpg",
            "grill-half-chicken-kebab.jpg",
            "grill-half-meat-tikka.jpg",
            "grill-half-chicken-tikka.jpg",
            "grill-half-mealaq.jpg",
            "grill-half-chalawi.jpg",
            "grill-half-heart.jpg",
            "grill-half-ribs.jpg",
            "grill-half-sheep-testicles.jpg",
            "grill-half-tail-fat.jpg",
            "grill-skewer-meat-kebab.jpg",
            "grill-skewer-chicken-kebab.jpg",
            "grill-skewer-meat-tikka.jpg",
            "grill-skewer-chicken-tikka.jpg",
            "grill-skewer-mealaq.jpg",
            "grill-skewer-jalawi.jpg",
            "grill-skewer-sheep-testicles.jpg",
            "grill-skewer-heart.jpg",
            "grill-skewer-tail-fat.jpg"
        ],

        tandoor: [
            "tandoor-whole-chicken.jpg",
            "tandoor-whole-chicken.jpg",
            "tandoor-half-chicken.jpg",
            "tandoor-half-chicken.jpg"
        ],

        mansaf: [
            "mansaf-one-meat-piece.jpg",
            "mansaf-two-meat-pieces.jpg",
            "mansaf-three-meat-pieces.jpg",
            "mansaf-four-meat-pieces.jpg",
            "mansaf-five-meat-pieces.jpg",
            "mansaf-whole-chicken.jpg",
            "mansaf-half-chicken.jpg",
            "mandi-one-meat-piece.jpg",
            "mandi-two-meat-pieces.jpg",
            "mandi-three-meat-pieces.jpg",
            "mandi-four-meat-pieces.jpg",
            "mandi-five-meat-pieces.jpg",
            "mandi-whole-chicken.jpg",
            "mandi-half-chicken.jpg"
        ],

        cooking: [
            "cooking-qoozi-rice.jpg",
            "cooking-qoozi-biryani.jpg",
            "cooking-chicken-biryani.jpg",
            "cooking-meat-dulima.jpg",
            "cooking-chicken-dulima.jpg",
            "cooking-meat-tashreeb.jpg",
            "cooking-chicken-tashreeb.jpg",
            "cooking-qis-tashreeb.jpg",
            "cooking-qis-rice.jpg",
            "cooking-meat-mandi.jpg",
            "cooking-chicken-mandi.jpg",
            "cooking-tandoor-half-chicken-rice.jpg",
            "cooking-habeet-meat.jpg",
            "cooking-dolma.jpg",
            "cooking-ribs-rice-stew.jpg",
            "cooking-tandoor-fish-curry.jpg",
            "extra-rice-stew.jpg",
            "extra-tashreeb.jpg",
            "extra-dulima.jpg",
            "extra-rice-plate.jpg"
        ],

        shawarma: [
            "shawarma-meat.jpg",
            "shawarma-meat.jpg",
            "shawarma-meat.jpg",
            "shawarma-meat.jpg",
            "shawarma-chicken.jpg",
            "shawarma-chicken.jpg",
            "shawarma-chicken.jpg",
            "shawarma-chicken.jpg"
        ],

        drinks: [
            "drink-pepsi.jpg",
            "drink-seven-up.jpg",
            "drink-yogurt.jpg",
            "drink-soda.jpg",
            "drink-juice.jpg"
        ]
    };


    Object.keys(menuImages).forEach(function (category) {

        const panel = document.querySelector(`[data-panel="${category}"]`);

        if (!panel) return;

        const cards = panel.querySelectorAll(".menu-card");

        cards.forEach(function (card, index) {

            const imageName = menuImages[category][index];

            if (!imageName || card.querySelector(".menu-card-image")) return;

            const image = document.createElement("img");

            image.className = "menu-card-image";
            image.src = "images/" + imageName;
            image.alt = card.querySelector("h4")?.textContent.trim() || "";
            image.loading = "lazy";

            image.onerror = function () {
                this.remove();
            };

            card.prepend(image);
        });
    });


    // =====================================
    // CATEGORY IMAGES
    // =====================================

    const categoryImages = {
        breakfast: "category-breakfast.jpg",
        grills: "category-grills.jpg",
        tandoor: "category-tandoor.jpg",
        mansaf: "category-mansaf.jpg",
        cooking: "category-cooking.jpg",
        shawarma: "category-shawarma.jpg",
        drinks: "category-drinks.jpg"
    };

    Object.keys(categoryImages).forEach(function (category) {

        const heading = document.querySelector(
            `[data-panel="${category}"] .menu-panel-heading`
        );

        if (!heading || heading.querySelector(".category-image")) return;

        const image = document.createElement("img");

        image.className = "category-image";
        image.src = "images/" + categoryImages[category];
        image.alt = "";
        image.loading = "lazy";

        image.onerror = function () {
            this.remove();
        };

        heading.prepend(image);
    });


    // =====================================
    // ABOUT IMAGE
    // =====================================

    const aboutSection = document.querySelector(".about-section .container");

    if (aboutSection && !aboutSection.querySelector(".about-image")) {

        const aboutImage = document.createElement("img");

        aboutImage.className = "about-image";
        aboutImage.src = "images/about-zarzor.jpg";
        aboutImage.alt = "مطعم زارزور";
        aboutImage.loading = "lazy";

        aboutImage.onerror = function () {
            this.remove();
        };

        aboutSection.prepend(aboutImage);
    }


    // =====================================
    // =====================================
// CONTACT BUTTONS
// =====================================

function renderContactButtons() {

    const contactDetails = document.querySelector(".contact-details");

    if (!contactDetails) return;

    // Remove old contact information and buttons
    contactDetails.querySelectorAll("p, .contact-actions").forEach(function (item) {
        item.remove();
    });

    const isEnglish = currentLanguage === "en";

    const contactActions = document.createElement("div");
    contactActions.className = "contact-actions";

    contactActions.innerHTML = `

        <!-- PHONE DROPDOWN -->
        <details class="contact-dropdown">

            <summary class="contact-icon phone-icon"
                aria-label="${isEnglish ? "Phone numbers" : "أرقام الهاتف"}"
                title="${isEnglish ? "Phone numbers" : "أرقام الهاتف"}">

                <i class="fa-solid fa-phone" aria-hidden="true"></i>

            </summary>

            <div class="contact-dropdown-menu">

                <a href="tel:+9647849809000">
                    <i class="fa-solid fa-phone"></i>
                    07849809000
                </a>

                <a href="tel:+9647749809000">
                    <i class="fa-solid fa-phone"></i>
                    07749809000
                </a>

            </div>

        </details>


        <!-- WHATSAPP DROPDOWN -->
        <details class="contact-dropdown">

            <summary class="contact-icon whatsapp-icon"
                aria-label="${isEnglish ? "WhatsApp numbers" : "أرقام واتساب"}"
                title="${isEnglish ? "WhatsApp numbers" : "أرقام واتساب"}">

                <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>

            </summary>

            <div class="contact-dropdown-menu">

                <a href="https://wa.me/9647849809000"
                   target="_blank"
                   rel="noopener noreferrer">

                    <i class="fa-brands fa-whatsapp"></i>
                    07849809000

                </a>

                <a href="https://wa.me/9647749809000"
                   target="_blank"
                   rel="noopener noreferrer">

                    <i class="fa-brands fa-whatsapp"></i>
                    07749809000

                </a>

            </div>

        </details>


        <!-- SOCIAL MEDIA -->
        <div class="contact-social">

            <a href="https://www.instagram.com/ZARZOR_FALUJAH/"
               target="_blank"
               rel="noopener noreferrer"
               class="contact-icon instagram-icon"
               aria-label="Instagram"
               title="Instagram">

                <i class="fa-brands fa-instagram" aria-hidden="true"></i>

            </a>

            <a href="https://www.facebook.com/share/1HzAgHNSZN/"
               target="_blank"
               rel="noopener noreferrer"
               class="contact-icon facebook-icon"
               aria-label="Facebook"
               title="Facebook">

                <i class="fa-brands fa-facebook-f" aria-hidden="true"></i>

            </a>

        </div>

    `;

    contactDetails.appendChild(contactActions);

    // Close other dropdowns when opening one
    const dropdowns = contactActions.querySelectorAll(".contact-dropdown");

    dropdowns.forEach(function (dropdown) {

        dropdown.addEventListener("toggle", function () {

            if (dropdown.open) {

                dropdowns.forEach(function (otherDropdown) {

                    if (otherDropdown !== dropdown) {
                        otherDropdown.open = false;
                    }

                });

            }

        });

    });

}


// =====================================
// CONTACT BUTTONS STYLE
// =====================================

if (!document.getElementById("zarzor-contact-style")) {

    const contactStyle = document.createElement("style");

    contactStyle.id = "zarzor-contact-style";

    contactStyle.textContent = `

        .contact-actions {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            flex-wrap: wrap;
            margin-top: 20px;
        }

        .contact-dropdown {
            position: relative;
        }

        .contact-icon {
            width: 43px;
            height: 43px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid var(--gold);
            border-radius: 50%;
            background: rgba(255,255,255,0.04);
            color: var(--gold-light);
            font-size: 18px;
            cursor: pointer;
            text-decoration: none;
            transition: 0.3s ease;
            list-style: none;
        }

        .contact-icon::-webkit-details-marker {
            display: none;
        }

        .contact-icon:hover {
            background: var(--gold);
            color: #111;
            transform: translateY(-3px);
        }

        .contact-dropdown-menu {
            position: absolute;
            top: calc(100% + 10px);
            left: 50%;
            transform: translateX(-50%);
            min-width: 185px;
            padding: 8px;
            background: #1b1b1b;
            border: 1px solid var(--gold);
            border-radius: 9px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.4);
            z-index: 100;
        }

        .contact-dropdown-menu a {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 11px 10px;
            color: white;
            text-decoration: none;
            font-size: 14px;
            border-radius: 6px;
            white-space: nowrap;
            transition: 0.2s ease;
        }

        .contact-dropdown-menu a:hover {
            background: rgba(201,164,92,0.15);
            color: var(--gold-light);
        }

        .contact-dropdown-menu a i {
            color: var(--gold-light);
        }

        .contact-social {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .whatsapp-icon:hover {
            background: #25D366;
            border-color: #25D366;
            color: white;
        }

        .instagram-icon:hover {
            background: #E1306C;
            border-color: #E1306C;
            color: white;
        }

        .facebook-icon:hover {
            background: #1877F2;
            border-color: #1877F2;
            color: white;
        }

        @media (max-width: 768px) {

            .contact-actions {
                gap: 12px;
            }

            .contact-icon {
                width: 40px;
                height: 40px;
                font-size: 17px;
            }

            .contact-dropdown-menu {
                min-width: 170px;
            }

        }

    `;

    document.head.appendChild(contactStyle);
}

    // =====================================
    // INITIAL PAGE SETUP
    // =====================================

    // Always start in Arabic
    translatePage("ar");

});
