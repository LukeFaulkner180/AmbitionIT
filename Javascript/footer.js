class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="studio-footer">
                <div class="studio-wrap">
                    <div class="studio-footer-main">
                        <div class="studio-footer-intro">
                            <a class="studio-footer-brand" href="/">
                                <img src="/imgs/ambition-it-mark.png" width="40" height="40" alt="" loading="lazy" decoding="async">
                                <span class="brand-name">Ambition <strong>IT</strong></span>
                            </a>
                            <p>Website design, development and support from Stowmarket, Suffolk.</p>
                            <a class="studio-footer-cta" href="/pages/contact.html#contact-form">Discuss a project <span aria-hidden="true">→</span></a>
                            <ul class="studio-footer-social">
                                <li><a href="mailto:ambitionit.business@gmail.com">Email</a></li>
                                <li><a href="https://www.instagram.com/ambitionit_suffolk/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                                <li><a href="https://www.facebook.com/profile.php?id=61585691250352" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                            </ul>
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
                                <li><a href="/pages/pricing.html">Pricing and estimates</a></li>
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
