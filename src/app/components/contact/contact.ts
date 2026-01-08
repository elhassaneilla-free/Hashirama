import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-contact',
  imports: [],
  template: `
    <footer class="bg-black text-[#f4f1ea] pt-20 pb-10 px-6 md:px-20 relative overflow-hidden">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-16">
        
        <!-- Brand / About -->
        <div class="space-y-6 footer-col opacity-0 translate-y-8">
            <h2 class="text-3xl font-bold font-japanese text-[#da3e3e]">HASHIRAMA</h2>
            <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
                Authentic Japanese dining experience in the heart of Casablanca. 
                Where tradition meets modern culinary art.
            </p>
            <div class="flex gap-4 text-[#da3e3e]">
                <a href="#" class="hover:text-white transition-colors">Instagram</a>
                <a href="#" class="hover:text-white transition-colors">Facebook</a>
                <a href="#" class="hover:text-white transition-colors">TikTok</a>
            </div>
        </div>

        <!-- Contact Info -->
        <div class="space-y-6 footer-col opacity-0 translate-y-8">
            <h3 class="text-lg font-bold uppercase tracking-widest">Contact</h3>
            <ul class="space-y-4 text-gray-400 text-sm">
                <li>123 Ocean View Avenue, Casablanca 20000</li>
                <li>+212 5 22 12 34 56</li>
                <li>reservations@hashirama.ma</li>
                <li>Daily: 12:00 PM - 11:30 PM</li>
            </ul>
        </div>

        <!-- Newsletter / Map -->
        <div class="space-y-6 footer-col opacity-0 translate-y-8">
            <h3 class="text-lg font-bold uppercase tracking-widest">Location</h3>
            <div class="w-full h-40 bg-gray-900 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                <!-- Mock Map -->
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106376.56000288826!2d-7.6698717!3d33.5724028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb122cdfb6c05df6e!2sCasablanca!5e0!3m2!1sen!2sma!4v1650000000000!5m2!1sen!2sma" 
                    width="100%" 
                    height="100%" 
                    style="border:0;" 
                    allowfullscreen="" 
                    loading="lazy">
                </iframe>
            </div>
        </div>
      </div>

      <div class="pt-8 text-center text-xs text-gray-600 flex flex-col md:flex-row justify-between items-center footer-col opacity-0">
        <p>&copy; 2024 Hashirama Sushi Bar. All rights reserved.</p>
        <div class="flex gap-6 mt-4 md:mt-0 opacity-50">
            <a href="#" class="hover:text-white">Privacy Policy</a>
            <a href="#" class="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .font-japanese { font-family: 'Noto Serif JP', serif; }
  `,
})
export class Contact implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
        gsap.to('.footer-col', {
            scrollTrigger: {
                trigger: this.el.nativeElement,
                start: 'top 90%'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power2.out'
        });
    }, this.el);
  }

  ngOnDestroy() {
    this.ctx?.revert();
  }
}
