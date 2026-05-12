import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
  signal,
} from '@angular/core';
// @ts-ignore
import BokehBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.30/build/backgrounds/bokeh1.min.js';
import { LoadingComponent } from './components/loading/loading.component';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';

type BokehRenderer = {
  loadMap: (url: string) => void;
  setColors: (colors: number[]) => void;
  dispose: () => void;
};

const BOKEH_COLORS = [0xef8359, 0xc71f29, 0x50dbb8];

@Component({
  selector: 'app-root',
  imports: [
    LoadingComponent,
    NavComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('bokehCanvas')
  private readonly bokehCanvas?: ElementRef<HTMLCanvasElement>;

  private background: BokehRenderer | null = null;

  isLoading = signal(true);
  isLoadingFading = signal(false);

  // @HostListener('document:click')
  // onDocumentClick(): void {
  //   this.background?.setColors([
  //     Math.random() * 0xffffff,
  //     Math.random() * 0xffffff,
  //     Math.random() * 0xffffff,
  //   ]);
  // }

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoadingFading.set(true);
      setTimeout(() => {
        this.isLoading.set(false);
      }, 700);
    }, 2000);
  }

  ngAfterViewInit(): void {
    const canvas = this.bokehCanvas?.nativeElement;
    if (!canvas) return;

    this.background = BokehBackground(canvas) as BokehRenderer;
    this.background.loadMap(
      'https://cdn.jsdelivr.net/npm/threejs-components@0.0.30/build/assets/bokeh-particles2.webp',
    );
    this.background.setColors(BOKEH_COLORS);
  }

  ngOnDestroy(): void {
    this.background?.dispose();
    this.background = null;
  }
}
