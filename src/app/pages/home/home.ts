import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { About } from '../../components/about/about';
import { Menu } from '../../components/menu/menu';
import { Reviews } from '../../components/reviews/reviews';
import { Contact } from '../../components/contact/contact';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  imports: [RouterLink, About, Menu, Reviews, Contact],
  template: `
    <div class="relative w-full overflow-hidden bg-[url('/fish-skin.png')] bg-fixed bg-repeat text-white selection:bg-[#da3e3e] selection:text-white">
      <!-- Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-b from-[#0a1128]/90 via-[#0a1128]/80 to-[#0a1128] z-0 pointer-events-none"></div>

      <!-- Navigation Overlay (Simple) -->
      <nav class="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center opacity-0 nav-enter backdrop-blur-sm bg-gradient-to-b from-[#0a1128]/80 to-transparent">
        <div class="text-2xl font-bold font-japanese tracking-widest text-[#da3e3e]">HASHIRAMA</div>
        <div class="hidden md:flex gap-8 text-[#f4f1ea] font-sans tracking-wide">
            <a href="#" class="hover:text-[#da3e3e] transition-colors">Home</a>
            <a href="#about" class="hover:text-[#da3e3e] transition-colors">About</a>
            <a href="#menu" class="hover:text-[#da3e3e] transition-colors">Menu</a>
            <a href="#reviews" class="hover:text-[#da3e3e] transition-colors">Testimonials</a>
            <a routerLink="/reserve" class="text-[#da3e3e] border border-[#da3e3e] px-4 py-1 hover:bg-[#da3e3e] hover:text-white transition-all">Reserve</a>
        </div>
      </nav>

      <!-- HERO SECTION -->
      <section class="relative min-h-screen flex flex-col md:flex-row items-center justify-center pt-20 px-6 md:px-20 z-10 overflow-hidden">
        
        <!-- Text Content -->
        <div class="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-20 space-y-6">
            <p class="hero-subtitle text-[#da3e3e] uppercase tracking-[0.3em] text-sm md:text-base font-medium opacity-0 translate-y-4">
                Est. 1998
            </p>
            <h1 class="hero-title text-5xl md:text-7xl lg:text-8xl font-bold font-sans text-[#f4f1ea] leading-[0.9] opacity-0 translate-y-8">
                DISCOVER <br/> THE FLAVOR <br/> OF <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#da3e3e] to-red-600">JAPAN</span>
            </h1>
            <p class="hero-desc text-gray-300 max-w-md text-lg opacity-0 translate-y-4 font-light">
                Experience the symphony of taste crafted with passion and imperfection. Welcome to Hashirama.
            </p>
            
            <div class="hero-cta flex gap-4 mt-8 opacity-0 translate-y-4">
                <button class="bg-[#da3e3e] text-white px-8 py-3 font-medium hover:bg-red-700 transition-all tracking-wider shadow-[0_0_20px_rgba(218,62,62,0.4)]">
                    ORDER NOW
                </button>
                <a routerLink="/reserve" class="border border-white/30 text-[#f4f1ea] px-8 py-3 font-medium hover:border-[#da3e3e] hover:text-[#da3e3e] transition-all tracking-wider">
                    RESERVE A TABLE
                </a>
            </div>
        </div>

        <!-- Visual Content -->
        <div class="md:w-1/2 relative flex justify-center items-center mt-12 md:mt-0 z-10">
            <!-- Decorative Circle -->
            <div class="hero-circle absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-[#da3e3e] rounded-full opacity-0 scale-50 blur-3xl -z-10"></div>
            <div class="hero-img-container opacity-0 scale-90 rotate-12">
                <img src="/sushi-hero.png" alt="Premium Sushi" class="max-w-[300px] md:max-w-[500px] drop-shadow-2xl">
            </div>
            
            <!-- Floating Japanese Text -->
            <div class="absolute top-10 right-0 text-[#f4f1ea]/10 font-japanese text-9xl md:text-[12rem] pointer-events-none select-none writing-vertical floating-text">
                寿司
            </div>
        </div>
      </section>

      <div id="about"><app-about></app-about></div>
      <div id="menu"><app-menu></app-menu></div>
      <div id="reviews"><app-reviews></app-reviews></div>
      <app-contact></app-contact>
    </div>
  `,
  styles: `
    .font-japanese { font-family: 'Noto Serif JP', serif; }
    .writing-vertical { writing-mode: vertical-rl; }
  `,
})
export class Home implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | undefined;

  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Hero Entrance
        tl.to('.nav-enter', { opacity: 1, duration: 1 })
          .to('.hero-circle', { opacity: 0.8, scale: 1, duration: 1.5, ease: 'back.out(1.7)' }, '-=0.5')
          .to('.hero-img-container', { opacity: 1, scale: 1, rotation: 0, duration: 1.2 }, '-=1')
          .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.8')
          .to('.hero-title', { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, '-=0.6')
          .to('.hero-desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
          .to('.hero-cta', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6');

        // Floating animation for text
        gsap.to('.floating-text', {
            y: 20,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
        
    });
  }

  ngOnDestroy() {
    this.ctx?.revert();
  }
}
