const SHARED_CSS = `
<style id="sl-shared-layout-css">
    img {
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        -webkit-user-drag: none;
    }
    .apple-nav {
        background: rgba(255, 255, 255, 0.82);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
        border-bottom: none;
        transition: background-color 0.25s ease;
    }
    .apple-nav.menu-open {
        background: transparent;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
    }
    .apple-burger {
        width: 36px;
        height: 36px;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background: transparent;
        border: 0;
        cursor: pointer;
        padding: 0;
    }
    .apple-burger span {
        display: block;
        width: 18px;
        height: 1.5px;
        background-color: #1d1d1f;
        border-radius: 99px;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
        transform-origin: center;
    }
    .apple-burger.is-open span:first-child {
        transform: translateY(3.75px) rotate(45deg);
    }
    .apple-burger.is-open span:last-child {
        transform: translateY(-3.75px) rotate(-45deg);
    }
    .mobile-sheet {
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.84) 0%, rgba(245, 245, 247, 0.74) 55%, rgba(255, 255, 255, 0.82) 100%);
        backdrop-filter: saturate(210%) blur(32px);
        -webkit-backdrop-filter: saturate(210%) blur(32px);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
        opacity: 0;
        pointer-events: none;
        transform: translateY(-10px);
        transition: opacity 0.28s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .mobile-sheet.is-open {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
    }
    .btn-apple-primary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background-color: #0071e3;
        color: #ffffff;
        border: 1px solid #0071e3;
        border-radius: 980px;
        padding: 11px 22px;
        font-size: 15px;
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: -0.01em;
        text-decoration: none;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
        white-space: nowrap;
    }
    .btn-apple-primary:hover {
        background-color: #0077ed;
        border-color: #0077ed;
    }
    .btn-apple-primary:active {
        transform: scale(0.98);
    }
    .btn-apple-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background-color: transparent;
        color: #0066cc;
        border: 1px solid #0071e3;
        border-radius: 980px;
        padding: 11px 22px;
        font-size: 15px;
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: -0.01em;
        text-decoration: none;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
    }
    .btn-apple-outline:hover {
        background-color: #0071e3;
        color: #ffffff;
    }
    .btn-apple-outline:active {
        transform: scale(0.98);
    }
</style>
`;

const HEADER_HTML = `
<!-- Dismissible announcement bar ABOVE header (no bottom line) -->
<div id="topAnnouncement" class="bg-appleSurface/90 relative z-[60]">
    <div class="max-w-[1024px] mx-auto pl-5 pr-10 py-2.5 text-center text-[12px] md:text-[13px] text-appleInk/90 leading-snug relative">
        <span>Human-made, fully ats-friendly resume crafted by senior specialists with free revisions.</span>
        <a href="/#pricing" class="text-appleLink hover:underline ml-1 inline-flex items-center whitespace-nowrap">Order now ›</a>
        <button id="closeAnnouncement" type="button" aria-label="Close announcement" class="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-appleMuted hover:text-appleInk hover:bg-black/5 transition-colors cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
    </div>
</div>

<!-- Global Apple-style sticky frosted header -->
<header id="siteHeader" class="sticky top-0 inset-x-0 z-50 apple-nav">
    <div class="max-w-[1024px] mx-auto px-5 h-12 md:h-13 flex items-center justify-between">
        <!-- Brand logo -->
        <a id="headerLogo" href="/" class="flex items-center h-[34px] md:h-[38px] shrink-0 transition-opacity duration-200" aria-label="Squarelay home">
            <img src="https://raw.githubusercontent.com/Squarelaycom/squarelay.in/main/file/Blacklogo.png" alt="Squarelay" fetchpriority="high" decoding="async" draggable="false" class="h-full w-auto object-contain">
        </a>

        <!-- Complete desktop menu -->
        <nav class="hidden md:flex items-center justify-center gap-7 lg:gap-9 text-[12px] font-normal text-appleInk/85">
            <a href="/" class="hover:text-appleInk transition-colors">Home</a>
            <a href="/#samples" class="hover:text-appleInk transition-colors">Samples</a>
            <a href="/#results" class="hover:text-appleInk transition-colors">Results</a>
            <a href="/#pricing" class="hover:text-appleInk transition-colors">Pricing</a>
            <a href="/#process" class="hover:text-appleInk transition-colors">Process</a>
            <a href="/#reviews" class="hover:text-appleInk transition-colors">Reviews</a>
            <a href="/#faq" class="hover:text-appleInk transition-colors">Faq</a>
            <a href="/support" class="hover:text-appleInk transition-colors">Support</a>
        </nav>

        <!-- Desktop quick CTA & mobile 2-line menu trigger -->
        <div class="flex items-center">
            <a href="/#pricing" class="hidden md:inline-flex items-center justify-center bg-appleBlue hover:bg-appleBlueHover text-white text-[12px] font-normal px-3.5 py-1 rounded-full transition-colors">
                Order now
            </a>
            <button id="menuBtn" type="button" class="apple-burger md:hidden" aria-label="Toggle menu" aria-expanded="false">
                <span></span>
                <span></span>
            </button>
        </div>
    </div>
</header>

<!-- Mobile glossy blur menu sheet -->
<div id="mobileSheet" class="mobile-sheet fixed inset-0 z-40 pt-20 px-8 pb-10 flex flex-col justify-start md:hidden overflow-y-auto">
    <nav class="flex flex-col space-y-5 pt-4">
        <a href="/" class="mobile-link text-[26px] font-semibold tracking-tight text-appleInk">Home</a>
        <a href="/products" class="mobile-link text-[26px] font-semibold tracking-tight text-appleInk">Products</a>
        <a href="/#pricing" class="mobile-link text-[26px] font-semibold tracking-tight text-appleInk">Pricing</a>
        <a href="/who-we-are" class="mobile-link text-[26px] font-semibold tracking-tight text-appleInk">Who we are</a>
        <a href="/support" class="mobile-link inline-flex items-center gap-1.5 text-[26px] font-semibold tracking-tight text-appleInk w-max">
            <span>Support</span>
            <svg class="w-5 h-5 text-appleInk/70" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
        <a href="/business" class="mobile-link inline-flex items-center gap-1.5 text-[26px] font-semibold tracking-tight text-appleInk w-max">
            <span>For business</span>
            <svg class="w-5 h-5 text-appleInk/70" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
    </nav>
</div>
`;

