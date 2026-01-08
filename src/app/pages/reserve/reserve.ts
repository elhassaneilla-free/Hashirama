import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

@Component({
  selector: 'app-reserve',
  imports: [RouterLink],
  template: `
    <div class="fixed inset-0 w-full h-full z-50 overflow-y-auto bg-[#0a1128] text-[#f4f1ea] flex items-center justify-center p-4">
        
        <!-- Close Button -->
        <a routerLink="/" class="absolute top-6 right-6 md:top-10 md:right-10 text-[#da3e3e] hover:text-white transition-colors z-50 group">
            <span class="block text-sm uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-opacity absolute right-12 top-1">Close</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-10 h-10">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </a>

        <div class="w-full max-w-lg relative z-10 reserve-container opacity-0 scale-95">
            <div class="text-center mb-10 space-y-2">
                <h3 class="text-[#da3e3e] tracking-[0.2em] text-sm uppercase font-bold">Reservations</h3>
                <h2 class="text-4xl md:text-5xl font-japanese font-bold text-white">Book Your Table</h2>
            </div>
            
            <form class="space-y-6 bg-white/5 p-8 md:p-12 border border-white/10 shadow-2xl relative">
                <!-- Decorative Corners -->
                <div class="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#da3e3e]"></div>
                <div class="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#da3e3e]"></div>
                <div class="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#da3e3e]"></div>
                <div class="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#da3e3e]"></div>

                <div class="space-y-1">
                    <label class="text-xs uppercase tracking-widest text-[#da3e3e] font-bold">Name</label>
                    <input type="text" placeholder="Your Name" class="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#da3e3e] transition-colors placeholder:text-gray-600">
                </div>

                <div class="grid grid-cols-2 gap-6">
                    <div class="space-y-1">
                        <label class="text-xs uppercase tracking-widest text-[#da3e3e] font-bold">Phone</label>
                        <input type="tel" placeholder="+212..." class="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#da3e3e] transition-colors placeholder:text-gray-600">
                    </div>
                    <div class="space-y-1">
                        <label class="text-xs uppercase tracking-widest text-[#da3e3e] font-bold">Guests</label>
                        <select class="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#da3e3e] transition-colors text-[#f4f1ea] appearance-none">
                            <option class="bg-[#0a1128]" value="1">1 Guest</option>
                            <option class="bg-[#0a1128]" value="2" selected>2 Guests</option>
                            <option class="bg-[#0a1128]" value="3">3 Guests</option>
                            <option class="bg-[#0a1128]" value="4">4 Guests</option>
                            <option class="bg-[#0a1128]" value="5+">5+ Guests</option>
                        </select>
                    </div>
                </div>

                <div class="space-y-1">
                    <label class="text-xs uppercase tracking-widest text-[#da3e3e] font-bold">Date & Time</label>
                    <input type="datetime-local" class="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#da3e3e] transition-colors text-white placeholder:text-gray-600 [&::-webkit-calendar-picker-indicator]:invert">
                </div>

                <button type="button" class="w-full bg-[#da3e3e] text-white py-4 font-bold tracking-widest hover:bg-red-700 transition-all mt-8 shadow-[0_4px_20px_rgba(218,62,62,0.3)] hover:shadow-[0_4px_30px_rgba(218,62,62,0.5)] active:scale-95">
                    CONFIRM RESERVATION
                </button>
            </form>
        </div>
        
        <!-- Background Elements -->
        <div class="absolute -bottom-20 -left-20 w-96 h-96 bg-[#da3e3e] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
        <div class="absolute top-20 right-20 w-64 h-64 bg-blue-900 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
    </div>
  `,
  styles: `
    .font-japanese { font-family: 'Noto Serif JP', serif; }
  `,
})
export class Reserve implements AfterViewInit, OnDestroy {
  private ctx: gsap.Context | undefined;

  ngAfterViewInit() {
    this.ctx = gsap.context(() => {
        gsap.to('.reserve-container', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.2
        });
    });
  }

  ngOnDestroy() {
    this.ctx?.revert();
  }
}
