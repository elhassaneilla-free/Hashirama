import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about',
  imports: [],
  template: `
    <section class="relative py-20 px-6 md:px-20 bg-[#0a1128] overflow-hidden flex flex-col md:flex-row gap-12 items-center">
      
      <!-- Visual Side -->
      <div class="md:w-1/2 relative flex justify-center items-center about-visual h-[500px]">
        <!-- Outer Frame Decor -->
        <div class="absolute w-[320px] h-[320px] md:w-[440px] md:h-[440px] border-2 border-[#f4f1ea]/10 rounded-full sun-circle opacity-0 scale-0 flex items-center justify-center">
          <!-- Main Gold/Red Frame -->
          <div class="w-[300px] h-[300px] md:w-[410px] md:h-[410px] rounded-full p-2 bg-gradient-to-tr from-[#da3e3e] via-[#f4f1ea]/20 to-[#da3e3e] shadow-2xl relative">
            <!-- Inner Clip Area -->
            <div class="w-full h-full rounded-full overflow-hidden bg-black relative">
              <video 
                src="/sushii.mp4" 
                [muted]="true" 
                [autoplay]="true" 
                [loop]="true" 
                playsinline 
                webkit-playsinline
                class="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-110">
              </video>
              <!-- Subtle Inner Glow -->
              <div class="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] pointer-events-none"></div>
            </div>
            <!-- Decorative Dots/Accents -->
            <div class="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#da3e3e]"></div>
            <div class="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#da3e3e]"></div>
          </div>
        </div>
      </div>

      <!-- Text Side -->
      <div class="md:w-1/2 space-y-8 z-10 about-content">
        <div class="space-y-2">
            <h3 class="text-[#da3e3e] tracking-widest uppercase font-medium about-fade">About Us</h3>
            <h2 class="text-4xl md:text-5xl font-japanese font-bold text-[#f4f1ea] leading-tight about-fade">
                Every Bite At Hashirama Is A Testament To Our Dedication.
            </h2>
        </div>
        <p class="text-gray-300 text-lg leading-relaxed about-fade">
            At Hashirama, we believe in the harmonious balance of flavor and texture. 
            Our master chefs, trained in the heart of Tokyo, bring centuries of tradition 
            to the vibrant coast of Morocco. We don't just serve sushi; we serve an experience.
        </p>
        <div class="h-px w-20 bg-[#da3e3e] about-fade"></div>
        <div class="flex gap-8 about-fade">
            <div>
                <span class="block text-3xl font-bold text-[#f4f1ea]">25+</span>
                <span class="text-sm text-gray-400">Years Experience</span>
            </div>
            <div>
                <span class="block text-3xl font-bold text-[#f4f1ea]">100%</span>
                <span class="text-sm text-gray-400">Fresh Ingredients</span>
            </div>
        </div>
      </div>
      
    </section>
  `,
  styles: `
    .font-japanese { font-family: 'Noto Serif JP', serif; }
  `,
})
export class About implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: this.el.nativeElement,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        });

        tl.to('.sun-circle', { scale: 1, opacity: 1, duration: 1.5, ease: 'back.out(1.2)' })
          .from('.about-fade', { opacity: 0, y: 30, duration: 0.8, stagger: 0.2 }, '-=0.5');

        // Continuous float animation for the video container
        gsap.to('.sun-circle', {
            y: 15,
            rotation: 2,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }, this.el);
  }

  ngOnDestroy() {
    this.ctx?.revert();
  }
}