const FOOTER_HTML = `
<!-- Apple-style corporate light footer -->
<footer id="support" class="bg-appleSurface text-appleMuted text-[12px] leading-relaxed">
    <div class="max-w-[980px] mx-auto px-6 pt-10 pb-10">
        <!-- Corporate footnote bar -->
        <div class="pb-6 border-b border-black/10 space-y-2.5">
            <p>By placing an order, your order is handled according to our policies. Delivery depends on project type and complexity, and every order includes free revisions depending on the plan.</p>
            <p>Need help choosing a plan? <a href="/Whatsapp" class="text-appleLink hover:underline">Chat on Whatsapp ›</a></p>
            <p>Need help or facing difficulties? Visit our <a href="/support" class="text-appleLink hover:underline">Help center ›</a></p>
        </div>

        <!-- Footer navigation columns -->
        <div class="py-9 grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-8 md:gap-8 text-left">
            <!-- Slightly larger footer logo -->
            <div class="col-span-2 md:col-span-1">
                <a href="/" class="inline-block h-[34px] md:h-[38px]" aria-label="Squarelay home">
                    <img src="https://raw.githubusercontent.com/Squarelaycom/squarelay.in/main/file/Blacklogo.png" alt="Squarelay" loading="lazy" decoding="async" draggable="false" class="h-full w-auto object-contain">
                </a>
            </div>

            <!-- Products -->
            <div class="col-span-1">
                <h3 class="text-appleInk font-semibold mb-3">Products</h3>
                <ul class="space-y-2">
                    <li><a href="/resume" class="hover:text-appleInk hover:underline">Resume building</a></li>
                    <li><a href="/linkedin" class="hover:text-appleInk hover:underline">Profile building</a></li>
                    <li><a href="/portfolio" class="hover:text-appleInk hover:underline">Portfolio building</a></li>
                    <li><a href="/website" class="hover:text-appleInk hover:underline">Website building</a></li>
                </ul>
            </div>

            <!-- Explore -->
            <div class="col-span-1">
                <h3 class="text-appleInk font-semibold mb-3">Explore</h3>
                <ul class="space-y-2">
                    <li><a href="/pricing" class="hover:text-appleInk hover:underline">Pricing</a></li>
                    <li><a href="/#reviews" class="hover:text-appleInk hover:underline">Reviews</a></li>
                    <li><a href="/samples" class="hover:text-appleInk hover:underline">Samples</a></li>
                    <li><a href="/process" class="hover:text-appleInk hover:underline">Process</a></li>
                </ul>
            </div>

            <!-- About us -->
            <div class="col-span-2 md:col-span-1">
                <h3 class="text-appleInk font-semibold mb-3">About us</h3>
                <ul class="space-y-2">
                    <li><a href="/company" class="hover:text-appleInk hover:underline">Company info</a></li>
                    <li><a href="/about" class="hover:text-appleInk hover:underline">Who we are</a></li>
                    <li><a href="/contact-us" class="hover:text-appleInk hover:underline">Contact us</a></li>
                    <li>
                        <a href="/careers" class="inline-flex items-center gap-1 hover:text-appleInk hover:underline">
                            <span>Careers</span>
                            <svg class="w-3 h-3 opacity-75" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                        </a>
                    </li>
                </ul>
            </div>

            <!-- Standalone Help center & For business links -->
            <div class="col-span-2 md:col-span-1 flex flex-col space-y-3">
                <a href="/support" class="inline-flex items-center gap-1 text-appleInk font-semibold hover:text-appleLink transition-colors w-max">
                    <span>Help center</span>
                    <svg class="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                </a>
                <a href="/business" class="inline-flex items-center gap-1 text-appleInk font-semibold hover:text-appleLink transition-colors w-max">
                    <span>For business</span>
                    <svg class="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
                </a>
            </div>
        </div>

        <!-- Bottom copyright & legal bar -->
        <div class="pt-2 space-y-2 text-[12px] text-appleMuted text-left">
            <p>Copyright © 2026 Squarelay. All rights reserved.</p>
            <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a href="/policies/terms" class="hover:text-appleInk hover:underline">Terms of service</a>
                <span class="text-black/25">|</span>
                <a href="/policies/privacy" class="hover:text-appleInk hover:underline">Privacy policy</a>
                <span class="text-black/25">|</span>
                <a href="/policies" class="hover:text-appleInk hover:underline">All policies</a>
                <span class="text-black/25">|</span>
                <a href="/policies/disclaimer" class="hover:text-appleInk hover:underline">Disclaimer</a>
            </div>
        </div>
    </div>
</footer>
`;

