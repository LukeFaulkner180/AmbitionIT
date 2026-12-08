class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="studio-footer" aria-label="Site footer">
                <div class="studio-wrap">
                    <div class="studio-footer-invite">
                        <img class="studio-footer-art" src="/imgs/studio/ribbon-glass.jpg" width="1280" height="960" alt="" loading="lazy" decoding="async">
                        <h2>Have a project in mind?</h2>
                        <div class="studio-footer-actions">
                            <a class="studio-footer-cta" href="/pages/contact.html#contact-form">Start an enquiry <span aria-hidden="true">→</span></a>
                            <a class="studio-footer-cta studio-footer-cta-secondary" href="/pages/pricing.html#instant-estimate">Get an estimate <span aria-hidden="true">→</span></a>
                        </div>
                    </div>

                    <div class="studio-footer-main">
                        <div class="studio-footer-intro">
                            <div class="studio-footer-identity">
                                <a class="studio-footer-brand" href="/">
                                    <img src="/imgs/ambition-it-mark.png" width="34" height="34" alt="" loading="lazy" decoding="async">
                                    <span class="brand-name">Ambition <strong>IT</strong></span>
                                </a>
                                <ul class="studio-footer-social" aria-label="Social media">
                                    <li>
                                        <a class="studio-footer-facebook" href="https://www.facebook.com/profile.php?id=61585691250352" target="_blank" rel="noopener noreferrer" aria-label="Ambition IT on Facebook">
                                            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                                <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.6.4-1 1-1z"></path>
                                            </svg>
                                        </a>
                                    </li>
                                    <li>
                                        <a class="studio-footer-instagram" href="https://www.instagram.com/ambitionit_suffolk/" target="_blank" rel="noopener noreferrer" aria-label="Ambition IT on Instagram">
                                            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                                <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                                                <circle cx="12" cy="12" r="4"></circle>
                                                <circle cx="17.5" cy="6.5" r="1" class="social-icon-fill"></circle>
                                            </svg>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <p>Website design, development and support from Stowmarket, Suffolk.</p>
                            <a class="studio-footer-email" href="mailto:ambitionit.business@gmail.com">ambitionit.business@gmail.com</a>
                        </div>

                        <nav aria-label="Footer services">
                            <h2>Services</h2>
                            <ul>
                                <li><a href="/pages/web-design.html">Web design</a></li>
                                <li><a href="/pages/web-applications.html">Custom web applications</a></li>
                                <li><a href="/pages/services.html#commerce">Online shops</a></li>
                                <li><a href="/pages/services.html#support">Hosting and support</a></li>
                            </ul>
                        </nav>

                        <nav aria-label="Footer studio links">
                            <h2>Studio</h2>
                            <ul>
                                <li><a href="/pages/our-work.html">Our work</a></li>
                                <li><a href="/pages/pricing.html">Pricing</a></li>
                                <li><a href="/pages/about.html#areas-we-cover">Areas we cover</a></li>
                                <li><a href="/pages/contact.html">Contact</a></li>
                            </ul>
                        </nav>
                    </div>

                    <div class="studio-footer-bottom">
                        <p>&copy; <span class="footer-year"></span> Ambition IT</p>
                        <nav aria-label="Footer policies">
                            <ul>
                                <li><a href="/pages/legal.html#privacy">Privacy</a></li>
                                <li><a href="/pages/legal.html#cookies">Cookies</a></li>
                                <li><a href="/pages/legal.html#terms">Terms</a></li>
                                <li><a href="/pages/legal.html#accessibility">Accessibility</a></li>
                            </ul>
                        </nav>
                        <a class="studio-footer-top" href="#">Back to top <span aria-hidden="true">↑</span></a>
                    </div>
                </div>
            </footer>
        `;
        this.querySelector(".footer-year").textContent = new Date().getFullYear();
    }
}

if (!customElements.get("site-footer")) {
    customElements.define("site-footer", SiteFooter);
}
