import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-reviews',
  imports: [],
  template: `
    <section class="py-24 px-6 md:px-20 bg-[#0a1128] text-[#f4f1ea] relative overflow-hidden">
        <!-- Background Pattern -->
        <div class="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:20px_20px]"></div>

        <div class="text-center mb-16 relative z-10">
            <h3 class="text-[#da3e3e] tracking-widest uppercase font-medium">Testimonials</h3>
            <h2 class="text-4xl md:text-5xl font-japanese font-bold">What Our Guests Say</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div class="review-card bg-[#0f1938] p-8 rounded-sm shadow-lg border-t-2 border-[#da3e3e] opacity-0 translate-y-8">
                <div class="text-[#da3e3e] text-2xl mb-4">★★★★★</div>
                <p class="text-gray-300 italic mb-6">
                    "The best sushi I've had in Morocco. The attention to detail is unmatched, and the atmosphere transports you straight to Tokyo."
                </p>
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-full bg-gray-600"></div>
                    <div>
                        <h4 class="font-bold text-[#f4f1ea]">Amine B.</h4>
                        <span class="text-xs text-gray-400">Local Guide</span>
                    </div>
                </div>
            </div>

            <div class="review-card bg-[#0f1938] p-8 rounded-sm shadow-lg border-t-2 border-[#da3e3e] opacity-0 translate-y-8">
                <div class="text-[#da3e3e] text-2xl mb-4">★★★★★</div>
                <p class="text-gray-300 italic mb-6">
                    "Authentic flavors, stunning presentation. The Omakase experience was unforgettable."
                </p>
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-full bg-gray-600"></div>
                    <div>
                        <h4 class="font-bold text-[#f4f1ea]">Sarah K.</h4>
                        <span class="text-xs text-gray-400">Food Blogger</span>
                    </div>
                </div>
            </div>

            <div class="review-card bg-[#0f1938] p-8 rounded-sm shadow-lg border-t-2 border-[#da3e3e] opacity-0 translate-y-8">
                <div class="text-[#da3e3e] text-2xl mb-4">★★★★★</div>
                <p class="text-gray-300 italic mb-6">
                    "A hidden gem. The chef's craftsmanship is pure art. Highly recommended for special occasions."
                </p>
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-full bg-gray-600"></div>
                    <div>
                        <h4 class="font-bold text-[#f4f1ea]">Youssef T.</h4>
                        <span class="text-xs text-gray-400">Regular Guest</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
  `,
  styles: `
    .font-japanese { font-family: 'Noto Serif JP', serif; }
  `,
})
export class Reviews implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
        gsap.to('.review-card', {
            scrollTrigger: {
                trigger: this.el.nativeElement,
                start: 'top 80%'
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
