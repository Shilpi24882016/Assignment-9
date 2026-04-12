import React from 'react';

function Footer() {
    return (
        <div className="footer">
            <p>© 2026 Shilpi Kumari</p>

            <div className="footer-links">
                <a href="https://github.com/Shilpi24882016" target="_blank">
                    <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" />
                    GitHub
                </a>

                <a href="https://www.linkedin.com/in/shilpi-1aa46b36a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">
                    <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" />
                    LinkedIn
                </a>

                <a href="mailto:shilpikuamri25@navgurukul.org">
                    <img src="https://cdn-icons-png.flaticon.com/512/732/732200.png" />
                    Email
                </a>
            </div>
        </div>
    );
}

export default Footer;