const SHARED_JS = `
<script>
(function () {
    // Prevent right-click save & drag download on images
    document.addEventListener('contextmenu', function (e) {
        if (e.target.tagName === 'IMG' || e.target.closest('#samples, #pricing')) {
            e.preventDefault();
        }
    });
    document.addEventListener('dragstart', function (e) {
        if (e.target.tagName === 'IMG') {
            e.preventDefault();
        }
    });

    // Dismissible top announcement bar
    var topAnnouncement = document.getElementById('topAnnouncement');
    var closeAnnouncement = document.getElementById('closeAnnouncement');
    if (closeAnnouncement && topAnnouncement) {
        closeAnnouncement.addEventListener('click', function () {
            topAnnouncement.style.display = 'none';
        });
    }

    // Mobile 2-line menu controller (hides header logo when menu is open)
    var menuBtn = document.getElementById('menuBtn');
    var mobileSheet = document.getElementById('mobileSheet');
    var headerLogo = document.getElementById('headerLogo');
    var siteHeader = document.getElementById('siteHeader');

    function setMenuState(open) {
        if (!menuBtn || !mobileSheet) return;
        menuBtn.classList.toggle('is-open', open);
        mobileSheet.classList.toggle('is-open', open);
        if (siteHeader) siteHeader.classList.toggle('menu-open', open);
        if (headerLogo) {
            headerLogo.style.opacity = open ? '0' : '1';
            headerLogo.style.pointerEvents = open ? 'none' : 'auto';
        }
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuBtn && mobileSheet) {
        menuBtn.addEventListener('click', function () {
            setMenuState(!mobileSheet.classList.contains('is-open'));
        });
        document.querySelectorAll('.mobile-link').forEach(function (link) {
            link.addEventListener('click', function () {
                setMenuState(false);
            });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && mobileSheet.classList.contains('is-open')) {
                setMenuState(false);
            }
        });
    }
})();
</script>
`;

export async function onRequest(context) {
    const response = await context.next();
    const contentType = response.headers.get('content-type') || '';

    if (!contentType.includes('text/html')) {
        return response;
    }

    return new HTMLRewriter()
        .on('head', {
            element(el) {
                el.append(SHARED_CSS, { html: true });
            }
        })
        .on('#sl-header', {
            element(el) {
                el.replace(HEADER_HTML, { html: true });
            }
        })
        .on('#sl-footer', {
            element(el) {
                el.replace(FOOTER_HTML, { html: true });
            }
        })
        .on('body', {
            element(el) {
                el.append(SHARED_JS, { html: true });
            }
        })
        .transform(response);
}
