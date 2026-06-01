import React from 'react';

export default function Footer({ setCurrentPage }) {
  return (
    <footer class="bg-surface-container-lowest w-full py-16 border-t border-outline-variant/20 mt-auto">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto px-6 md:px-16">
        <div class="flex flex-col gap-4">
          <div class="font-display-lg text-2xl font-black text-primary-container">IRON&amp;LIME</div>
          <p class="text-on-surface-variant text-sm mt-2">Elevating human potential through science-backed training and elite-tier environments.</p>
          <div class="flex gap-4 mt-4">
            <a class="text-on-surface-variant hover:text-primary-container transition-colors" href="#">
              <span class="material-symbols-outlined">social_leaderboard</span>
            </a>
            <a class="text-on-surface-variant hover:text-primary-container transition-colors" href="#">
              <span class="material-symbols-outlined">photo_camera</span>
            </a>
            <a class="text-on-surface-variant hover:text-primary-container transition-colors" href="#">
              <span class="material-symbols-outlined">brand_awareness</span>
            </a>
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <h4 class="text-on-surface font-label-bold mb-2 uppercase tracking-wider">Quick Links</h4>
          <button onClick={() => setCurrentPage('classes')} class="text-left text-on-surface-variant hover:text-primary-container transition-colors text-xs font-label-sm">Classes</button>
          <button onClick={() => setCurrentPage('membership')} class="text-left text-on-surface-variant hover:text-primary-container transition-colors text-xs font-label-sm">Membership</button>
          <button onClick={() => setCurrentPage('contact')} class="text-left text-on-surface-variant hover:text-primary-container transition-colors text-xs font-label-sm">Contact</button>
        </div>
        <div class="flex flex-col gap-3">
          <h4 class="text-on-surface font-label-bold mb-2 uppercase tracking-wider">Support</h4>
          <a class="text-on-surface-variant hover:text-primary-container transition-colors text-xs font-label-sm" href="#">Privacy Policy</a>
          <a class="text-on-surface-variant hover:text-primary-container transition-colors text-xs font-label-sm" href="#">Terms of Service</a>
          <a class="text-on-surface-variant hover:text-primary-container transition-colors text-xs font-label-sm" href="#">FAQ</a>
        </div>
        <div class="flex flex-col gap-4">
          <h4 class="text-on-surface font-label-bold mb-2 uppercase tracking-wider">Newsletter</h4>
          <p class="text-on-surface-variant text-xs mb-2 font-label-sm">Receive training tips and exclusive event invites.</p>
          <form 
            onSubmit={async (e) => {
              e.preventDefault();
              const email = e.target.email.value;
              if (!email) return;
              try {
                const res = await fetch('http://localhost:5000/api/subscribe', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ email })
                });
                if (res.ok) {
                  alert('Thank you for subscribing!');
                  e.target.reset();
                }
              } catch (err) {
                console.error(err);
              }
            }}
            class="flex flex-col gap-2"
          >
            <input 
              name="email"
              class="bg-surface-container-high border-outline-variant border rounded px-4 py-2 text-on-surface focus:ring-1 focus:ring-primary-container outline-none text-sm" 
              placeholder="Email Address" 
              type="email"
              required
            />
            <button class="bg-primary-container text-on-primary-container py-2 rounded font-label-bold hover:bg-primary transition-colors text-sm cursor-pointer">Subscribe</button>
          </form>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-6 md:px-16 mt-16 pt-8 border-t border-outline-variant/20 text-center">
        <p class="text-on-surface-variant text-xs">© 2026 IRON&amp;LIME Fitness. All rights reserved.</p>
      </div>
    </footer>
  );
}
