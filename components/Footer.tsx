
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="location" className="bg-stone-900 pt-24 pb-12 border-t border-stone-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="text-4xl font-black tracking-tighter mb-6">
              <span className="text-yellow-400">TALK</span>
              <span className="text-red-500 ml-1">ঝাল</span>
            </div>
            <p className="text-stone-400 leading-relaxed mb-6">
              First ever Bangladeshi street food spot in DFW. Authentic Bangladeshi street food experiences in the heart of Texas. Spicing up lives, one Fuchka at a time.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1HLA5CszT7/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-red-600 transition-colors">FB</a>
              <a href="https://www.instagram.com/talkjhal?igsh=ZnBhNHlqZGd5bmxu&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-red-600 transition-colors">IG</a>
              <a href="https://www.tiktok.com/@talk.jhal?_r=1&_t=ZT-953aj7qzZaI" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-red-600 transition-colors">TT</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Locations & Hours</h4>
            <div className="space-y-4">
              <address className="not-italic text-stone-400 leading-relaxed">
                <span className="text-white font-semibold block">Plano</span>
                <a href="https://www.google.com/search?q=talk+jhal+plano&client=safari&hs=p3vU&sca_esv=6a9588068c64b80b&channel=iphone_bm&biw=402&bih=660&sxsrf=ANbL-n7Lj1EpkBdcwI0PQ5rYOw3EL7M03g%3A1774673564875&ei=nF7HaZORNe2wqtsP5NjEuAI&gs_ssp=eJzj4tVP1zc0rLRIN01JNsgxYLRSNaiwMDNJNrI0NzE3Nk9OM7VIszKoSEwCMlINkpKNks3MLQwNvPhLEnOyFbIyEnMUCnIS8_IBvmAUqg&oq=talk+jhal+plano&gs_lp=EhNtb2JpbGUtZ3dzLXdpei1zZXJwIg90YWxrIGpoYWwgcGxhbm8qAggAMhMQLhiABBjHARgnGIoFGI4FGK8BMgUQABiABDIFECEYoAEyBRAhGKABMgUQIRigATIFEAAY7wVI1RxQ3BFYtxdwA3gBkAEAmAHAAaABvAWqAQMwLjW4AQHIAQD4AQGYAgigAtsFwgIKEAAYsAMY1gQYR8ICBhAAGBYYHpgDAIgGAZAGBZIHAzMuNaAHhimyBwMwLjW4B9AFwgcFMC4zLjXIBxqACAA&sclient=mobile-gws-wiz-serp" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors break-words">
                  3013 W. Spring Creek Parkway<br />
                  Plano, TX
                </a>
              </address>
              <address className="not-italic text-stone-400 leading-relaxed">
                <span className="text-white font-semibold block">Coppell</span>
                <a href="https://www.google.com/search?client=safari&hs=p3vU&sca_esv=6a9588068c64b80b&channel=iphone_bm&biw=402&bih=608&sxsrf=ANbL-n7Lj1EpkBdcwI0PQ5rYOw3EL7M03g%3A1774673564875&kgmid=%2Fg%2F11yzts8k57&q=Talk%20Jhal%20Coppell&shndl=30&source=sh%2Fx%2Floc%2Fact%2Fm4%2F3" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors break-words">
                  809 S. MacArthur Boulevard<br />
                  Coppell, Texas
                </a>
              </address>
              <div className="text-stone-400 leading-relaxed pt-2">
                <span className="text-white font-semibold">Hours:</span><br />
                Wed - Sun: 4 PM - 10 PM<br />
                Mon - Tue: Closed
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact & Links</h4>
            <div className="mb-6">
              <p className="text-stone-400 leading-relaxed mb-2">
                <span className="text-white font-semibold block">Phone:</span>
                <a href="tel:+16092322681" className="hover:text-yellow-400 transition-colors break-words">609-232-2681</a>
              </p>
              <p className="text-stone-400 leading-relaxed">
                <span className="text-white font-semibold block">Email:</span>
                <a href="mailto:talkjhalofficial@gmail.com" className="hover:text-yellow-400 transition-colors break-words">talkjhalofficial@gmail.com</a>
              </p>
            </div>
            <ul className="space-y-3 text-stone-400">
              <li><a href="#menu" className="hover:text-yellow-400 transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition-colors">Our Story</a></li>
              <li><a href="#events" className="hover:text-yellow-400 transition-colors">Festivals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-stone-400 mb-6 text-sm">Get spicy updates and early access to event tickets.</p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              />
              <button className="bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-all">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:row justify-between items-center text-stone-500 text-sm">
          <p>© 2025 Talk Jhal. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
