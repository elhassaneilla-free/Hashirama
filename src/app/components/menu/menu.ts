import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MenuItem {
    name: string;
    desc: string;
    price: string;
    image: string;
}

@Component({
  selector: 'app-menu',
  imports: [],
  template: `
    <section class="py-24 px-6 md:px-20 bg-[#0a1128] text-[#f4f1ea]">
        <div class="text-center mb-16 space-y-4 menu-header opacity-0 translate-y-8">
            <h3 class="text-[#da3e3e] tracking-widest uppercase font-medium">The Menu</h3>
            <h2 class="text-4xl md:text-5xl font-japanese font-bold text-[#f4f1ea]">Culinary Masterpieces</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @for (item of items; track item.name) {
                <div class="menu-item group p-8 border border-white/10 hover:border-[#da3e3e] transition-colors relative bg-white/5 opacity-0 translate-y-8 flex flex-col">
                    <div class="absolute top-0 right-0 w-12 h-12 border-t border-r border-[#da3e3e] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div class="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-[#da3e3e] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <!-- Food Image -->
                    <div class="mb-6 overflow-hidden rounded-md shadow-lg aspect-square">
                        <img [src]="item.image" [alt]="item.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                    </div>

                    <h3 class="text-2xl font-bold font-japanese mb-2">{{ item.name }}</h3>
                    <p class="text-gray-400 mb-4 text-sm flex-grow">{{ item.desc }}</p>
                    <span class="text-[#da3e3e] text-xl font-bold block text-right mt-auto">{{ item.price }}</span>
                </div>
            }
        </div>

        <div class="mt-16 text-center opacity-0 translate-y-4 menu-cta">
            <button class="bg-transparent border border-[#da3e3e] text-[#da3e3e] px-10 py-3 hover:bg-[#da3e3e] hover:text-white transition-all tracking-widest uppercase text-sm">
                View Full Menu
            </button>
        </div>
    </section>
  `,
  styles: `
    .font-japanese { font-family: 'Noto Serif JP', serif; }
  `,
})
export class Menu implements AfterViewInit, OnDestroy {
  items: MenuItem[] = [
    { name: 'Sake Nigiri', desc: 'Fresh salmon slice over seasoned rice', price: '70 MAD', image: 'Sake Nigiri.jpeg' },
    { name: 'Maguro Sashimi', desc: 'Premium bluefin tuna slices', price: '120 MAD', image: 'Maguro Sashimi.jpeg' },
    { name: 'Dragon Roll', desc: 'Eel, cucumber, topped with avocado', price: '150 MAD', image: 'Dragon Roll.jpeg' },
    { name: 'Spicy Tuna', desc: 'Minced tuna, spicy mayo, scallion', price: '90 MAD', image: 'Spicy Tuna.jpeg' },
    { name: 'Ebi Tempura', desc: 'Crispy fried shrimp with tempura sauce', price: '110 MAD', image: 'Ebi Tempura.jpeg' },
    { name: 'Matcha Cheesecake', desc: 'Creamy green tea dessert', price: '60 MAD', image: 'Matcha Cheesecake.jpeg' },
  ];

  private ctx: gsap.Context | undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
        gsap.to('.menu-header', {
            scrollTrigger: { trigger: '.menu-header', start: 'top 85%' },
            opacity: 1, y: 0, duration: 1, ease: 'power3.out'
        });

        ScrollTrigger.batch('.menu-item', {
            onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: 'power2.out' }),
            start: 'top 85%'
        });

        gsap.to('.menu-cta', {
            scrollTrigger: { trigger: '.menu-cta', start: 'top 90%' },
            opacity: 1, y: 0, duration: 0.8
        });
    }, this.el);
  }

  ngOnDestroy() {
    this.ctx?.revert();
  }
}
